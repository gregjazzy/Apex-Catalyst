#!/usr/bin/env python3
# -*- coding: utf-8 -*-
from supabase import create_client

SUPABASE_URL = "https://wbnhtuktxccnxqqonryg.supabase.co"
SUPABASE_SERVICE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indibmh0dWt0eGNjbnhxcW9ucnlnIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2MjgyMDQ0MiwiZXhwIjoyMDc4Mzk2NDQyfQ.F8QhnMSmdZL4DM8E7pZq7fR6WNkHk5MxVtAMkS8qLL0"

supabase = create_client(SUPABASE_URL, SUPABASE_SERVICE_KEY)

print("🔄 MISE À JOUR DU DÉFI CONC-01 (FR + EN)")
print("=" * 60)

# Mise à jour CONC-01-FR
print("\n📝 Mise à jour CONC-01-FR...")
try:
    response_fr = supabase.table('daily_challenge_templates').update({
        'titre': 'PAS DE TÉLÉPHONE PENDANT 2H',
        'instruction': '''Aujourd'hui, éteins ton téléphone (ou mets-le dans une autre pièce) pendant 2 HEURES COMPLÈTES. Fais autre chose !
Idées :
• Joue
• Lis
• Dessine
• Parle avec ta famille''',
        'lecon_strategique': "Les gens qui fabriquent les téléphones veulent que tu passes du temps dessus pour devenir dépendant du téléphone. Quand tu t'éteins, ton cerveau respire et tu te reconnectes à la vraie vie. Liberté = pouvoir !",
        'conseil_continuite': "Si tu te déconnectes 2 heures par jour pendant 1 semaine, tu réaliseras combien de temps tu gagnes et comme tu te sens mieux. Se déconnecter = vivre !"
    }).eq('id', 'CONC-01-FR').execute()
    
    print("✅ CONC-01-FR mis à jour avec succès")
except Exception as e:
    print(f"❌ Erreur CONC-01-FR : {e}")

# Mise à jour CONC-01-EN
print("\n📝 Mise à jour CONC-01-EN...")
try:
    response_en = supabase.table('daily_challenge_templates').update({
        'titre': 'NO PHONE FOR 2 HOURS',
        'instruction': '''Today, turn off your phone (or put it in another room) for 2 FULL HOURS. Do something else!
Ideas:
• Play
• Read
• Draw
• Talk with family''',
        'lecon_strategique': "The people who make phones want you to spend time on them to become dependent on the phone. When you turn it off, your brain breathes and you reconnect with real life. Freedom = power!",
        'conseil_continuite': "If you disconnect 2 hours a day for 1 week, you'll realize how much time you gain and how much better you feel. Disconnecting = living!"
    }).eq('id', 'CONC-01-EN').execute()
    
    print("✅ CONC-01-EN mis à jour avec succès")
except Exception as e:
    print(f"❌ Erreur CONC-01-EN : {e}")

print("\n" + "=" * 60)
print("✅ MISE À JOUR TERMINÉE !")
print("\n📋 Résumé des changements :")
print("   - Titre : 1H → 2H (FR) / 1 HOUR → 2 HOURS (EN)")
print("   - Instructions : 1 heure → 2 heures")
print("   - Objectif : Nouveau texte sur la dépendance au téléphone")
print("   - Conseils : 1 heure → 2 heures")
print("\n🎙️  Les fichiers audio ont déjà été supprimés.")
print("📝 Vous devrez régénérer les audios avec ElevenLabs.")

