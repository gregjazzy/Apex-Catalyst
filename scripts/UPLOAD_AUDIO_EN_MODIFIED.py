#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Upload des audios ANGLAIS modifiés vers Supabase
Convertit WAV → MP3 et renomme correctement
"""
import os
import subprocess
from supabase import create_client

# Configuration
SUPABASE_URL = "https://wbnhtuktxccnxqqonryg.supabase.co"
SUPABASE_SERVICE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indibmh0dWt0eGNjbnhxcW9ucnlnIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2MjgyMDQ0MiwiZXhwIjoyMDc4Mzk2NDQyfQ.F8QhnMSmdZL4DM8E7pZq7fR6WNkHk5MxVtAMkS8qLL0"

AUDIO_DIR = "/Users/gregorymittelette/Documents/coqui/daily_challenges_modified_jenny/"

# Mapping des fichiers
FILE_MAPPING = {
    "ai-01-en.wav": "daily_challenge_ai_01_en.mp3",
    "ai-13-en.wav": "daily_challenge_ai_13_en.mp3",
    "conc-01-en.wav": "daily_challenge_conc_01_en.mp3",
    "conc-02-en.wav": "daily_challenge_conc_02_en.mp3",
    "conc-04-en.wav": "daily_challenge_conc_04_en.mp3",
    "conf-03-en.wav": "daily_challenge_conf_03_en.mp3",
    "conf-10-en.wav": "daily_challenge_conf_10_en.mp3",
    "div-02-en.wav": "daily_challenge_div_02_en.mp3",
    "div-08-en.wav": "daily_challenge_div_08_en.mp3",
    "div-12-en.wav": "daily_challenge_div_12_en.mp3",
    "div-15-en.wav": "daily_challenge_div_15_en.mp3",
    "org-01-en.wav": "daily_challenge_org_01_en.mp3",
}

# Initialisation
supabase = create_client(SUPABASE_URL, SUPABASE_SERVICE_KEY)

print("🎵 UPLOAD DES AUDIOS ANGLAIS MODIFIÉS VERS SUPABASE")
print("=" * 80)
print(f"Dossier source : {AUDIO_DIR}")
print(f"Nombre de fichiers : {len(FILE_MAPPING)}")
print("=" * 80)

success_count = 0
error_count = 0

for wav_file, mp3_file in FILE_MAPPING.items():
    wav_path = os.path.join(AUDIO_DIR, wav_file)
    
    if not os.path.exists(wav_path):
        print(f"\n❌ {wav_file} : Fichier introuvable")
        error_count += 1
        continue
    
    print(f"\n🎵 {wav_file} → {mp3_file}")
    
    try:
        # Convertir WAV → MP3 avec ffmpeg
        print(f"   ⏳ Conversion WAV → MP3...")
        mp3_temp_path = f"/tmp/{mp3_file}"
        
        result = subprocess.run([
            "ffmpeg", "-i", wav_path,
            "-codec:a", "libmp3lame",
            "-b:a", "192k",
            "-y",  # Overwrite
            mp3_temp_path
        ], capture_output=True, text=True)
        
        if result.returncode != 0:
            print(f"   ❌ Erreur de conversion : {result.stderr}")
            error_count += 1
            continue
        
        print(f"   ✅ Converti en MP3")
        
        # Upload vers Supabase
        print(f"   ⏳ Upload vers Supabase...")
        with open(mp3_temp_path, "rb") as f:
            supabase.storage.from_("audio").upload(
                mp3_file,
                f,
                file_options={"content-type": "audio/mpeg", "upsert": "true"}
            )
        
        print(f"   ✅ Upload réussi")
        
        # Nettoyer le fichier temporaire
        os.remove(mp3_temp_path)
        
        success_count += 1
        
    except Exception as e:
        print(f"   ❌ Erreur : {e}")
        error_count += 1

# Résumé
print("\n" + "=" * 80)
print("📊 RÉSUMÉ")
print("=" * 80)
print(f"✅ Succès : {success_count}/{len(FILE_MAPPING)}")
print(f"❌ Erreurs : {error_count}/{len(FILE_MAPPING)}")

if success_count == len(FILE_MAPPING):
    print("\n🎉 TOUS LES AUDIOS ANGLAIS ONT ÉTÉ UPLOADÉS !")
    print("📝 Prochaine étape : Générer et uploader les audios français")
else:
    print(f"\n⚠️  {error_count} audio(s) n'ont pas pu être uploadés")

