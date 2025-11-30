#!/usr/bin/env python3
"""
Upload des 168 audios modules Challenger/Leader FR vers Supabase
"""
import os
from supabase import create_client, Client

SUPABASE_URL = "https://wbnhtuktxccnxqqonryg.supabase.co"
SUPABASE_SERVICE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indibmh0dWt0eGNjbnhxcW9ucnlnIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2MjgyMDQ0MiwiZXhwIjoyMDc4Mzk2NDQyfQ.F8QhnMSmdZL4DM8E7pZq7fR6WNkHk5MxVtAMkS8qLL0"
supabase: Client = create_client(SUPABASE_URL, SUPABASE_SERVICE_KEY)

AUDIO_DIR = "/Users/gregorymittelette/Documents/Apex-Desktop/scripts/output/audio_modules_fr"
BUCKET_NAME = "Apex-audio"

def upload():
    print("=" * 70)
    print("📤 UPLOAD MODULES CHALLENGER/LEADER FR → SUPABASE")
    print("=" * 70)
    
    audio_files = sorted([f for f in os.listdir(AUDIO_DIR) if f.endswith('.mp3')])
    print(f"📊 {len(audio_files)} fichiers à uploader\n")
    
    success = 0
    errors = 0
    
    for i, filename in enumerate(audio_files, 1):
        file_path = os.path.join(AUDIO_DIR, filename)
        file_size = os.path.getsize(file_path)
        
        storage_path = f"modules/fr/{filename}"
        
        try:
            with open(file_path, 'rb') as f:
                audio_data = f.read()
            
            response = supabase.storage.from_(BUCKET_NAME).upload(
                path=storage_path,
                file=audio_data,
                file_options={"content-type": "audio/mpeg", "upsert": "true"}
            )
            
            print(f"✅ [{i}/{len(audio_files)}] {filename} - {file_size // 1024} KB")
            success += 1
            
        except Exception as e:
            error_msg = str(e)
            if "Duplicate" in error_msg or "already exists" in error_msg:
                print(f"⏭️ [{i}/{len(audio_files)}] {filename} - déjà présent")
                success += 1
            else:
                print(f"❌ [{i}/{len(audio_files)}] {filename} - {error_msg[:50]}")
                errors += 1
    
    print("\n" + "=" * 70)
    print(f"✅ Uploadés : {success}/{len(audio_files)}")
    print(f"❌ Erreurs  : {errors}")

if __name__ == "__main__":
    upload()

