#!/usr/bin/env python3
import json
from pathlib import Path
import re

print("📝 EXTRACTION DES 140 DAILY CHALLENGES ANGLAIS DEPUIS SQL")
print("=" * 60)

# Lire le fichier SQL
sql_file = Path('/Users/gregorymittelette/Documents/Apex-Desktop/DAILY_CHALLENGES_140_EN_TO_PASTE.sql')
with open(sql_file, 'r', encoding='utf-8') as f:
    content = f.read()

# Séparer chaque INSERT
inserts = content.split('INSERT INTO daily_challenge_templates')

challenges = []

for insert in inserts[1:]:  # Skip le premier qui est vide
    try:
        # Extraire les VALUES
        values_match = re.search(r"VALUES\s*\((.*?)\);", insert, re.DOTALL)
        if not values_match:
            continue
        
        values_str = values_match.group(1)
        
        # Parser manuellement les valeurs entre quotes
        parts = []
        current = ""
        in_quote = False
        i = 0
        while i < len(values_str):
            char = values_str[i]
            
            if char == "'" and (i == 0 or values_str[i-1] != "'"):
                if in_quote:
                    # Fin de quote
                    parts.append(current)
                    current = ""
                    in_quote = False
                else:
                    # Début de quote
                    in_quote = True
            elif in_quote:
                if char == "'" and i+1 < len(values_str) and values_str[i+1] == "'":
                    # Double quote = escape
                    current += "'"
                    i += 1  # Skip next quote
                else:
                    current += char
            
            i += 1
        
        if len(parts) >= 8:
            template_id = parts[0]
            title = parts[1]
            instruction = parts[2]
            lecon = parts[6]
            conseil = parts[7]
            
            # Construire le texte complet avec pauses
            full_text = f"{title}... Instructions... {instruction}... Goal... {lecon}... Tips... {conseil}"
            
            # Nettoyer le template_id pour le nom de fichier
            safe_template_id = template_id.replace('-', '_').lower()
            
            challenges.append({
                "template_id": template_id,
                "title": title,
                "content_type": "daily_challenge",
                "text": full_text,
                "filename": f"daily_challenge_{safe_template_id}.mp3"
            })
    
    except Exception as e:
        print(f"⚠️  Erreur sur un INSERT: {str(e)[:50]}")
        continue

# Sauvegarder
output_dir = Path('output')
output_dir.mkdir(exist_ok=True)

with open(output_dir / 'texts_daily_challenges_140_en_RAW.json', 'w', encoding='utf-8') as f:
    json.dump(challenges, f, ensure_ascii=False, indent=2)

print(f"\n✅ {len(challenges)} daily challenges extraits")
print(f"\n📂 Fichier créé:")
print(f"   - output/texts_daily_challenges_140_en_RAW.json")
print(f"\n⚠️  ATTENTION: Ces textes nécessitent une révision manuelle de la ponctuation!")
print(f"   Il y a {len(challenges)} fichiers à réviser...")



