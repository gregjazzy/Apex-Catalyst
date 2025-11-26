#!/usr/bin/env python3
# -*- coding: utf-8 -*-
from supabase import create_client

SUPABASE_URL = "https://wbnhtuktxccnxqqonryg.supabase.co"
SUPABASE_SERVICE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indibmh0dWt0eGNjbnhxcW9ucnlnIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2MjgyMDQ0MiwiZXhwIjoyMDc4Mzk2NDQyfQ.F8QhnMSmdZL4DM8E7pZq7fR6WNkHk5MxVtAMkS8qLL0"

supabase = create_client(SUPABASE_URL, SUPABASE_SERVICE_KEY)

print("🔄 MISE À JOUR DU DÉFI DIV-02 (FR + EN)")
print("=" * 60)

# Mise à jour DIV-02-FR
print("\n📝 Mise à jour DIV-02-FR...")
try:
    response_fr = supabase.table('daily_challenge_templates').update({
        'lecon_strategique': "La lecture développe ton CERVEAU comme rien d'autre. 15 minutes par jour = 100 livres par an ! C'est une super habitude qui développe ton imagination et ta concentration!"
    }).eq('id', 'DIV-02-FR').execute()
    
    print("✅ DIV-02-FR mis à jour avec succès")
except Exception as e:
    print(f"❌ Erreur DIV-02-FR : {e}")

# Mise à jour DIV-02-EN
print("\n📝 Mise à jour DIV-02-EN...")
try:
    response_en = supabase.table('daily_challenge_templates').update({
        'lecon_strategique': "Reading develops your BRAIN like nothing else. 15 minutes per day = 100 books per year! It's a super habit that develops your imagination and concentration!"
    }).eq('id', 'DIV-02-EN').execute()
    
    print("✅ DIV-02-EN mis à jour avec succès")
except Exception as e:
    print(f"❌ Erreur DIV-02-EN : {e}")

print("\n🗑️  SUPPRESSION DES FICHIERS AUDIO")
print("-" * 60)

# Supprimer les fichiers audio
files_to_delete = [
    "daily_challenge_div_02_fr.mp3",
    "daily_challenge_div_02_en.mp3",
]

for filename in files_to_delete:
    try:
        response = supabase.storage.from_("audio").remove([filename])
        print(f"✅ Supprimé : {filename}")
    except Exception as e:
        print(f"⚠️  Erreur pour {filename} : {e}")

print("\n" + "=" * 60)
print("✅ MISE À JOUR TERMINÉE !")
print("\n📋 Résumé des changements :")
print("   - Objectif FR : Ajout de 'imagination et concentration'")
print("   - Objectif EN : Added 'imagination and concentration'")
print("   - Fichiers audio supprimés (FR + EN)")
print("\n📝 Vous devrez régénérer les audios avec ElevenLabs.")

