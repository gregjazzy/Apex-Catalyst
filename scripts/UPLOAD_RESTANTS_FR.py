#!/usr/bin/env python3
"""
Upload des audios restants (Explorer sans launch_week) vers Supabase Storage
"""

import os
from supabase import create_client

SUPABASE_URL = "https://uzjtspywbfnhpjkuhdml.supabase.co"
SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InV6anRzcHl3YmZuaHBqa3VoZG1sIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTczMTI1MDk4NywiZXhwIjoyMDQ2ODI2OTg3fQ.F_Mfm2wLRd2XhxwVzMCkNgvXnPnL0C8kxQdNjBHfmx8"

supabase = create_client(SUPABASE_URL, SUPABASE_KEY)

AUDIO_DIR = "output/audio_restants_fr"
BUCKET = "Apex-audio"
FOLDER = "daily_challenges/fr"

def upload_all():
    files = sorted([f for f in os.listdir(AUDIO_DIR) if f.endswith('.mp3')])
    print(f"📤 Upload de {len(files)} fichiers vers Supabase...")
    
    success = 0
    errors = []
    
    for i, filename in enumerate(files, 1):
        filepath = os.path.join(AUDIO_DIR, filename)
        storage_path = f"{FOLDER}/{filename}"
        
        try:
            with open(filepath, 'rb') as f:
                data = f.read()
            
            # Upload avec upsert (écrase si existe)
            result = supabase.storage.from_(BUCKET).upload(
                storage_path,
                data,
                {"content-type": "audio/mpeg", "upsert": "true"}
            )
            
            success += 1
            print(f"✅ [{i}/{len(files)}] {filename}")
            
        except Exception as e:
            errors.append((filename, str(e)))
            print(f"❌ [{i}/{len(files)}] {filename}: {e}")
    
    print(f"\n{'='*50}")
    print(f"✅ Uploadés: {success}/{len(files)}")
    if errors:
        print(f"❌ Erreurs: {len(errors)}")
        for f, e in errors:
            print(f"   - {f}: {e}")

if __name__ == "__main__":
    upload_all()



