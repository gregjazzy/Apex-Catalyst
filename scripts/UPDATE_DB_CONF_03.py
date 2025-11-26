#!/usr/bin/env python3
# -*- coding: utf-8 -*-
from supabase import create_client

SUPABASE_URL = "https://wbnhtuktxccnxqqonryg.supabase.co"
SUPABASE_SERVICE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indibmh0dWt0eGNjbnhxcW9ucnlnIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2MjgyMDQ0MiwiZXhwIjoyMDc4Mzk2NDQyfQ.F8QhnMSmdZL4DM8E7pZq7fR6WNkHk5MxVtAMkS8qLL0"

supabase = create_client(SUPABASE_URL, SUPABASE_SERVICE_KEY)

print("🔄 MISE À JOUR DU DÉFI CONF-03 (FR + EN)")
print("=" * 60)

# Mise à jour CONF-03-FR
print("\n📝 Mise à jour CONF-03-FR...")
try:
    response_fr = supabase.table('daily_challenge_templates').update({
        'instruction': '''Aujourd'hui, quand quelqu'un te met au défi de faire quelque chose qui n'est pas risqué (un jeu, une course, un pari...), ACCEPTE même si tu as peur de perdre.
Exemple :
• "OK, j'accepte ton défi !"
• "On essaie, on verra !"'''
    }).eq('id', 'CONF-03-FR').execute()
    
    print("✅ CONF-03-FR mis à jour avec succès")
except Exception as e:
    print(f"❌ Erreur CONF-03-FR : {e}")

# Mise à jour CONF-03-EN
print("\n📝 Mise à jour CONF-03-EN...")
try:
    response_en = supabase.table('daily_challenge_templates').update({
        'instruction': '''Today, when someone challenges you to do something that is not risky (a game, a race, a bet...), ACCEPT even if you're afraid of losing.
Example:
• "OK, I accept your challenge!"
• "Let's try, we'll see!"'''
    }).eq('id', 'CONF-03-EN').execute()
    
    print("✅ CONF-03-EN mis à jour avec succès")
except Exception as e:
    print(f"❌ Erreur CONF-03-EN : {e}")

print("\n🗑️  SUPPRESSION DES FICHIERS AUDIO")
print("-" * 60)

# Supprimer les fichiers audio
files_to_delete = [
    "daily_challenge_conf_03_fr.mp3",
    "daily_challenge_conf_03_en.mp3",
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
print("   - Instruction FR : Ajout de 'qui n'est pas risqué'")
print("   - Instruction EN : Added 'that is not risky'")
print("   - Fichiers audio supprimés (FR + EN)")
print("\n📝 Vous devrez régénérer les audios avec ElevenLabs.")

