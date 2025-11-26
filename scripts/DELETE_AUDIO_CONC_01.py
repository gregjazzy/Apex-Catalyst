import os
from supabase import create_client

SUPABASE_URL = "https://wbnhtuktxccnxqqonryg.supabase.co"
SUPABASE_SERVICE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indibmh0dWt0eGNjbnhxcW9ucnlnIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2MjgyMDQ0MiwiZXhwIjoyMDc4Mzk2NDQyfQ.F8QhnMSmdZL4DM8E7pZq7fR6WNkHk5MxVtAMkS8qLL0"

supabase = create_client(SUPABASE_URL, SUPABASE_SERVICE_KEY)

print("🗑️  SUPPRESSION DES FICHIERS AUDIO POUR CONC-01")
print("=" * 60)

# Fichiers à supprimer
files_to_delete = [
    "daily_challenge_conc_01_fr.mp3",  # Français
    "daily_challenge_conc_01_en.mp3",  # Anglais
]

for filename in files_to_delete:
    try:
        # Supprimer du bucket 'audio'
        response = supabase.storage.from_("audio").remove([filename])
        print(f"✅ Supprimé : {filename}")
    except Exception as e:
        print(f"⚠️  Erreur pour {filename} : {e}")

print("\n✅ Suppression terminée !")
print("📝 Les nouveaux fichiers audio devront être régénérés.")

