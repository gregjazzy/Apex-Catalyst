#!/usr/bin/env python3
import json
from pathlib import Path
import re

print("📝 EXTRACTION COMPLÈTE DES 140 DAILY CHALLENGES ANGLAIS")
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
        
        if len(parts) >= 9:
            template_id = parts[0]
            title = parts[1]
            instruction = parts[2]
            lecon_strategique = parts[7]  # Index 7 = 8ème colonne
            conseil_continuite = parts[8]  # Index 8 = 9ème colonne
            impact_long_terme = parts[9] if len(parts) > 9 else ""  # Index 9 = 10ème colonne
            
            # Nettoyer le template_id pour le nom de fichier
            safe_template_id = template_id.replace('-', '_').lower()
            
            challenges.append({
                "template_id": template_id,
                "title": title,
                "instruction": instruction,
                "lecon_strategique": lecon_strategique,
                "conseil_continuite": conseil_continuite,
                "impact_long_terme": impact_long_terme,
                "filename": f"daily_challenge_{safe_template_id}.mp3",
                "text_brut": f"{title}... Instructions... {instruction}... Goal... {lecon_strategique}... Tips... {conseil_continuite}... Long-term impact... {impact_long_terme}"
            })
    
    except Exception as e:
        print(f"⚠️  Erreur sur un INSERT: {str(e)[:100]}")
        continue

# Sauvegarder
output_dir = Path('output')
output_dir.mkdir(exist_ok=True)

with open(output_dir / 'texts_daily_challenges_140_en_COMPLET_BRUT.json', 'w', encoding='utf-8') as f:
    json.dump(challenges, f, ensure_ascii=False, indent=2)

print(f"\n✅ {len(challenges)} daily challenges extraits avec TOUTES les parties")
print(f"\n📂 Fichier créé:")
print(f"   - output/texts_daily_challenges_140_en_COMPLET_BRUT.json")
print(f"\n📊 Contenu extrait pour chaque challenge:")
print(f"   - Titre")
print(f"   - Instructions")
print(f"   - Leçon stratégique (Goal)")
print(f"   - Conseil de continuité (Tips)")
print(f"   - Impact long terme")
print(f"\n⚠️  PROCHAINE ÉTAPE: Révision manuelle de la ponctuation 1 par 1")

