#!/usr/bin/env python3
# -*- coding: utf-8 -*-
from supabase import create_client

SUPABASE_URL = "https://wbnhtuktxccnxqqonryg.supabase.co"
SUPABASE_SERVICE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indibmh0dWt0eGNjbnhxcW9ucnlnIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2MjgyMDQ0MiwiZXhwIjoyMDc4Mzk2NDQyfQ.F8QhnMSmdZL4DM8E7pZq7fR6WNkHk5MxVtAMkS8qLL0"

supabase = create_client(SUPABASE_URL, SUPABASE_SERVICE_KEY)

print("🔄 MISE À JOUR DU DÉFI DIV-08 (FR + EN)")
print("=" * 60)

# Mise à jour DIV-08-FR
print("\n📝 Mise à jour DIV-08-FR...")
try:
    response_fr = supabase.table('daily_challenge_templates').update({
        'instruction': '''Aujourd'hui, ne mange AUCUNE sucrerie/bonbon (chocolat, bonbons, biscuits, soda...).
Alternatives :
• Fruits
• Noix
• Eau
• repas sains'''
    }).eq('id', 'DIV-08-FR').execute()
    
    print("✅ DIV-08-FR mis à jour avec succès")
except Exception as e:
    print(f"❌ Erreur DIV-08-FR : {e}")

# Mise à jour DIV-08-EN
print("\n📝 Mise à jour DIV-08-EN...")
try:
    response_en = supabase.table('daily_challenge_templates').update({
        'instruction': '''Today, eat NO sweets/candy (chocolate, candy, cookies, soda...).
Alternatives:
• Fruits
• Nuts
• Water
• healthy meals'''
    }).eq('id', 'DIV-08-EN').execute()
    
    print("✅ DIV-08-EN mis à jour avec succès")
except Exception as e:
    print(f"❌ Erreur DIV-08-EN : {e}")

print("\n🗑️  SUPPRESSION DES FICHIERS AUDIO")
print("-" * 60)

# Supprimer les fichiers audio
files_to_delete = [
    "daily_challenge_div_08_fr.mp3",
    "daily_challenge_div_08_en.mp3",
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
print("   - Instruction FR : Ajout de 'repas sains'")
print("   - Instruction EN : Added 'healthy meals'")
print("   - Fichiers audio supprimés (FR + EN)")
print("\n📝 Vous devrez régénérer les audios avec ElevenLabs.")

