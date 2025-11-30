#!/usr/bin/env python3
"""
Script pour convertir les 177 fichiers WAV Coqui en MP3 et les uploader dans Supabase Storage.
"""

import os
import subprocess
from supabase import create_client, Client

# Configuration Supabase
SUPABASE_URL = "https://dwskjjqpciupffljexas.supabase.co"
SUPABASE_SERVICE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR3c2tqanFwY2l1cGZmbGpleGFzIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTczMTUxNTQzNCwiZXhwIjoyMDQ3MDkxNDM0fQ.TZfTI9LW2NlNxPM5g6BNb_IElC3gQTgv98AXg_o6nNQ"
SUPABASE_BUCKET_NAME = "Apex-audio"
SUPABASE_FOLDER_PATH = "daily_challenges/en/"

# Dossiers
SOURCE_DIR = "/Users/gregorymittelette/Documents/coqui/defis_177_jenny"
OUTPUT_DIR = "/Users/gregorymittelette/Documents/Apex-Desktop/scripts/output/audio_177_coqui_en"

# Tracking file pour éviter les doublons
TRACKING_FILE = "/Users/gregorymittelette/Documents/Apex-Desktop/scripts/output/COQUI_177_TRACKING.txt"

def load_tracking():
    """Charger les fichiers déjà uploadés"""
    if os.path.exists(TRACKING_FILE):
        with open(TRACKING_FILE, 'r') as f:
            return set(line.strip() for line in f if line.strip())
    return set()

def save_tracking(uploaded_files):
    """Sauvegarder les fichiers uploadés"""
    with open(TRACKING_FILE, 'w') as f:
        for filename in sorted(uploaded_files):
            f.write(f"{filename}\n")

def convert_wav_to_mp3(wav_path, mp3_path):
    """Convertir un fichier WAV en MP3"""
    try:
        subprocess.run([
            'ffmpeg', '-y', '-i', wav_path,
            '-codec:a', 'libmp3lame', '-qscale:a', '2',
            mp3_path
        ], check=True, capture_output=True)
        return True
    except subprocess.CalledProcessError as e:
        print(f"Erreur conversion {wav_path}: {e}")
        return False

def upload_to_supabase(supabase: Client, local_path: str, remote_path: str):
    """Uploader un fichier vers Supabase Storage"""
    try:
        with open(local_path, 'rb') as f:
            file_data = f.read()
        
        # Supprimer si existe déjà
        try:
            supabase.storage.from_(SUPABASE_BUCKET_NAME).remove([remote_path])
        except:
            pass
        
        # Upload
        response = supabase.storage.from_(SUPABASE_BUCKET_NAME).upload(
            remote_path,
            file_data,
            {"content-type": "audio/mpeg"}
        )
        return True
    except Exception as e:
        print(f"Erreur upload {remote_path}: {e}")
        return False

def main():
    # Créer le dossier de sortie
    os.makedirs(OUTPUT_DIR, exist_ok=True)
    
    # Charger le tracking
    uploaded_files = load_tracking()
    print(f"Fichiers déjà uploadés: {len(uploaded_files)}")
    
    # Initialiser Supabase
    supabase: Client = create_client(SUPABASE_URL, SUPABASE_SERVICE_KEY)
    
    # Lister les fichiers WAV
    wav_files = [f for f in os.listdir(SOURCE_DIR) if f.endswith('.wav')]
    wav_files.sort()
    
    print(f"\nFichiers WAV trouvés: {len(wav_files)}")
    
    # Filtrer ceux déjà uploadés
    to_process = [f for f in wav_files if f.replace('.wav', '.mp3') not in uploaded_files]
    print(f"Fichiers à traiter: {len(to_process)}")
    
    if not to_process:
        print("Tous les fichiers sont déjà uploadés!")
        return
    
    # Traiter chaque fichier
    success_count = 0
    error_count = 0
    
    for i, wav_filename in enumerate(to_process):
        mp3_filename = wav_filename.replace('.wav', '.mp3')
        wav_path = os.path.join(SOURCE_DIR, wav_filename)
        mp3_path = os.path.join(OUTPUT_DIR, mp3_filename)
        remote_path = f"{SUPABASE_FOLDER_PATH}{mp3_filename}"
        
        print(f"\n[{i+1}/{len(to_process)}] {wav_filename}")
        
        # Étape 1: Convertir
        print("  → Conversion WAV → MP3...", end=" ")
        if not convert_wav_to_mp3(wav_path, mp3_path):
            error_count += 1
            print("ERREUR")
            continue
        print("OK")
        
        # Étape 2: Upload
        print(f"  → Upload vers Supabase...", end=" ")
        if not upload_to_supabase(supabase, mp3_path, remote_path):
            error_count += 1
            print("ERREUR")
            continue
        print("OK")
        
        # Marquer comme uploadé
        uploaded_files.add(mp3_filename)
        save_tracking(uploaded_files)
        success_count += 1
        
        # Supprimer le MP3 local pour économiser l'espace
        os.remove(mp3_path)
    
    print(f"\n{'='*50}")
    print(f"TERMINÉ!")
    print(f"  ✅ Succès: {success_count}")
    print(f"  ❌ Erreurs: {error_count}")
    print(f"  📁 Total uploadés: {len(uploaded_files)}")

if __name__ == "__main__":
    main()

