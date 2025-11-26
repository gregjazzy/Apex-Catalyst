#!/usr/bin/env python3
# -*- coding: utf-8 -*-
from supabase import create_client
import os

SUPABASE_URL = "https://wbnhtuktxccnxqqonryg.supabase.co"
SUPABASE_SERVICE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indibmh0dWt0eGNjbnhxcW9ucnlnIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2MjgyMDQ0MiwiZXhwIjoyMDc4Mzk2NDQyfQ.F8QhnMSmdZL4DM8E7pZq7fR6WNkHk5MxVtAMkS8qLL0"

supabase = create_client(SUPABASE_URL, SUPABASE_SERVICE_KEY)

# Liste des IDs modifiés
modified_ids = [
    'CONC-01-FR', 'CONC-01-EN',
    'CONC-02-FR', 'CONC-02-EN',
    'CONC-04-FR', 'CONC-04-EN',
    'CONF-03-FR', 'CONF-03-EN',
    'CONF-10-FR', 'CONF-10-EN',
    'AI-01-FR', 'AI-01-EN',
    'AI-13-FR', 'AI-13-EN',
    'DIV-08-FR', 'DIV-08-EN',
    'ORG-01-FR', 'ORG-01-EN',
    'DIV-02-FR', 'DIV-02-EN',
    'DIV-12-FR', 'DIV-12-EN',
    'DIV-15-FR', 'DIV-15-EN',
]

print("🔍 EXTRACTION DES DÉFIS MODIFIÉS DEPUIS SUPABASE")
print("=" * 80)

# Extraire les défis
response = supabase.table('daily_challenge_templates').select('*').in_('id', modified_ids).execute()

if not response.data:
    print("❌ Aucun défi trouvé")
    exit(1)

# Trier par ID
challenges = sorted(response.data, key=lambda x: x['id'])

# Créer le fichier Markdown
output_path = '/Users/gregorymittelette/Documents/Apex-Desktop/DEFIS_MODIFIES_VERIFICATION.md'

with open(output_path, 'w', encoding='utf-8') as f:
    f.write("# 📋 VÉRIFICATION DES DÉFIS MODIFIÉS\n\n")
    f.write(f"**Date d'extraction :** {os.popen('date').read().strip()}\n\n")
    f.write(f"**Nombre de défis extraits :** {len(challenges)}\n\n")
    f.write("---\n\n")
    
    current_base_id = None
    
    for challenge in challenges:
        challenge_id = challenge['id']
        base_id = challenge_id.rsplit('-', 1)[0]  # Ex: CONC-01-FR → CONC-01
        lang = challenge_id.rsplit('-', 1)[1]  # FR ou EN
        
        # Nouvelle paire FR/EN
        if base_id != current_base_id:
            if current_base_id is not None:
                f.write("\n---\n\n")
            current_base_id = base_id
            f.write(f"## {base_id}\n\n")
        
        # Version FR
        if lang == 'FR':
            f.write(f"### 🇫🇷 VERSION FRANÇAISE ({challenge_id})\n\n")
            f.write(f"**Titre :** {challenge.get('titre', 'N/A')}\n\n")
            f.write(f"**Instruction :**\n```\n{challenge.get('instruction', 'N/A')}\n```\n\n")
            f.write(f"**Objectif (leçon stratégique) :**\n```\n{challenge.get('lecon_strategique', 'N/A')}\n```\n\n")
            f.write(f"**Conseils (continuité) :**\n```\n{challenge.get('conseil_continuite', 'N/A')}\n```\n\n")
        
        # Version EN
        else:
            f.write(f"### 🇬🇧 VERSION ANGLAISE ({challenge_id})\n\n")
            f.write(f"**Title :** {challenge.get('title', 'N/A')}\n\n")
            f.write(f"**Instruction :**\n```\n{challenge.get('instruction', 'N/A')}\n```\n\n")
            f.write(f"**Goal (strategic lesson) :**\n```\n{challenge.get('lecon_strategique', 'N/A')}\n```\n\n")
            f.write(f"**Tips (continuity advice) :**\n```\n{challenge.get('conseil_continuite', 'N/A')}\n```\n\n")

print(f"\n✅ Extraction terminée !")
print(f"📄 Fichier créé : {output_path}")
print(f"\n📊 Total : {len(challenges)} défis extraits ({len(challenges)//2} paires FR/EN)")

