#!/usr/bin/env python3
"""
Extraction CORRECTE + Révision des 140 daily challenges EN
Gestion correcte du champ XP (nombre sans quotes)
"""
import json
import re
from pathlib import Path

print("📝 EXTRACTION CORRECTE + RÉVISION - 140 DAILY CHALLENGES EN")
print("=" * 80)

sql_file = Path('/Users/gregorymittelette/Documents/Apex-Desktop/DAILY_CHALLENGES_140_EN_TO_PASTE.sql')
with open(sql_file, 'r', encoding='utf-8') as f:
    content = f.read()

inserts = content.split('INSERT INTO daily_challenge_templates')
challenges_raw = []

for insert_block in inserts[1:]:
    try:
        # Utiliser regex pour extraire les champs
        # Pattern pour extraire les 3 textes principaux
        pattern = r"VALUES \('([^']+)', '([^']+)', '((?:[^']|'')+)', '[^']+', \{[^\}]+\}, \{[^\}]+\}, \d+, '((?:[^']|'')+)', '((?:[^']|'')+)', '(\{[^\}]+\})'"
        
        match = re.search(pattern, insert_block, re.DOTALL)
        
        if match:
            template_id = match.group(1)
            title = match.group(2)
            instruction = match.group(3).replace("''", "'")
            lecon_strategique = match.group(4).replace("''", "'")
            conseil_continuite = match.group(5).replace("''", "'")
            impact_long_terme_json = match.group(6)
            
            # Parser l'impact (JSON array → texte)
            try:
                impact_cleaned = impact_long_terme_json.replace('{', '[').replace('}', ']')
                impact_cleaned = impact_cleaned.replace('""', '"')
                impact_list = eval(impact_cleaned)
                impact_text = ". ".join(impact_list) if isinstance(impact_list, list) else impact_long_terme_json
            except:
                impact_text = impact_long_terme_json
            
            challenges_raw.append({
                "template_id": template_id,
                "title": title,
                "instruction": instruction,
                "lecon_strategique": lecon_strategique,
                "conseil_continuite": conseil_continuite,
                "impact_long_terme": impact_text
            })
            
            if len(challenges_raw) % 20 == 0:
                print(f"   ✓ {len(challenges_raw)}/140 extraits...")
    
    except Exception as e:
        continue

print(f"\n✅ {len(challenges_raw)} challenges extraits")

# Fonction de révision ponctuation
def revise_text(text):
    text = text.replace('\n\n', ' ').replace('\n', ' ')
    text = text.replace('• "', '').replace('"', '').replace('"', '').replace('"', '')
    text = text.replace('• ', ', ')
    text = text.replace('Examples:', 'Examples,')
    text = text.replace('Example:', 'Example,')
    text = text.replace('Technique:', 'Technique,')
    text = text.replace('Format:', 'Format,')
    text = text.replace('Questions:', 'Questions,')
    text = text.replace('Process:', 'Process,')
    text = text.replace('Example phrases:', 'Example phrases,')
    text = text.replace(' (', ', ')
    text = text.replace(')', ',')
    text = text.replace('→', 'then')
    text = text.replace('✅', '').replace('□', '').replace('💧', '')
    text = text.replace('💰', '').replace('📅', '').replace('🔴', '').replace('😤', '')
    text = text.replace('👊', '').replace('🙌', '').replace('✌️', '').replace('|', '')
    text = text.replace(',,', ',').replace('..', '.').replace(', ,', ',').replace('. .', '.')
    while '  ' in text:
        text = text.replace('  ', ' ')
    return text.strip()

print(f"\n🎨 RÉVISION PONCTUATION...")

challenges_revised = []

for idx, challenge in enumerate(challenges_raw, 1):
    instruction_revised = revise_text(challenge['instruction'])
    lecon_revised = revise_text(challenge['lecon_strategique'])
    conseil_revised = revise_text(challenge['conseil_continuite'])
    impact_revised = revise_text(challenge['impact_long_terme'])
    
    # Construire texte complet
    full_text = (
        f"{challenge['title']}... "
        f"Instructions... {instruction_revised}... "
        f"Goal... {lecon_revised}... "
        f"Tips... {conseil_revised}... "
        f"Impact... {impact_revised}"
    )
    
    safe_template_id = challenge['template_id'].replace('-', '_').lower()
    
    challenges_revised.append({
        "template_id": challenge['template_id'],
        "title": challenge['title'],
        "content_type": "daily_challenge",
        "text": full_text,
        "filename": f"daily_challenge_{safe_template_id}.mp3"
    })
    
    if idx % 20 == 0:
        print(f"   ✓ {idx}/140 révisés...")

# Sauvegarder
output_file = Path('output/texts_daily_challenges_140_en_CORRECT_FINAL.json')
with open(output_file, 'w', encoding='utf-8') as f:
    json.dump(challenges_revised, f, ensure_ascii=False, indent=2)

print(f"\n✅ {len(challenges_revised)} challenges révisés!")
print(f"\n📂 Fichier: {output_file.absolute()}")



