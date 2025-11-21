#!/usr/bin/env python3
import re
import json
from pathlib import Path

print("📝 EXTRACTION DES 140 DAILY CHALLENGES ANGLAIS DEPUIS SQL")
print("=" * 60)

# Lire le fichier SQL
sql_file = Path('/Users/gregorymittelette/Documents/Apex-Desktop/DAILY_CHALLENGES_140_EN_TO_PASTE.sql')
with open(sql_file, 'r', encoding='utf-8') as f:
    sql_content = f.read()

# Pattern pour extraire les INSERT INTO
pattern = r"INSERT INTO daily_challenge_templates \([^)]+\)\s*VALUES \('([^']+)',\s*'([^']+)',\s*'((?:[^']|'')+)',\s*'([^']+)',\s*[^,]+,\s*[^,]+,\s*(\d+),\s*'((?:[^']|'')+)',\s*'((?:[^']|'')+)'"

matches = re.findall(pattern, sql_content, re.DOTALL)

challenges = []

for match in matches:
    template_id = match[0]
    title = match[1]
    instruction = match[2].replace("''", "'")  # Unescape SQL quotes
    lecon = match[5].replace("''", "'")
    conseil = match[6].replace("''", "'")
    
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

# Sauvegarder
output_dir = Path('output')
output_dir.mkdir(exist_ok=True)

with open(output_dir / 'texts_daily_challenges_140_en.json', 'w', encoding='utf-8') as f:
    json.dump(challenges, f, ensure_ascii=False, indent=2)

print(f"\n✅ {len(challenges)} daily challenges extraits")
print(f"\n📂 Fichier créé:")
print(f"   - output/texts_daily_challenges_140_en.json")
print(f"\n💡 Ces textes doivent encore être révisés pour la ponctuation!")



