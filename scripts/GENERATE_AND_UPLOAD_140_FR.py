#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
GÉNÉRATION ET UPLOAD DES 140 DAILY CHALLENGES FRANÇAIS
Utilise ElevenLabs (voix Adina) + Upload sur Supabase
"""

import json
import os
import time
from pathlib import Path

# ⚠️ CONFIGURATION
ELEVENLABS_API_KEY = "sk_b45ffd68ef25e704f357a63127d71884f3a8d631d9f1ff02"
VOICE_ID_ADINA = "FvmvwvObRqIHojkEGh5N"
SUPABASE_URL = "https://wbnhtuktxccnxqqonryg.supabase.co"
SUPABASE_SERVICE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indibmh0dWt0eGNjbnhxcW9ucnlnIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2MjgyMDQ0MiwiZXhwIjoyMDc4Mzk2NDQyfQ.F8QhnMSmdZL4DM8E7pZq7fR6WNkHk5MxVtAMkS8qLL0"
BUCKET_NAME = "Apex-audio"
STORAGE_PATH = "daily_challenges/fr"

# Paramètres de voix
VOICE_SETTINGS = {
    "stability": 0.70,
    "similarity_boost": 1.0,
    "style": 0.30,
    "use_speaker_boost": True
}

OUTPUT_FORMAT = "mp3_44100_64"
MODEL_ID = "eleven_multilingual_v2"

# MODE TEST : True = seulement 5 fichiers
TEST_MODE = False
TEST_LIMIT = 5

TEMP_DIR = Path(__file__).parent / 'temp_daily_challenges_fr'

def check_dependencies():
    try:
        from elevenlabs.client import ElevenLabs
        from supabase import create_client
        return True
    except ImportError:
        print("📦 Installation des dépendances...")
        os.system("pip install elevenlabs supabase")
        return False

def generate_audio(text, filename):
    """Génère l'audio avec ElevenLabs"""
    from elevenlabs.client import ElevenLabs
    
    client = ElevenLabs(api_key=ELEVENLABS_API_KEY)
    
    try:
        audio = client.text_to_speech.convert(
            text=text,
            voice_id=VOICE_ID_ADINA,
            model_id=MODEL_ID,
            voice_settings=VOICE_SETTINGS,
            output_format=OUTPUT_FORMAT
        )
        
        TEMP_DIR.mkdir(exist_ok=True)
        temp_file = TEMP_DIR / filename
        
        with open(temp_file, 'wb') as f:
            for chunk in audio:
                f.write(chunk)
        
        return temp_file
        
    except Exception as e:
        print(f"   ❌ Erreur génération : {e}")
        return None

def upload_to_supabase(file_path, filename):
    """Upload sur Supabase"""
    from supabase import create_client
    
    try:
        supabase = create_client(SUPABASE_URL, SUPABASE_SERVICE_KEY)
        
        with open(file_path, 'rb') as f:
            file_data = f.read()
        
        storage_file_path = f"{STORAGE_PATH}/{filename}"
        
        # Vérifier si le fichier existe déjà
        try:
            existing = supabase.storage.from_(BUCKET_NAME).list(STORAGE_PATH)
            file_exists = any(f['name'] == filename for f in existing)
            
            if file_exists:
                supabase.storage.from_(BUCKET_NAME).update(
                    storage_file_path,
                    file_data,
                    file_options={"content-type": "audio/mpeg"}
                )
                return 'updated'
            else:
                supabase.storage.from_(BUCKET_NAME).upload(
                    storage_file_path,
                    file_data,
                    file_options={"content-type": "audio/mpeg"}
                )
                return 'uploaded'
        except Exception as e:
            print(f"   ⚠️  Erreur vérification/upload : {e}")
            return None
            
    except Exception as e:
        print(f"   ❌ Erreur Supabase : {e}")
        return None

def main():
    print("🎙️  GÉNÉRATION DES 140 DAILY CHALLENGES FRANÇAIS")
    print("=" * 60)
    
    if not check_dependencies():
        return
    
    # 1. Extraire les données depuis le SQL
    print("\n📝 Étape 1 : Extraction depuis le SQL...")
    
    import sys
    sys.path.append(str(Path(__file__).parent))
    
    # Exécuter le script d'extraction
    import subprocess
    result = subprocess.run([
        'python3',
        str(Path(__file__).parent / 'extract_140_daily_challenges_fr_FINAL.py')
    ], capture_output=True, text=True)
    
    if result.returncode != 0:
        print(f"❌ Erreur extraction : {result.stderr}")
        return
    
    print(result.stdout)
    
    # 2. Charger les données extraites
    json_file = Path(__file__).parent / 'output' / 'texts_daily_challenges_140_fr_COMPLETE_FINAL.json'
    
    if not json_file.exists():
        print(f"❌ Fichier non trouvé : {json_file}")
        return
    
    with open(json_file, 'r', encoding='utf-8') as f:
        challenges = json.load(f)
    
    total = len(challenges)
    if TEST_MODE:
        challenges = challenges[:TEST_LIMIT]
        print(f"\n🧪 MODE TEST : {len(challenges)} fichiers seulement\n")
    else:
        print(f"\n🚀 MODE PRODUCTION : {total} fichiers\n")
    
    # 3. Générer et uploader
    success_count = 0
    failed = []
    
    for idx, challenge in enumerate(challenges, 1):
        template_id = challenge['template_id']
        filename = challenge['filename']
        text = challenge['text_for_tts']
        
        print(f"\n[{idx}/{len(challenges)}] 🎵 {template_id}")
        print(f"   Texte : {text[:100]}...")
        
        # Générer l'audio
        temp_file = generate_audio(text, filename)
        
        if not temp_file:
            failed.append(template_id)
            continue
        
        print(f"   ✅ Audio généré")
        
        # Upload sur Supabase
        status = upload_to_supabase(temp_file, filename)
        
        if status == 'uploaded':
            print(f"   ✅ Uploadé sur Supabase")
            success_count += 1
        elif status == 'updated':
            print(f"   ✅ Mis à jour sur Supabase")
            success_count += 1
        else:
            print(f"   ❌ Échec upload")
            failed.append(template_id)
        
        # Nettoyer le fichier temporaire
        if temp_file.exists():
            temp_file.unlink()
        
        # Petite pause pour éviter de surcharger l'API
        if idx < len(challenges):
            time.sleep(1)
    
    # 4. Résumé
    print("\n" + "=" * 60)
    print(f"✅ TERMINÉ : {success_count}/{len(challenges)} fichiers uploadés")
    
    if failed:
        print(f"\n❌ Échecs ({len(failed)}) :")
        for f in failed:
            print(f"   - {f}")
    
    print(f"\n📁 Fichiers dans : {SUPABASE_URL}/storage/v1/object/public/{BUCKET_NAME}/{STORAGE_PATH}/")

if __name__ == '__main__':
    main()

