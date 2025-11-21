#!/usr/bin/env python3
import os
import subprocess
from pathlib import Path
from supabase import create_client

SUPABASE_URL = "https://wbnhtuktxccnxqqonryg.supabase.co"
SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indibmh0dWt0eGNjbnhxcW9ucnlnIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2MjgyMDQ0MiwiZXhwIjoyMDc4Mzk2NDQyfQ.F8QhnMSmdZL4DM8E7pZq7fR6WNkHk5MxVtAMkS8qLL0"

supabase = create_client(SUPABASE_URL, SUPABASE_KEY)

print("🎙️ UPLOAD DES INSTRUCTIONS ANGLAISES (VOIX JENNY)")
print("=" * 60)

# Dossier source avec les fichiers audio WAV
source_dir = Path("/Users/gregorymittelette/Documents/coqui/instructions_jenny_REVISED")

# Lister tous les fichiers WAV
wav_files = list(source_dir.glob("*.wav"))

print(f"\n📂 Dossier source: {source_dir}")
print(f"📊 {len(wav_files)} fichiers WAV trouvés\n")

if not wav_files:
    print("❌ Aucun fichier WAV trouvé dans le dossier source")
    exit(1)

# Dossier temporaire pour les conversions MP3
temp_dir = Path("temp_instructions_mp3")
temp_dir.mkdir(exist_ok=True)

uploaded = 0
errors = 0

for wav_file in sorted(wav_files):
    # Extraire le nom de base et créer le nom MP3
    base_name = wav_file.stem  # Ex: m1_defi1_instruction_en
    mp3_name = f"{base_name}.mp3"
    mp3_path = temp_dir / mp3_name
    
    print(f"📝 {base_name}")
    
    # Convertir WAV → MP3 avec FFmpeg
    try:
        subprocess.run([
            'ffmpeg', '-i', str(wav_file),
            '-ar', '44100', '-ac', '2', '-b:a', '192k',
            str(mp3_path), '-y'
        ], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)
        print(f"   ✓ Converti en MP3")
    except subprocess.CalledProcessError as e:
        print(f"   ❌ Erreur conversion: {e}")
        errors += 1
        continue
    
    # Upload vers Supabase dans modules/en/
    try:
        with open(mp3_path, 'rb') as f:
            file_data = f.read()
        
        storage_path = f"modules/en/{mp3_name}"
        
        # Utiliser update() pour remplacer les fichiers existants
        try:
            supabase.storage.from_("Apex-audio").update(
                storage_path,
                file_data,
                file_options={"content-type": "audio/mpeg"}
            )
            print(f"   ✓ Mis à jour → {storage_path}")
        except Exception as update_err:
            # Si le fichier n'existe pas, utiliser upload
            if "not found" in str(update_err).lower() or "does not exist" in str(update_err).lower():
                supabase.storage.from_("Apex-audio").upload(
                    storage_path,
                    file_data,
                    file_options={"content-type": "audio/mpeg", "upsert": "true"}
                )
                print(f"   ✓ Uploadé → {storage_path}")
            else:
                raise update_err
        
        uploaded += 1
        
    except Exception as e:
        print(f"   ❌ Erreur upload: {e}")
        errors += 1
    
    print()

# Nettoyer les fichiers temporaires
print("🧹 Nettoyage des fichiers temporaires...")
for mp3_file in temp_dir.glob("*.mp3"):
    mp3_file.unlink()
temp_dir.rmdir()

print("=" * 60)
print(f"\n✅ TERMINÉ!")
print(f"   📤 Uploadés: {uploaded}")
print(f"   ❌ Erreurs: {errors}")
print(f"\n📂 Dossier Supabase: modules/en/")
print(f"\n💡 Les instructions anglaises sont maintenant prêtes dans l'app!")



