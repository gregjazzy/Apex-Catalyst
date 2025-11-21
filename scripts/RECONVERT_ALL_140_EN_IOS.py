#!/usr/bin/env python3
"""
Reconvertir TOUS les 140 Daily Challenges EN avec encodage compatible iOS
"""
import subprocess
import json
from pathlib import Path
from supabase import create_client

SUPABASE_URL = "https://wbnhtuktxccnxqqonryg.supabase.co"
SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indibmh0dWt0eGNjbnhxcW9ucnlnIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2MjgyMDQ0MiwiZXhwIjoyMDc4Mzk2NDQyfQ.F8QhnMSmdZL4DM8E7pZq7fR6WNkHk5MxVtAMkS8qLL0"
supabase = create_client(SUPABASE_URL, SUPABASE_KEY)

# Chemins
SOURCE_DIR = Path("/Users/gregorymittelette/Documents/coqui/daily_challenges_140_COMPLETE_REVISED_FINAL_jenny")
TEMP_DIR = Path("temp_mp3_reconvert")
TEMP_DIR.mkdir(exist_ok=True)

# Charger les 140 challenges
with open('output/texts_daily_challenges_140_en_COMPLETE_REVISED_FINAL.json', 'r') as f:
    challenges = json.load(f)

print("=" * 70)
print("🎙️  RECONVERSION COMPLÈTE DES 140 DAILY CHALLENGES EN (iOS-COMPATIBLE)")
print("=" * 70)
print(f"📁 Source: {SOURCE_DIR}")
print(f"📊 Fichiers à traiter: {len(challenges)}")
print("⚠️  Mode: REMPLACEMENT (update)")
print("=" * 70)

updated_count = 0
error_count = 0

for idx, challenge in enumerate(challenges, 1):
    template_id = challenge['template_id']
    filename_mp3 = challenge['filename']
    title = challenge['title']
    
    # Construire les chemins
    filename_wav = filename_mp3.replace('.mp3', '.wav')
    wav_path = SOURCE_DIR / filename_wav
    mp3_path = TEMP_DIR / filename_mp3
    storage_path = f"daily_challenges/en/{filename_mp3}"
    
    print(f"\n[{idx}/{len(challenges)}] 🎵 {template_id}: {title[:35]}...")
    
    # Vérifier si le fichier WAV existe
    if not wav_path.exists():
        print(f"   ❌ WAV introuvable: {filename_wav}")
        error_count += 1
        continue
    
    try:
        # 1. Convertir WAV → MP3 compatible iOS
        ffmpeg_cmd = [
            "ffmpeg", "-y", "-i", str(wav_path),
            "-codec:a", "libmp3lame",
            "-ar", "44100",
            "-ac", "2",
            "-b:a", "128k",
            "-write_xing", "0",
            str(mp3_path)
        ]
        
        result = subprocess.run(ffmpeg_cmd, capture_output=True, text=True)
        
        if result.returncode != 0:
            print(f"   ❌ FFmpeg error")
            error_count += 1
            continue
        
        # 2. Lire le MP3
        with open(mp3_path, 'rb') as f:
            mp3_data = f.read()
        
        # 3. Update sur Supabase (remplace l'ancien)
        response = supabase.storage.from_('Apex-audio').update(
            path=storage_path,
            file=mp3_data,
            file_options={"content-type": "audio/mpeg"}
        )
        
        print(f"   ✅ Mis à jour")
        updated_count += 1
        
        # Nettoyer
        mp3_path.unlink()
        
    except Exception as e:
        print(f"   ❌ Erreur: {str(e)[:50]}")
        error_count += 1
        continue

print("\n" + "=" * 70)
print(f"✅ Reconversion terminée!")
print(f"   📊 Mis à jour: {updated_count}/{len(challenges)}")
if error_count > 0:
    print(f"   ❌ Erreurs: {error_count}")
print("=" * 70)

# Nettoyer
if TEMP_DIR.exists():
    for f in TEMP_DIR.glob("*"):
        f.unlink()
    TEMP_DIR.rmdir()



