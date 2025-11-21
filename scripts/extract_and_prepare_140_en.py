#!/usr/bin/env python3
"""
Extraction et révision manuelle de la ponctuation des 140 daily challenges anglais
"""
import json
import re
from pathlib import Path

print("📝 EXTRACTION + RÉVISION PONCTUATION - 140 DAILY CHALLENGES EN")
print("=" * 70)

# Lire le fichier SQL
sql_file = Path('/Users/gregorymittelette/Documents/Apex-Desktop/DAILY_CHALLENGES_140_EN_TO_PASTE.sql')
with open(sql_file, 'r', encoding='utf-8') as f:
    content = f.read()

# Split par INSERT INTO
inserts = content.split('INSERT INTO daily_challenge_templates')

challenges_raw = []

for insert_block in inserts[1:]:
    try:
        # Trouver VALUES (...)
        values_start = insert_block.find("VALUES (")
        values_end = insert_block.find(');', values_start)
        
        if values_start == -1 or values_end == -1:
            continue
            
        values_content = insert_block[values_start + 8:values_end]
        
        # Parser manuellement les champs entre quotes
        fields = []
        current_field = ""
        in_quote = False
        i = 0
        
        while i < len(values_content):
            char = values_content[i]
            
            if char == "'" and (i == 0 or values_content[i-1] not in ["'", "\\"]):
                if in_quote:
                    # Vérifier si c'est une double quote (escape)
                    if i + 1 < len(values_content) and values_content[i+1] == "'":
                        current_field += "'"
                        i += 1
                    else:
                        # Fin de champ
                        fields.append(current_field)
                        current_field = ""
                        in_quote = False
                else:
                    in_quote = True
            elif in_quote:
                current_field += char
            
            i += 1
        
        if len(fields) >= 9:
            template_id = fields[0]
            title = fields[1]
            instruction = fields[2]
            lecon = fields[7]  # lecon_strategique
            conseil = fields[8]  # conseil_continuite
            
            challenges_raw.append({
                "template_id": template_id,
                "title": title,
                "instruction": instruction,
                "lecon": lecon,
                "conseil": conseil
            })
            print(f"✓ {template_id}: {title}")
    
    except Exception as e:
        print(f"⚠️  Erreur: {str(e)[:80]}")
        continue

print(f"\n✅ {len(challenges_raw)} challenges extraits")
print(f"\n🔄 Début de la révision manuelle de la ponctuation...")
print("=" * 70)

# Sauvegarder version brute
output_dir = Path('output')
output_dir.mkdir(exist_ok=True)

with open(output_dir / 'daily_challenges_140_en_extracted.json', 'w', encoding='utf-8') as f:
    json.dump(challenges_raw, f, ensure_ascii=False, indent=2)

print(f"\n📂 Fichier brut sauvegardé: output/daily_challenges_140_en_extracted.json")
print(f"📝 {len(challenges_raw)} textes à réviser...")



