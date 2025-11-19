#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Script 4 : Génération ET Upload des audios pédagogiques (voix Mentor)
Génère les leçons stratégiques et briefings/FTG avec la voix Mentor

Mode séquentiel : 1 fichier à la fois
"""

import json
import os
import time
from pathlib import Path

# ⚠️ CONFIGURATION
ELEVENLABS_API_KEY = "sk_b45ffd68ef25e704f357a63127d71884f3a8d631d9f1ff02"
VOICE_ID_MENTOR = "QbsdzCokdlo98elkq4Pc"
SUPABASE_URL = "https://wbnhtuktxccnxqqonryg.supabase.co"
SUPABASE_SERVICE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indibmh0dWt0eGNjbnhxcW9ucnlnIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2MjgyMDQ0MiwiZXhwIjoyMDc4Mzk2NDQyfQ.F8QhnMSmdZL4DM8E7pZq7fR6WNkHk5MxVtAMkS8qLL0"
BUCKET_NAME = "Apex-audio"

# Paramètres de voix Mentor (plus stable et posé)
VOICE_SETTINGS = {
    "stability": 0.85,           # Plus stable que Adina
    "similarity_boost": 1.0,
    "style": 0.15,               # Moins expressif, plus sage
    "use_speaker_boost": True
}

# Configuration audio
OUTPUT_FORMAT = "mp3_44100_64"
MODEL_ID = "eleven_multilingual_v2"

def check_dependencies():
    """Vérifie les dépendances"""
    try:
        from elevenlabs.client import ElevenLabs
        from supabase import create_client
        print("✅ Dépendances détectées")
        return True
    except ImportError as e:
        print(f"❌ Dépendance manquante : {e}")
        return False

def generate_audio(text_with_prompt, filename):
    """Génère un fichier audio avec ElevenLabs (voix Mentor)"""
    from elevenlabs.client import ElevenLabs
    
    client = ElevenLabs(api_key=ELEVENLABS_API_KEY)
    
    try:
        print(f"   🎙️  Génération audio (voix Mentor)...")
        
        audio = client.text_to_speech.convert(
            text=text_with_prompt,
            voice_id=VOICE_ID_MENTOR,
            model_id=MODEL_ID,
            voice_settings={
                "stability": VOICE_SETTINGS["stability"],
                "similarity_boost": VOICE_SETTINGS["similarity_boost"],
                "style": VOICE_SETTINGS["style"],
                "use_speaker_boost": VOICE_SETTINGS["use_speaker_boost"]
            }
        )
        
        # Sauvegarder temporairement
        temp_dir = Path(__file__).parent / 'temp_audio'
        temp_dir.mkdir(exist_ok=True)
        temp_file = temp_dir / filename
        
        # Écrire le fichier
        with open(temp_file, 'wb') as f:
            for chunk in audio:
                f.write(chunk)
        
        print(f"   ✅ Audio généré : {temp_file.name}")
        return temp_file
        
    except Exception as e:
        print(f"   ❌ Erreur génération : {e}")
        return None

def upload_to_supabase(file_path, filename):
    """Upload le fichier sur Supabase Storage (dossier briefing_fr)"""
    from supabase import create_client
    
    try:
        print(f"   ☁️  Upload vers Supabase...")
        
        supabase = create_client(SUPABASE_URL, SUPABASE_SERVICE_KEY)
        
        # Lire le fichier
        with open(file_path, 'rb') as f:
            file_data = f.read()
        
        # Path dans le bucket (dossier briefing_fr pour la voix Mentor)
        storage_path = f"modules/briefing_fr/{filename}"
        
        # Upload
        response = supabase.storage.from_(BUCKET_NAME).upload(
            storage_path,
            file_data,
            file_options={"content-type": "audio/mpeg"}
        )
        
        # Construire l'URL publique
        public_url = f"{SUPABASE_URL}/storage/v1/object/public/{BUCKET_NAME}/{storage_path}"
        
        print(f"   ✅ Uploadé : {filename}")
        return public_url
        
    except Exception as e:
        print(f"   ❌ Erreur upload : {e}")
        return None

def process_file(item, index, total):
    """Traite un fichier : génère → upload → supprime local"""
    print(f"\n[{index}/{total}] {item['module_id']} > {item['defi_id']} > {item['content_type']}")
    if item['step_key']:
        print(f"   📍 Étape : {item['step_key']}")
    print(f"   📝 Texte : {item['text'][:50]}...")
    
    # 1. Générer l'audio (SANS le prompt de ton)
    temp_file = generate_audio(item['text'], item['filename'])
    
    if not temp_file:
        return None
    
    # 2. Uploader sur Supabase
    public_url = upload_to_supabase(temp_file, item['filename'])
    
    if not public_url:
        return None
    
    # 3. Supprimer le fichier local
    try:
        temp_file.unlink()
        print(f"   🗑️  Fichier local supprimé")
    except Exception as e:
        print(f"   ⚠️  Impossible de supprimer : {e}")
    
    # 4. Retourner les infos
    return {
        'module_id': item['module_id'],
        'defi_id': item['defi_id'],
        'content_type': item['content_type'],
        'step_key': item['step_key'],
        'filename': item['filename'],
        'url': public_url,
        'text_length': len(item['text'])
    }

def main():
    print("============================================================")
    print("🧙 GÉNÉRATION + UPLOAD AUDIO - VOIX MENTOR")
    print("📚 Leçons Stratégiques + Briefing/FTG")
    print("============================================================\n")
    
    # Vérifier les dépendances
    if not check_dependencies():
        return
    
    # Charger les textes à générer
    input_file = Path(__file__).parent / 'output' / 'texts_pedagogie_mentor.json'
    
    if not input_file.exists():
        print(f"❌ Fichier introuvable : {input_file}")
        print("⚠️  Lance d'abord le script 3_extract_pedagogie_mentor.py")
        return
    
    with open(input_file, 'r', encoding='utf-8') as f:
        texts = json.load(f)
    
    total = len(texts)
    print(f"📊 {total} fichiers à traiter\n")
    
    # Traiter chaque fichier
    results = []
    success_count = 0
    failed_count = 0
    
    for index, item in enumerate(texts, 1):
        result = process_file(item, index, total)
        
        if result:
            results.append(result)
            success_count += 1
        else:
            failed_count += 1
        
        # Petite pause pour éviter de surcharger l'API
        time.sleep(0.5)
    
    # Sauvegarder les résultats
    output_dir = Path(__file__).parent / 'output'
    results_file = output_dir / 'upload_results_mentor.json'
    
    with open(results_file, 'w', encoding='utf-8') as f:
        json.dump(results, f, ensure_ascii=False, indent=2)
    
    print("\n============================================================")
    print("✅ TRAITEMENT TERMINÉ !")
    print("============================================================")
    print(f"✅ Succès : {success_count}/{total}")
    print(f"❌ Échecs : {failed_count}/{total}")
    print(f"💾 Résultats : {results_file}")
    print("\n🎉 Tous les audios Mentor sont en ligne !")

if __name__ == '__main__':
    main()

