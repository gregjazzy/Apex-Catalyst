#!/usr/bin/env python3
# -*- coding: utf-8 -*-
from supabase import create_client

SUPABASE_URL = "https://wbnhtuktxccnxqqonryg.supabase.co"
SUPABASE_SERVICE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indibmh0dWt0eGNjbnhxcW9ucnlnIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2MjgyMDQ0MiwiZXhwIjoyMDc4Mzk2NDQyfQ.F8QhnMSmdZL4DM8E7pZq7fR6WNkHk5MxVtAMkS8qLL0"

supabase = create_client(SUPABASE_URL, SUPABASE_SERVICE_KEY)

print("🔄 MISE À JOUR DU DÉFI CONF-10 (FR + EN)")
print("=" * 60)

# Mise à jour CONF-10-FR
print("\n📝 Mise à jour CONF-10-FR...")
try:
    response_fr = supabase.table('daily_challenge_templates').update({
        'lecon_strategique': "Les leaders sont ceux qui PRENNENT DES INITIATIVES. Quand tu diriges, tu montres que tu es capable et les gens te font confiance. Être leader (celui qui conduit les autres) s'apprend en pratiquant !",
        'conseil_continuite': "Si tu prends des initiatives pour diriger pendant 1 semaine, tu deviendras un leader naturel et les gens voudront t'avoir dans leur équipe. Les leaders ne naissent pas comme ça"
    }).eq('id', 'CONF-10-FR').execute()
    
    print("✅ CONF-10-FR mis à jour avec succès")
except Exception as e:
    print(f"❌ Erreur CONF-10-FR : {e}")

# Mise à jour CONF-10-EN
print("\n📝 Mise à jour CONF-10-EN...")
try:
    response_en = supabase.table('daily_challenge_templates').update({
        'lecon_strategique': "Leaders are those who TAKE INITIATIVES. When you lead, you show that you are capable and people trust you. Being a leader (the one who guides others) is learned by practicing!",
        'conseil_continuite': "If you take initiatives to lead for 1 week, you will become a natural leader and people will want you on their team. Leaders are not born that way"
    }).eq('id', 'CONF-10-EN').execute()
    
    print("✅ CONF-10-EN mis à jour avec succès")
except Exception as e:
    print(f"❌ Erreur CONF-10-EN : {e}")

print("\n🗑️  SUPPRESSION DES FICHIERS AUDIO")
print("-" * 60)

# Supprimer les fichiers audio
files_to_delete = [
    "daily_challenge_conf_10_fr.mp3",
    "daily_challenge_conf_10_en.mp3",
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
print("   - Objectif FR : Nouveau texte (explication 'leader')")
print("   - Objectif EN : New text (explanation 'leader')")
print("   - Conseils FR : 'ne naissent pas comme ça'")
print("   - Conseils EN : 'are not born that way'")
print("   - Fichiers audio supprimés (FR + EN)")
print("\n📝 Vous devrez régénérer les audios avec ElevenLabs.")

