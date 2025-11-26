#!/usr/bin/env python3
# -*- coding: utf-8 -*-
from supabase import create_client

SUPABASE_URL = "https://wbnhtuktxccnxqqonryg.supabase.co"
SUPABASE_SERVICE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indibmh0dWt0eGNjbnhxcW9ucnlnIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2MjgyMDQ0MiwiZXhwIjoyMDc4Mzk2NDQyfQ.F8QhnMSmdZL4DM8E7pZq7fR6WNkHk5MxVtAMkS8qLL0"

supabase = create_client(SUPABASE_URL, SUPABASE_SERVICE_KEY)

print("🔄 MISE À JOUR DU DÉFI DIV-12 (FR + EN)")
print("=" * 60)

# Mise à jour DIV-12-FR
print("\n📝 Mise à jour DIV-12-FR...")
try:
    response_fr = supabase.table('daily_challenge_templates').update({
        'lecon_strategique': "Les objectifs te donnent une DIRECTION. Quand tu les écris, tu as 10 fois plus de chances de les atteindre. Objectifs = succès !"
    }).eq('id', 'DIV-12-FR').execute()
    
    print("✅ DIV-12-FR mis à jour avec succès")
except Exception as e:
    print(f"❌ Erreur DIV-12-FR : {e}")

# Mise à jour DIV-12-EN
print("\n📝 Mise à jour DIV-12-EN...")
try:
    response_en = supabase.table('daily_challenge_templates').update({
        'lecon_strategique': "Goals give you a DIRECTION. When you write them down, you are 10 times more likely to achieve them. Goals = success!"
    }).eq('id', 'DIV-12-EN').execute()
    
    print("✅ DIV-12-EN mis à jour avec succès")
except Exception as e:
    print(f"❌ Erreur DIV-12-EN : {e}")

print("\n🗑️  SUPPRESSION DES FICHIERS AUDIO")
print("-" * 60)

# Supprimer les fichiers audio
files_to_delete = [
    "daily_challenge_div_12_fr.mp3",
    "daily_challenge_div_12_en.mp3",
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
print("   - Objectif FR : '42% plus de chances' → '10 fois plus de chances'")
print("   - Objectif EN : '42% more likely' → '10 times more likely'")
print("   - Fichiers audio supprimés (FR + EN)")
print("\n📝 Vous devrez régénérer les audios avec ElevenLabs.")

