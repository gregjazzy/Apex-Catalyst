#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Extraire les Daily Challenges DIRECTEMENT depuis Supabase
Pour être sûr que ce sont ceux utilisés dans l'application
"""

import json
from pathlib import Path

# Configuration Supabase
SUPABASE_URL = "https://wbnhtuktxccnxqqonryg.supabase.co"
SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indibmh0dWt0eGNjbnhxcW9ucnlnIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2MjgyMDQ0MiwiZXhwIjoyMDc4Mzk2NDQyfQ.F8QhnMSmdZL4DM8E7pZq7fR6WNkHk5MxVtAMkS8qLL0"

try:
    from supabase import create_client
except ImportError:
    print("📦 Installation de supabase...")
    import os
    os.system("pip install supabase")
    from supabase import create_client

print("🔍 Récupération des défis depuis la base de données Supabase...")
print("=" * 60)

# Connexion à Supabase
supabase = create_client(SUPABASE_URL, SUPABASE_KEY)

# Récupérer tous les templates français
response = supabase.table('daily_challenge_templates').select('*').eq('language', 'fr').order('id').execute()

if not response.data:
    print("❌ Aucun défi trouvé !")
    exit(1)

challenges = response.data
print(f"✅ {len(challenges)} défis trouvés en français\n")

# Créer le document Markdown lisible
output_file = Path(__file__).parent / 'DEFIS_QUOTIDIENS_DEPUIS_SUPABASE.md'

with open(output_file, 'w', encoding='utf-8') as f:
    f.write("# 📅 DÉFIS QUOTIDIENS - EXTRAITS DEPUIS SUPABASE\n\n")
    f.write(f"**Source :** Base de données en production\n")
    f.write(f"**Total :** {len(challenges)} défis\n")
    f.write(f"**Date extraction :** {Path(__file__).stat().st_mtime}\n\n")
    f.write("---\n\n")
    
    # Grouper par thème
    themes = {}
    for c in challenges:
        theme = c.get('theme', 'autre')
        if theme not in themes:
            themes[theme] = []
        themes[theme].append(c)
    
    # Afficher par thème
    for theme, items in sorted(themes.items()):
        f.write(f"## 🎯 THÈME : {theme.upper()}\n\n")
        f.write(f"**{len(items)} défis**\n\n")
        
        for idx, c in enumerate(items, 1):
            f.write(f"### {idx}. {c['titre']} `{c['id']}`\n\n")
            
            f.write(f"**📝 Instructions :**\n")
            f.write(f"{c['instruction']}\n\n")
            
            if c.get('lecon_strategique'):
                f.write(f"**🎓 Objectif (Leçon Stratégique) :**\n")
                f.write(f"{c['lecon_strategique']}\n\n")
            
            if c.get('conseil_continuite'):
                f.write(f"**💡 Conseils (Continuité) :**\n")
                f.write(f"{c['conseil_continuite']}\n\n")
            
            if c.get('impact_long_terme'):
                f.write(f"**🌟 Impact à long terme :**\n")
                impacts = c['impact_long_terme']
                if isinstance(impacts, list):
                    for impact in impacts:
                        f.write(f"- {impact}\n")
                else:
                    f.write(f"{impacts}\n")
                f.write("\n")
            
            # Afficher le texte complet qui sera dit en audio
            text_for_audio = (
                f"{c['titre']}. "
                f"[INSTRUCTIONS] {c['instruction']}. "
                f"[OBJECTIF] {c.get('lecon_strategique', '')}. "
                f"[CONSEILS] {c.get('conseil_continuite', '')}. "
            )
            if c.get('impact_long_terme'):
                impacts = c['impact_long_terme']
                if isinstance(impacts, list):
                    impact_text = '. '.join(impacts)
                else:
                    impact_text = impacts
                text_for_audio += f"[IMPACT] {impact_text}"
            
            f.write(f"**🎙️ Texte pour audio :**\n")
            f.write(f"```\n{text_for_audio}\n```\n\n")
            
            f.write("---\n\n")

print(f"✅ Document créé : {output_file}")
print(f"\n📖 Ce document contient les défis RÉELLEMENT utilisés dans l'application")
print(f"📊 {len(challenges)} défis extraits depuis Supabase")

# Aussi sauvegarder en JSON pour la génération audio
json_file = Path(__file__).parent / 'output' / 'defis_depuis_supabase.json'
json_file.parent.mkdir(exist_ok=True)

audio_data = []
for c in challenges:
    text_for_audio = (
        f"{c['titre']}. "
        f"[INSTRUCTIONS] {c['instruction']}. "
        f"[OBJECTIF] {c.get('lecon_strategique', '')}. "
        f"[CONSEILS] {c.get('conseil_continuite', '')}. "
    )
    if c.get('impact_long_terme'):
        impacts = c['impact_long_terme']
        if isinstance(impacts, list):
            impact_text = '. '.join(impacts)
        else:
            impact_text = impacts
        text_for_audio += f"[IMPACT] {impact_text}"
    
    # Nettoyer le texte
    text_for_audio = text_for_audio.replace('!...', '.').replace('...!', '.').replace('!', '.').replace('...', '.')
    
    audio_data.append({
        'template_id': c['id'],
        'title': c['titre'],
        'filename': f"daily_challenge_{c['id'].replace('-', '_').lower()}.mp3",
        'text_for_tts': text_for_audio
    })

with open(json_file, 'w', encoding='utf-8') as f:
    json.dump(audio_data, f, ensure_ascii=False, indent=2)

print(f"✅ JSON pour audio créé : {json_file}")

