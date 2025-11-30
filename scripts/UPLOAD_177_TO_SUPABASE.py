#!/usr/bin/env python3
"""
Upload des 177 fichiers MP3 Coqui vers Supabase Storage.
"""

import os
import requests

# Configuration Supabase
SUPABASE_URL = "https://dwskjjqpciupffljexas.supabase.co"
SUPABASE_SERVICE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR3c2tqanFwY2l1cGZmbGpleGFzIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTczMTUxNTQzNCwiZXhwIjoyMDQ3MDkxNDM0fQ.TZfTI9LW2NlNxPM5g6BNb_IElC3gQTgv98AXg_o6nNQ"
BUCKET_NAME = "Apex-audio"
FOLDER_PATH = "daily_challenges/en/"

# Dossier source
SOURCE_DIR = "/Users/gregorymittelette/Documents/Apex-Desktop/scripts/output/audio_177_coqui_en"

# Tracking
TRACKING_FILE = "/Users/gregorymittelette/Documents/Apex-Desktop/scripts/output/COQUI_177_UPLOADED.txt"

def load_uploaded():
    if os.path.exists(TRACKING_FILE):
        with open(TRACKING_FILE, 'r') as f:
            return set(line.strip() for line in f if line.strip())
    return set()

def save_uploaded(files):
    with open(TRACKING_FILE, 'w') as f:
        for filename in sorted(files):
            f.write(f"{filename}\n")

def upload_file(filepath, remote_path):
    """Upload un fichier via l'API REST Supabase Storage"""
    url = f"{SUPABASE_URL}/storage/v1/object/{BUCKET_NAME}/{remote_path}"
    
    headers = {
        "Authorization": f"Bearer {SUPABASE_SERVICE_KEY}",
        "Content-Type": "audio/mpeg",
    }
    
    with open(filepath, 'rb') as f:
        response = requests.post(url, headers=headers, data=f.read())
    
    if response.status_code in [200, 201]:
        return True
    elif response.status_code == 409:  # Already exists, try upsert
        # Use PUT for upsert
        with open(filepath, 'rb') as f:
            response = requests.put(url, headers=headers, data=f.read())
        return response.status_code in [200, 201]
    else:
        print(f"  Erreur {response.status_code}: {response.text[:100]}")
        return False

def main():
    uploaded = load_uploaded()
    print(f"Déjà uploadés: {len(uploaded)}")
    
    # Lister les MP3
    mp3_files = sorted([f for f in os.listdir(SOURCE_DIR) if f.endswith('.mp3')])
    print(f"Fichiers MP3: {len(mp3_files)}")
    
    # Filtrer
    to_upload = [f for f in mp3_files if f not in uploaded]
    print(f"À uploader: {len(to_upload)}")
    
    if not to_upload:
        print("Tous les fichiers sont déjà uploadés!")
        return
    
    success = 0
    errors = 0
    
    for i, filename in enumerate(to_upload):
        filepath = os.path.join(SOURCE_DIR, filename)
        remote_path = f"{FOLDER_PATH}{filename}"
        
        print(f"[{i+1}/{len(to_upload)}] {filename}...", end=" ")
        
        if upload_file(filepath, remote_path):
            print("✓")
            uploaded.add(filename)
            save_uploaded(uploaded)
            success += 1
        else:
            print("✗")
            errors += 1
    
    print(f"\n{'='*50}")
    print(f"✅ Succès: {success}")
    print(f"❌ Erreurs: {errors}")
    print(f"📁 Total uploadés: {len(uploaded)}")

if __name__ == "__main__":
    main()

