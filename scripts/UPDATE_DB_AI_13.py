#!/usr/bin/env python3
# -*- coding: utf-8 -*-
from supabase import create_client

SUPABASE_URL = "https://wbnhtuktxccnxqqonryg.supabase.co"
SUPABASE_SERVICE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indibmh0dWt0eGNjbnhxcW9ucnlnIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2MjgyMDQ0MiwiZXhwIjoyMDc4Mzk2NDQyfQ.F8QhnMSmdZL4DM8E7pZq7fR6WNkHk5MxVtAMkS8qLL0"

supabase = create_client(SUPABASE_URL, SUPABASE_SERVICE_KEY)

print("🔄 MISE À JOUR DU DÉFI AI-13 (FR + EN)")
print("=" * 60)

# Mise à jour AI-13-FR
print("\n📝 Mise à jour AI-13-FR...")
try:
    response_fr = supabase.table('daily_challenge_templates').update({
        'conseil_continuite': "Si tu te rappelles ce qui te rend humain chaque jour, tu utiliseras l'IA avec sagesse. Humanité supérieure à l'IA !"
    }).eq('id', 'AI-13-FR').execute()
    
    print("✅ AI-13-FR mis à jour avec succès")
except Exception as e:
    print(f"❌ Erreur AI-13-FR : {e}")

# Mise à jour AI-13-EN
print("\n📝 Mise à jour AI-13-EN...")
try:
    response_en = supabase.table('daily_challenge_templates').update({
        'conseil_continuite': "If you remember what makes you human every day, you will use AI wisely. Humanity superior to AI!"
    }).eq('id', 'AI-13-EN').execute()
    
    print("✅ AI-13-EN mis à jour avec succès")
except Exception as e:
    print(f"❌ Erreur AI-13-EN : {e}")

print("\n🗑️  SUPPRESSION DES FICHIERS AUDIO")
print("-" * 60)

# Supprimer les fichiers audio
files_to_delete = [
    "daily_challenge_ai_13_fr.mp3",
    "daily_challenge_ai_13_en.mp3",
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
print("   - Conseils FR : 'Humanité > IA' → 'Humanité supérieure à l'IA'")
print("   - Conseils EN : 'Humanity > AI' → 'Humanity superior to AI'")
print("   - Fichiers audio supprimés (FR + EN)")
print("\n📝 Vous devrez régénérer les audios avec ElevenLabs.")

