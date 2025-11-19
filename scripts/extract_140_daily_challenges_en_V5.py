#!/usr/bin/env python3
import json
from pathlib import Path
import re

print("📝 EXTRACTION COMPLÈTE DES 140 DAILY CHALLENGES ANGLAIS - V5 (REGEX)")
print("=" * 70)

# Lire le fichier SQL
sql_file = Path('/Users/gregorymittelette/Documents/Apex-Desktop/DAILY_CHALLENGES_140_EN_TO_PASTE.sql')
with open(sql_file, 'r', encoding='utf-8') as f:
    content = f.read()

# Séparer chaque INSERT
inserts = re.findall(r"INSERT INTO daily_challenge_templates.*?VALUES \((.*?)\);", content, re.DOTALL)

challenges = []

for idx, values_str in enumerate(inserts, 1):
    try:
        # Extraire chaque champ avec regex spécifique
        # Champ 1: id (entre première paire de quotes)
        match_id = re.search(r"^'([^']+)'", values_str)
        if not match_id:
            continue
        template_id = match_id.group(1)
        
        # Trouver tous les champs string entre quotes (en gérant les '' échappés)
        # On va extraire manuellement chaque champ
        fields = []
        pos = 0
        while pos < len(values_str):
            # Trouver la prochaine quote
            quote_pos = values_str.find("'", pos)
            if quote_pos == -1:
                break
            
            # Extraire le contenu jusqu'à la quote fermante
            content_start = quote_pos + 1
            content = ""
            i = content_start
            while i < len(values_str):
                if values_str[i] == "'":
                    # Vérifier si c'est un escape ''
                    if i + 1 < len(values_str) and values_str[i + 1] == "'":
                        content += "'"
                        i += 2
                        continue
                    else:
                        # Fin du champ
                        fields.append(content)
                        pos = i + 1
                        break
                else:
                    content += values_str[i]
                    i += 1
            else:
                break
        
        if len(fields) < 10:
            print(f"⚠️  Challenge {idx} ({template_id}): Seulement {len(fields)} champs extraits")
            continue
        
        # Les champs sont dans l'ordre:
        # 0: id, 1: titre, 2: instruction, 3: theme, 4: target_challenges, 5: target_goals, 6: xp_str, 
        # 7: lecon_strategique, 8: conseil_continuite, 9: impact_long_terme, 10: variables (peut-être absent), 11: language
        
        template_id = fields[0]
        title = fields[1]
        instruction = fields[2]
        # theme = fields[3]
        # target_challenges = fields[4]
        # target_goals = fields[5]
        # xp = fields[6] (peut être un nombre, pas toujours entre quotes)
        lecon_strategique = fields[7] if len(fields) > 7 else ""
        conseil_continuite = fields[8] if len(fields) > 8 else ""
        impact_long_terme = fields[9] if len(fields) > 9 else ""
        
        # Nettoyer le template_id pour le nom de fichier
        safe_template_id = template_id.replace('-', '_').lower()
        
        challenges.append({
            "template_id": template_id,
            "title": title,
            "instruction": instruction,
            "lecon_strategique": lecon_strategique,
            "conseil_continuite": conseil_continuite,
            "impact_long_terme": impact_long_terme,
            "filename": f"daily_challenge_{safe_template_id}.mp3"
        })
        
    except Exception as e:
        print(f"⚠️  Erreur challenge {idx}: {str(e)}")
        import traceback
        traceback.print_exc()
        continue

# Sauvegarder
output_dir = Path('output')
output_dir.mkdir(exist_ok=True)

with open(output_dir / 'texts_daily_challenges_140_en_EXTRACTED_V5.json', 'w', encoding='utf-8') as f:
    json.dump(challenges, f, ensure_ascii=False, indent=2)

print(f"\n✅ {len(challenges)} daily challenges extraits")
print(f"\n📂 Fichier créé:")
print(f"   - output/texts_daily_challenges_140_en_EXTRACTED_V5.json")

# Afficher un exemple
if challenges:
    print(f"\n📋 Exemple du premier challenge:")
    print(f"   ID: {challenges[0]['template_id']}")
    print(f"   Titre: {challenges[0]['title']}")
    print(f"   Instruction (50 premiers chars): {challenges[0]['instruction'][:50]}...")
    print(f"   Leçon (50 premiers chars): {challenges[0]['lecon_strategique'][:50] if challenges[0]['lecon_strategique'] else 'VIDE'}...")
    print(f"   Conseil (50 premiers chars): {challenges[0]['conseil_continuite'][:50] if challenges[0]['conseil_continuite'] else 'VIDE'}...")

