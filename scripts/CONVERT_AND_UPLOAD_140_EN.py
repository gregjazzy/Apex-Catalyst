#!/usr/bin/env python3
"""
Convertit les audios WAV en MP3 et les upload vers Supabase
"""
import os
import subprocess
from supabase import create_client, Client

# Configuration
SUPABASE_URL = "https://wbnhtuktxccnxqqonryg.supabase.co"
SUPABASE_SERVICE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indibmh0dWt0eGNjbnhxcW9ucnlnIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2MjgyMDQ0MiwiZXhwIjoyMDc4Mzk2NDQyfQ.F8QhnMSmdZL4DM8E7pZq7fR6WNkHk5MxVtAMkS8qLL0"
supabase: Client = create_client(SUPABASE_URL, SUPABASE_SERVICE_KEY)

# Chemins
WAV_DIR = "/Users/gregorymittelette/Documents/coqui/daily_challenges_140_normalized_jenny"
MP3_DIR = "/Users/gregorymittelette/Documents/Apex-Desktop/audios_en_140"
BUCKET_NAME = "Apex-audio"

def convert_and_upload():
    """Convertit WAV → MP3 et upload vers Supabase"""
    
    print("🎵 CONVERSION ET UPLOAD DES 140 AUDIOS ANGLAIS")
    print("=" * 80)
    print(f"📁 Source WAV : {WAV_DIR}")
    print(f"📁 Destination MP3 : {MP3_DIR}")
    print(f"🪣 Bucket Supabase : {BUCKET_NAME}/daily_challenges/en/")
    print("=" * 80 + "\n")
    
    # Créer le dossier MP3
    os.makedirs(MP3_DIR, exist_ok=True)
    
    # Lister tous les fichiers WAV
    wav_files = sorted([f for f in os.listdir(WAV_DIR) if f.endswith('.wav')])
    
    print(f"📊 {len(wav_files)} fichiers à traiter\n")
    
    success_count = 0
    error_count = 0
    
    for i, wav_filename in enumerate(wav_files, 1):
        wav_path = os.path.join(WAV_DIR, wav_filename)
        
        # Convertir le nom de fichier : ai-01-en.wav → daily_challenge_ai_01_en.mp3
        base_name = wav_filename.replace('.wav', '').replace('-', '_')
        mp3_filename = f"daily_challenge_{base_name}.mp3"
        mp3_path = os.path.join(MP3_DIR, mp3_filename)
        
        try:
            # 1. Convertir WAV → MP3 avec ffmpeg
            print(f"🔄 [{i}/{len(wav_files)}] Conversion : {wav_filename} → {mp3_filename}...")
            
            result = subprocess.run([
                'ffmpeg', '-i', wav_path,
                '-codec:a', 'libmp3lame',
                '-qscale:a', '2',
                '-y',  # Overwrite
                mp3_path
            ], capture_output=True, text=True)
            
            if result.returncode != 0:
                print(f"❌ Erreur conversion : {result.stderr}")
                error_count += 1
                continue
            
            # 2. Upload vers Supabase
            file_size = os.path.getsize(mp3_path)
            storage_path = f"daily_challenges/en/{mp3_filename}"
            
            with open(mp3_path, 'rb') as f:
                audio_data = f.read()
            
            response = supabase.storage.from_(BUCKET_NAME).upload(
                path=storage_path,
                file=audio_data,
                file_options={"content-type": "audio/mpeg", "upsert": "true"}
            )
            
            print(f"   ✅ Uploadé : {file_size // 1024} KB")
            success_count += 1
            
        except Exception as e:
            print(f"❌ [{i}/{len(wav_files)}] {wav_filename} - Erreur : {e}")
            error_count += 1
    
    print("\n" + "=" * 80)
    print("✅ TRAITEMENT TERMINÉ !")
    print("=" * 80)
    print(f"📊 Résultat :")
    print(f"   ✅ Succès : {success_count}/{len(wav_files)}")
    print(f"   ❌ Erreurs : {error_count}/{len(wav_files)}")
    print(f"\n🎵 Les audios anglais sont maintenant disponibles dans l'application !")
    print("=" * 80)

if __name__ == "__main__":
    convert_and_upload()

