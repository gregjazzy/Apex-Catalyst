#!/usr/bin/env python3
"""
Convertir et uploader les 40 Daily Challenges EN manquants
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
TEMP_DIR = Path("temp_mp3_missing")
TEMP_DIR.mkdir(exist_ok=True)

# Charger la liste des manquants
with open('output/missing_daily_challenges_en.json', 'r') as f:
    missing = json.load(f)

print("=" * 70)
print("🎙️  CONVERSION ET UPLOAD DES 40 DAILY CHALLENGES EN MANQUANTS")
print("=" * 70)
print(f"📁 Source: {SOURCE_DIR}")
print(f"📊 Fichiers à traiter: {len(missing)}")
print("=" * 70)

uploaded_count = 0
error_count = 0

for idx, item in enumerate(missing, 1):
    template_id = item['template_id']
    filename_mp3 = item['filename']
    
    # Construire le nom du fichier WAV source
    filename_wav = filename_mp3.replace('.mp3', '.wav')
    wav_path = SOURCE_DIR / filename_wav
    mp3_path = TEMP_DIR / filename_mp3
    storage_path = f"daily_challenges/en/{filename_mp3}"
    
    print(f"\n[{idx}/{len(missing)}] 🎵 {template_id}: {item['title'][:40]}...")
    
    # Vérifier si le fichier WAV existe
    if not wav_path.exists():
        print(f"   ❌ Fichier WAV introuvable: {filename_wav}")
        error_count += 1
        continue
    
    try:
        # 1. Convertir WAV → MP3 compatible iOS
        print(f"   🔄 Conversion WAV → MP3...")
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
            print(f"   ❌ Erreur FFmpeg: {result.stderr[:100]}")
            error_count += 1
            continue
        
        # 2. Lire le fichier MP3
        with open(mp3_path, 'rb') as f:
            mp3_data = f.read()
        
        file_size_kb = len(mp3_data) / 1024
        print(f"   📦 Taille: {file_size_kb:.2f} KB")
        
        # 3. Upload vers Supabase
        print(f"   ☁️  Upload vers Supabase...")
        
        response = supabase.storage.from_('Apex-audio').upload(
            path=storage_path,
            file=mp3_data,
            file_options={"content-type": "audio/mpeg"}
        )
        
        print(f"   ✅ Uploadé: {filename_mp3}")
        uploaded_count += 1
        
        # Nettoyer le fichier temporaire
        mp3_path.unlink()
        
    except Exception as e:
        print(f"   ❌ Erreur: {str(e)[:100]}")
        error_count += 1
        continue

print("\n" + "=" * 70)
print(f"✅ Upload terminé!")
print(f"   📊 Réussis: {uploaded_count}/{len(missing)}")
if error_count > 0:
    print(f"   ❌ Erreurs: {error_count}")
print("=" * 70)

# Nettoyer le dossier temporaire
if TEMP_DIR.exists():
    for f in TEMP_DIR.glob("*"):
        f.unlink()
    TEMP_DIR.rmdir()
    print("🧹 Dossier temporaire nettoyé")



