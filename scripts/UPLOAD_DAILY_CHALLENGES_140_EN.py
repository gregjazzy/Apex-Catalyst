#!/usr/bin/env python3
"""
Upload des 140 Daily Challenges EN (Jenny voice) vers Supabase
Convertit WAV → MP3 et upload dans daily_challenges/en/
"""
import os
import subprocess
from pathlib import Path
from supabase import create_client

# Configuration Supabase
SUPABASE_URL = "https://wbnhtuktxccnxqqonryg.supabase.co"
SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indibmh0dWt0eGNjbnhxcW9ucnlnIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2MjgyMDQ0MiwiZXhwIjoyMDc4Mzk2NDQyfQ.F8QhnMSmdZL4DM8E7pZq7fR6WNkHk5MxVtAMkS8qLL0"
supabase = create_client(SUPABASE_URL, SUPABASE_KEY)

# Chemins
SOURCE_DIR = Path("/Users/gregorymittelette/Documents/coqui/daily_challenges_140_jenny_FINAL")
TEMP_DIR = Path("temp_mp3")
TEMP_DIR.mkdir(exist_ok=True)

# Bucket Supabase
BUCKET_NAME = "Apex-audio"
STORAGE_PATH = "daily_challenges/en"

print("=" * 70)
print("🎙️  UPLOAD 140 DAILY CHALLENGES EN (JENNY VOICE)")
print("=" * 70)
print(f"📁 Source: {SOURCE_DIR}")
print(f"☁️  Destination: {BUCKET_NAME}/{STORAGE_PATH}/")
print("=" * 70)

# Lister tous les fichiers WAV
wav_files = sorted(SOURCE_DIR.glob("*.wav"))
print(f"\n📊 {len(wav_files)} fichiers WAV trouvés")

if len(wav_files) == 0:
    print("❌ Aucun fichier WAV trouvé!")
    exit(1)

uploaded_count = 0
error_count = 0

for idx, wav_file in enumerate(wav_files, 1):
    filename_stem = wav_file.stem  # daily_challenge_comm_01_en
    mp3_filename = f"{filename_stem}.mp3"
    temp_mp3_path = TEMP_DIR / mp3_filename
    storage_file_path = f"{STORAGE_PATH}/{mp3_filename}"
    
    print(f"\n[{idx}/{len(wav_files)}] 🎵 {filename_stem}")
    
    try:
        # 1. Convertir WAV → MP3 avec FFmpeg
        print(f"   🔄 Conversion WAV → MP3...")
        ffmpeg_cmd = [
            "ffmpeg", "-y", "-i", str(wav_file),
            "-ar", "44100",
            "-ac", "2",
            "-b:a", "192k",
            "-f", "mp3",
            str(temp_mp3_path)
        ]
        
        result = subprocess.run(
            ffmpeg_cmd,
            capture_output=True,
            text=True
        )
        
        if result.returncode != 0:
            print(f"   ❌ Erreur FFmpeg: {result.stderr[:100]}")
            error_count += 1
            continue
        
        # 2. Lire le fichier MP3
        with open(temp_mp3_path, 'rb') as f:
            mp3_data = f.read()
        
        # 3. Upload vers Supabase (avec update pour remplacer si existe)
        print(f"   ☁️  Upload vers Supabase...")
        
        # Essayer update d'abord
        try:
            response = supabase.storage.from_(BUCKET_NAME).update(
                path=storage_file_path,
                file=mp3_data,
                file_options={"content-type": "audio/mpeg"}
            )
            print(f"   ✅ Mis à jour: {mp3_filename}")
        except Exception as e:
            # Si update échoue, faire upload
            response = supabase.storage.from_(BUCKET_NAME).upload(
                path=storage_file_path,
                file=mp3_data,
                file_options={"content-type": "audio/mpeg"}
            )
            print(f"   ✅ Uploadé: {mp3_filename}")
        
        uploaded_count += 1
        
        # Nettoyer le fichier temporaire
        temp_mp3_path.unlink()
        
    except Exception as e:
        print(f"   ❌ Erreur: {str(e)[:100]}")
        error_count += 1
        continue

print("\n" + "=" * 70)
print(f"✅ Upload terminé!")
print(f"   📊 Succès: {uploaded_count}/{len(wav_files)}")
if error_count > 0:
    print(f"   ❌ Erreurs: {error_count}")
print("=" * 70)

# Nettoyer le dossier temporaire
if TEMP_DIR.exists():
    for f in TEMP_DIR.glob("*"):
        f.unlink()
    TEMP_DIR.rmdir()
    print("🧹 Dossier temporaire nettoyé")



