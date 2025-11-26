#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Créer un document lisible des 140 Daily Challenges FR
"""

import re
from pathlib import Path

sql_file = Path('/Users/gregorymittelette/Documents/Apex-Desktop/DAILY_CHALLENGES_140_FR_COMPLET_FINAL.sql')

if not sql_file.exists():
    # Essayer d'autres fichiers SQL
    sql_file = Path('/Users/gregorymittelette/Documents/Apex-Desktop/supabase/daily_challenges_templates_140.sql')

with open(sql_file, 'r', encoding='utf-8') as f:
    content = f.read()

# Regex pour capturer les données
pattern = re.compile(
    r"VALUES\s*\("
    r"'([^']*)',\s*"  # id
    r"'([^']*)',\s*"  # titre
    r"'((?:[^']|'')*)',\s*" # instruction
    r"'([^']*)',\s*"  # theme
    r"'([^']*)',\s*"  # target_challenges
    r"'([^']*)',\s*"  # target_goals
    r"(\d+|NULL),\s*" # xp
    r"'((?:[^']|'')*)',\s*" # lecon_strategique
    r"'((?:[^']|'')*)',\s*" # conseil_continuite
    r"'((?:[^']|'')*)',\s*" # impact_long_terme
    r"(NULL|'[^']*')?,?\s*" # variables (optionnel)
    r"(?:'([^']*)')?\s*" # language (optionnel)
    r"\)(?:;|\s*ON\s+CONFLICT)"
)

challenges = []

for match in pattern.finditer(content):
    try:
        template_id = match.group(1)
        title = match.group(2)
        instruction = match.group(3).replace("''", "'")
        theme = match.group(4)
        lecon_strategique = match.group(8).replace("''", "'")
        conseil_continuite = match.group(9).replace("''", "'")
        impact_long_terme_raw = match.group(10).replace("''", "'")
        
        # Parser impact_long_terme
        impact_items = []
        if impact_long_terme_raw:
            # Enlever les accolades et guillemets
            impact_clean = impact_long_terme_raw.strip('{}').replace('"', '')
            # Séparer par virgules
            impact_items = [item.strip() for item in impact_clean.split(',')]
        
        challenges.append({
            "id": template_id,
            "title": title,
            "instruction": instruction,
            "theme": theme,
            "lecon_strategique": lecon_strategique,
            "conseil_continuite": conseil_continuite,
            "impact_long_terme": impact_items
        })
    except Exception as e:
        print(f"⚠️  Erreur : {e}")
        continue

# Créer le document Markdown
output_file = Path(__file__).parent / 'LISTE_140_DEFIS_QUOTIDIENS_FR.md'

with open(output_file, 'w', encoding='utf-8') as f:
    f.write("# 📅 140 DÉFIS QUOTIDIENS - VERSION FRANÇAISE\n\n")
    f.write(f"**Total :** {len(challenges)} défis\n\n")
    f.write("---\n\n")
    
    # Grouper par thème
    themes = {}
    for c in challenges:
        theme = c['theme']
        if theme not in themes:
            themes[theme] = []
        themes[theme].append(c)
    
    # Afficher par thème
    for theme, items in sorted(themes.items()):
        f.write(f"## 🎯 THÈME : {theme.upper()}\n\n")
        f.write(f"**{len(items)} défis**\n\n")
        
        for idx, c in enumerate(items, 1):
            f.write(f"### {idx}. {c['title']} `{c['id']}`\n\n")
            f.write(f"**📝 Instructions :**\n")
            f.write(f"{c['instruction']}\n\n")
            
            f.write(f"**🎓 Objectif (Leçon Stratégique) :**\n")
            f.write(f"{c['lecon_strategique']}\n\n")
            
            f.write(f"**💡 Conseils (Continuité) :**\n")
            f.write(f"{c['conseil_continuite']}\n\n")
            
            if c['impact_long_terme']:
                f.write(f"**🌟 Impact à long terme :**\n")
                for impact in c['impact_long_terme']:
                    f.write(f"- {impact}\n")
                f.write("\n")
            
            f.write("---\n\n")

print(f"✅ Document créé : {output_file}")
print(f"📊 {len(challenges)} défis extraits")
print(f"🎨 Organisés par thème")
print(f"\n📖 Ouvrez le fichier pour réviser tous les défis !")

