#!/usr/bin/env python3
# -*- coding: utf-8 -*-
from supabase import create_client

SUPABASE_URL = "https://wbnhtuktxccnxqqonryg.supabase.co"
SUPABASE_SERVICE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indibmh0dWt0eGNjbnhxcW9ucnlnIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2MjgyMDQ0MiwiZXhwIjoyMDc4Mzk2NDQyfQ.F8QhnMSmdZL4DM8E7pZq7fR6WNkHk5MxVtAMkS8qLL0"

supabase = create_client(SUPABASE_URL, SUPABASE_SERVICE_KEY)

print("🔄 MISE À JOUR DU DÉFI AI-01 (FR + EN)")
print("=" * 60)

# Mise à jour AI-01-FR
print("\n📝 Mise à jour AI-01-FR...")
try:
    response_fr = supabase.table('daily_challenge_templates').update({
        'instruction': '''Aujourd'hui, utilise l'IA (ChatGPT, Gemini, Siri...) pour poser une question sur quelque chose que tu apprends.
Exemples :
• "Explique la photosynthèse simplement"
• "Aide-moi à comprendre cet exercice"
• "Donne-moi des idées pour..."'''
    }).eq('id', 'AI-01-FR').execute()
    
    print("✅ AI-01-FR mis à jour avec succès")
except Exception as e:
    print(f"❌ Erreur AI-01-FR : {e}")

# Mise à jour AI-01-EN
print("\n📝 Mise à jour AI-01-EN...")
try:
    response_en = supabase.table('daily_challenge_templates').update({
        'instruction': '''Today, use AI (ChatGPT, Gemini, Siri...) to ask a question about something you're learning.
Examples:
• "Explain photosynthesis simply"
• "Help me understand this exercise"
• "Give me ideas for..."'''
    }).eq('id', 'AI-01-EN').execute()
    
    print("✅ AI-01-EN mis à jour avec succès")
except Exception as e:
    print(f"❌ Erreur AI-01-EN : {e}")

print("\n🗑️  SUPPRESSION DES FICHIERS AUDIO")
print("-" * 60)

# Supprimer les fichiers audio
files_to_delete = [
    "daily_challenge_ai_01_fr.mp3",
    "daily_challenge_ai_01_en.mp3",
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
print("   - Instruction FR : 'problème de maths' → 'comprendre cet exercice'")
print("   - Instruction EN : 'math problem' → 'understand this exercise'")
print("   - Fichiers audio supprimés (FR + EN)")
print("\n📝 Vous devrez régénérer les audios avec ElevenLabs.")

