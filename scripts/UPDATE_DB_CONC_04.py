#!/usr/bin/env python3
# -*- coding: utf-8 -*-
from supabase import create_client

SUPABASE_URL = "https://wbnhtuktxccnxqqonryg.supabase.co"
SUPABASE_SERVICE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indibmh0dWt0eGNjbnhxcW9ucnlnIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2MjgyMDQ0MiwiZXhwIjoyMDc4Mzk2NDQyfQ.F8QhnMSmdZL4DM8E7pZq7fR6WNkHk5MxVtAMkS8qLL0"

supabase = create_client(SUPABASE_URL, SUPABASE_SERVICE_KEY)

print("🔄 MISE À JOUR DU DÉFI CONC-04 (FR + EN)")
print("=" * 60)

# Mise à jour CONC-04-FR
print("\n📝 Mise à jour CONC-04-FR...")
try:
    response_fr = supabase.table('daily_challenge_templates').update({
        'instruction': '''Aujourd'hui, assieds-toi tranquillement pendant 5 minutes et concentre-toi sur ta RESPIRATION. Rien d'autre.
Technique :
• Assieds-toi confortablement
• Ferme les yeux
• Respire calmement
• Si ton esprit pense à autre chose, reviens à la respiration'''
    }).eq('id', 'CONC-04-FR').execute()
    
    print("✅ CONC-04-FR mis à jour avec succès")
except Exception as e:
    print(f"❌ Erreur CONC-04-FR : {e}")

# Mise à jour CONC-04-EN
print("\n📝 Mise à jour CONC-04-EN...")
try:
    response_en = supabase.table('daily_challenge_templates').update({
        'instruction': '''Today, sit quietly for 5 minutes and focus on your BREATHING. Nothing else.
Technique:
• Sit comfortably
• Close your eyes
• Breathe calmly
• If your mind thinks about something else, return to your breathing'''
    }).eq('id', 'CONC-04-EN').execute()
    
    print("✅ CONC-04-EN mis à jour avec succès")
except Exception as e:
    print(f"❌ Erreur CONC-04-EN : {e}")

print("\n🗑️  SUPPRESSION DES FICHIERS AUDIO")
print("-" * 60)

# Supprimer les fichiers audio
files_to_delete = [
    "daily_challenge_conc_04_fr.mp3",
    "daily_challenge_conc_04_en.mp3",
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
print("   - Instruction FR : 'divague' → 'pense à autre chose'")
print("   - Instruction EN : 'wanders' → 'thinks about something else'")
print("   - Fichiers audio supprimés (FR + EN)")
print("\n📝 Vous devrez régénérer les audios avec ElevenLabs.")

