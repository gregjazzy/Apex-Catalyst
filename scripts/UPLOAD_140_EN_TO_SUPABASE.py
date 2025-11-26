#!/usr/bin/env python3
"""
Upload des 140 audios anglais vers Supabase Storage
Bucket: Apex-audio/daily_challenges/en/
"""
import os
from supabase import create_client, Client
from pathlib import Path

# Configuration
SUPABASE_URL = "https://wbnhtuktxccnxqqonryg.supabase.co"
SUPABASE_SERVICE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indibmh0dWt0eGNjbnhxcW9ucnlnIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2MjgyMDQ0MiwiZXhwIjoyMDc4Mzk2NDQyfQ.F8QhnMSmdZL4DM8E7pZq7fR6WNkHk5MxVtAMkS8qLL0"
supabase: Client = create_client(SUPABASE_URL, SUPABASE_SERVICE_KEY)

# Chemins
AUDIO_DIR = "/Users/gregorymittelette/Documents/coqui/daily_challenges_140_normalized_jenny"
BUCKET_NAME = "Apex-audio"

def upload_audio_files():
    """Upload tous les fichiers MP3 vers Supabase"""
    
    print("📤 UPLOAD DES 140 AUDIOS ANGLAIS VERS SUPABASE")
    print("=" * 80)
    print(f"📁 Dossier source : {AUDIO_DIR}")
    print(f"🪣 Bucket Supabase : {BUCKET_NAME}")
    print(f"📂 Sous-dossier : daily_challenges/en/")
    print("=" * 80 + "\n")
    
    # Lister tous les fichiers MP3
    audio_files = sorted([f for f in os.listdir(AUDIO_DIR) if f.endswith('.mp3')])
    
    print(f"📊 {len(audio_files)} fichiers à uploader\n")
    
    success_count = 0
    error_count = 0
    skipped_count = 0
    
    for i, filename in enumerate(audio_files, 1):
        file_path = os.path.join(AUDIO_DIR, filename)
        
        # Vérifier la taille du fichier (éviter les fichiers vides)
        file_size = os.path.getsize(file_path)
        if file_size == 0:
            print(f"⏭️  [{i}/{len(audio_files)}] {filename} - Fichier vide, ignoré")
            skipped_count += 1
            continue
        
        # Chemin dans Supabase avec le sous-dossier
        storage_path = f"daily_challenges/en/{filename}"
        
        try:
            # Lire le fichier audio
            with open(file_path, 'rb') as f:
                audio_data = f.read()
            
            # Upload vers Supabase (upsert = écrase si existe déjà)
            response = supabase.storage.from_(BUCKET_NAME).upload(
                path=storage_path,
                file=audio_data,
                file_options={"content-type": "audio/mpeg", "upsert": "true"}
            )
            
            print(f"✅ [{i}/{len(audio_files)}] {filename} - {file_size // 1024} KB uploadé")
            success_count += 1
            
        except Exception as e:
            error_str = str(e)
            # Si le fichier existe déjà, essayer de le mettre à jour
            if "already exists" in error_str or "Duplicate" in error_str:
                try:
                    # Supprimer puis re-uploader
                    supabase.storage.from_(BUCKET_NAME).remove([storage_path])
                    
                    with open(file_path, 'rb') as f:
                        audio_data = f.read()
                    
                    response = supabase.storage.from_(BUCKET_NAME).upload(
                        path=storage_path,
                        file=audio_data,
                        file_options={"content-type": "audio/mpeg"}
                    )
                    
                    print(f"✅ [{i}/{len(audio_files)}] {filename} - {file_size // 1024} KB mis à jour")
                    success_count += 1
                    
                except Exception as e2:
                    print(f"❌ [{i}/{len(audio_files)}] {filename} - Erreur : {e2}")
                    error_count += 1
            else:
                print(f"❌ [{i}/{len(audio_files)}] {filename} - Erreur : {e}")
                error_count += 1
    
    print("\n" + "=" * 80)
    print("✅ UPLOAD TERMINÉ !")
    print("=" * 80)
    print(f"📊 Résultat :")
    print(f"   ✅ Succès : {success_count}/{len(audio_files)}")
    print(f"   ❌ Erreurs : {error_count}/{len(audio_files)}")
    print(f"   ⏭️  Ignorés (vides) : {skipped_count}/{len(audio_files)}")
    print(f"\n🎵 Les audios anglais sont maintenant disponibles dans l'application !")
    print("=" * 80)

if __name__ == "__main__":
    upload_audio_files()

