#!/usr/bin/env python3
# -*- coding: utf-8 -*-
from supabase import create_client

SUPABASE_URL = "https://wbnhtuktxccnxqqonryg.supabase.co"
SUPABASE_SERVICE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indibmh0dWt0eGNjbnhxcW9ucnlnIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2MjgyMDQ0MiwiZXhwIjoyMDc4Mzk2NDQyfQ.F8QhnMSmdZL4DM8E7pZq7fR6WNkHk5MxVtAMkS8qLL0"

supabase = create_client(SUPABASE_URL, SUPABASE_SERVICE_KEY)

print("🔄 MISE À JOUR DU DÉFI ORG-01 (FR + EN)")
print("=" * 60)

# Mise à jour ORG-01-FR
print("\n📝 Mise à jour ORG-01-FR...")
try:
    response_fr = supabase.table('daily_challenge_templates').update({
        'lecon_strategique': "Planifier sa journée, c'est ce que font les gens À SUCCÈS. Quand tu écris ce que tu veux faire, tu fais trois fois plus de choses. Planifier = pouvoir !"
    }).eq('id', 'ORG-01-FR').execute()
    
    print("✅ ORG-01-FR mis à jour avec succès")
except Exception as e:
    print(f"❌ Erreur ORG-01-FR : {e}")

# Mise à jour ORG-01-EN
print("\n📝 Mise à jour ORG-01-EN...")
try:
    response_en = supabase.table('daily_challenge_templates').update({
        'lecon_strategique': "Planning your day is what SUCCESSFUL people do. When you write what you want to do, you accomplish three times more things. Planning = power!"
    }).eq('id', 'ORG-01-EN').execute()
    
    print("✅ ORG-01-EN mis à jour avec succès")
except Exception as e:
    print(f"❌ Erreur ORG-01-EN : {e}")

print("\n🗑️  SUPPRESSION DES FICHIERS AUDIO")
print("-" * 60)

# Supprimer les fichiers audio
files_to_delete = [
    "daily_challenge_org_01_fr.mp3",
    "daily_challenge_org_01_en.mp3",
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
print("   - Objectif FR : '3X plus de choses' → 'trois fois plus de choses'")
print("   - Objectif EN : '3X more things' → 'three times more things'")
print("   - Fichiers audio supprimés (FR + EN)")
print("\n📝 Vous devrez régénérer les audios avec ElevenLabs.")

