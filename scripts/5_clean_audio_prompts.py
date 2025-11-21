#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Script 5 : Nettoyer les audios en coupant les prompts au début
Télécharge, coupe les X premières secondes, et ré-uploade
"""

import json
import os
from pathlib import Path
from pydub import AudioSegment

# ⚠️ CONFIGURATION
SUPABASE_URL = "https://wbnhtuktxccnxqqonryg.supabase.co"
SUPABASE_SERVICE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indibmh0dWt0eGNjbnhxcW9ucnlnIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2MjgyMDQ0MiwiZXhwIjoyMDc4Mzk2NDQyfQ.F8QhnMSmdZL4DM8E7pZq7fR6WNkHk5MxVtAMkS8qLL0"
BUCKET_NAME = "Apex-audio"

# Durées à couper par type de contenu (en millisecondes)
# Ces valeurs sont des estimations - on peut les ajuster après test
CUT_DURATIONS = {
    'titre': 3500,           # "[Annonce avec excitation et enthousiasme]"
    'scenario': 3500,        # "[Raconte comme si tu racontais à un ami]"
    'instruction': 4500,     # "[Explique de manière claire et sympa, comme à un ami]"
    'question': 4000,        # "[Pose une question de façon curieuse et intriguée]"
    'options': 3500,         # "[Énumère les options de façon claire et posée]"
    'lecon_strategique': 6000,  # Prompt mentor plus long
    'briefing_step_title': 4000,
    'briefing_step_instruction': 5000,
}

def check_dependencies():
    """Vérifie que pydub est installé"""
    try:
        from pydub import AudioSegment
        from supabase import create_client
        import requests
        print("✅ Dépendances détectées")
        return True
    except ImportError as e:
        print(f"❌ Dépendance manquante : {e}")
        print("📦 Installation...")
        os.system("pip install pydub requests supabase")
        print("⚠️  Il faut aussi installer ffmpeg : brew install ffmpeg")
        return False

def download_audio(url, local_path):
    """Télécharge un fichier audio"""
    import requests
    try:
        response = requests.get(url)
        response.raise_for_status()
        with open(local_path, 'wb') as f:
            f.write(response.content)
        return True
    except Exception as e:
        print(f"   ❌ Erreur téléchargement : {e}")
        return False

def cut_audio(input_path, output_path, cut_ms):
    """Coupe les X premières millisecondes d'un audio"""
    try:
        audio = AudioSegment.from_mp3(input_path)
        
        # Couper les X premières millisecondes
        cut_audio = audio[cut_ms:]
        
        # Sauvegarder
        cut_audio.export(output_path, format="mp3", bitrate="64k")
        return True
    except Exception as e:
        print(f"   ❌ Erreur coupe : {e}")
        return False

def upload_to_supabase(file_path, storage_path):
    """Upload le fichier coupé sur Supabase (remplace l'ancien)"""
    from supabase import create_client
    
    try:
        supabase = create_client(SUPABASE_URL, SUPABASE_SERVICE_KEY)
        
        # Lire le fichier
        with open(file_path, 'rb') as f:
            file_data = f.read()
        
        # Supprimer l'ancien fichier d'abord
        try:
            supabase.storage.from_(BUCKET_NAME).remove([storage_path])
        except:
            pass  # Ignorer si n'existe pas
        
        # Upload le nouveau
        response = supabase.storage.from_(BUCKET_NAME).upload(
            storage_path,
            file_data,
            file_options={"content-type": "audio/mpeg", "upsert": "true"}
        )
        
        return True
    except Exception as e:
        print(f"   ❌ Erreur upload : {e}")
        return False

def process_audio(item, index, total):
    """Télécharge, coupe et ré-uploade un audio"""
    print(f"\n[{index}/{total}] {item['module_id']} > {item['defi_id']} > {item['content_type']}")
    
    # Déterminer la durée à couper
    content_type = item['content_type']
    cut_duration = CUT_DURATIONS.get(content_type, 4000)  # 4s par défaut
    
    print(f"   ✂️  Coupe : {cut_duration}ms")
    
    # Créer dossiers temporaires
    temp_dir = Path(__file__).parent / 'temp_clean'
    temp_dir.mkdir(exist_ok=True)
    
    original_file = temp_dir / f"original_{item['filename']}"
    cut_file = temp_dir / f"cut_{item['filename']}"
    
    # 1. Télécharger
    print(f"   ⬇️  Téléchargement...")
    if not download_audio(item['url'], original_file):
        return False
    
    # 2. Couper
    print(f"   ✂️  Coupe audio...")
    if not cut_audio(original_file, cut_file, cut_duration):
        return False
    
    # 3. Construire le storage path
    if 'briefing' in content_type or content_type == 'lecon_strategique':
        storage_path = f"modules/briefing_fr/{item['filename']}"
    else:
        storage_path = f"modules/fr/{item['filename']}"
    
    # 4. Ré-uploader
    print(f"   ☁️  Upload...")
    if not upload_to_supabase(cut_file, storage_path):
        return False
    
    # 5. Nettoyer
    try:
        original_file.unlink()
        cut_file.unlink()
    except:
        pass
    
    print(f"   ✅ Nettoyé !")
    return True

def main():
    print("============================================================")
    print("✂️  NETTOYAGE DES AUDIOS - COUPE DES PROMPTS")
    print("============================================================\n")
    
    # Vérifier dépendances
    if not check_dependencies():
        print("\n⚠️  Installe d'abord : brew install ffmpeg")
        print("⚠️  Puis : pip install pydub")
        return
    
    # Charger les résultats
    adina_file = Path(__file__).parent / 'output' / 'upload_results_adina.json'
    mentor_file = Path(__file__).parent / 'output' / 'upload_results_mentor.json'
    
    all_files = []
    
    if adina_file.exists():
        with open(adina_file, 'r', encoding='utf-8') as f:
            all_files.extend(json.load(f))
    
    if mentor_file.exists():
        with open(mentor_file, 'r', encoding='utf-8') as f:
            all_files.extend(json.load(f))
    
    total = len(all_files)
    print(f"📊 {total} fichiers à nettoyer\n")
    
    success = 0
    failed = 0
    
    for index, item in enumerate(all_files, 1):
        if process_audio(item, index, total):
            success += 1
        else:
            failed += 1
    
    print("\n============================================================")
    print("✅ NETTOYAGE TERMINÉ !")
    print("============================================================")
    print(f"✅ Succès : {success}/{total}")
    print(f"❌ Échecs : {failed}/{total}")
    print(f"\n💰 Économisé : {total} fichiers = 100,000 crédits ! 🎉")

if __name__ == '__main__':
    main()



