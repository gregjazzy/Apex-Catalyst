#!/usr/bin/env python3
import json
from pathlib import Path
import re

print("📝 EXTRACTION COMPLÈTE DES 140 DAILY CHALLENGES ANGLAIS - VERSION FINALE")
print("=" * 75)

# Lire le fichier SQL
sql_file = Path('/Users/gregorymittelette/Documents/Apex-Desktop/DAILY_CHALLENGES_140_EN_TO_PASTE.sql')
with open(sql_file, 'r', encoding='utf-8') as f:
    content = f.read()

# Trouver chaque INSERT complet
pattern = r"INSERT INTO daily_challenge_templates.*?VALUES \((.*?)\);"
inserts = re.findall(pattern, content, re.DOTALL)

challenges = []

for idx, values_str in enumerate(inserts, 1):
    try:
        # Colonnes: id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language
        # Les champs entre quotes: id, titre, instruction, theme, target_challenges, target_goals, lecon_strategique, conseil_continuite, impact_long_terme, language
        # Les champs NON quotes: xp (30), variables (NULL)
        
        # Parser manuellement chaque valeur
        values = []
        i = 0
        while i < len(values_str):
            # Skip whitespace et virgules
            while i < len(values_str) and values_str[i] in [' ', '\n', '\t', ',']:
                i += 1
            
            if i >= len(values_str):
                break
            
            # Détecter le type de valeur
            if values_str[i] == "'":
                # String entre quotes
                i += 1  # Skip opening quote
                value = ""
                while i < len(values_str):
                    if values_str[i] == "'":
                        # Vérifier si c'est un escape ''
                        if i + 1 < len(values_str) and values_str[i + 1] == "'":
                            value += "'"
                            i += 2
                        else:
                            # Fin du string
                            i += 1
                            break
                    else:
                        value += values_str[i]
                        i += 1
                values.append(value)
            
            elif values_str[i:i+4] == 'NULL':
                # NULL value
                values.append(None)
                i += 4
            
            elif values_str[i] == '{':
                # JSON object/array (entre quotes dans le SQL)
                # Déjà géré par le string parser ci-dessus
                # Mais pour sécurité, on peut le gérer ici aussi
                pass
            
            elif values_str[i].isdigit():
                # Nombre (xp)
                num_str = ""
                while i < len(values_str) and (values_str[i].isdigit() or values_str[i] == '.'):
                    num_str += values_str[i]
                    i += 1
                values.append(int(num_str) if '.' not in num_str else float(num_str))
            
            else:
                i += 1
        
        # Vérifier qu'on a assez de valeurs
        if len(values) < 10:
            print(f"⚠️  Challenge {idx}: Seulement {len(values)} valeurs extraites")
            continue
        
        # Assigner les valeurs selon l'ordre des colonnes
        template_id = values[0]  # id
        title = values[1]  # titre
        instruction = values[2]  # instruction
        # values[3] = theme
        # values[4] = target_challenges (JSON string)
        # values[5] = target_goals (JSON string)
        # values[6] = xp (nombre)
        lecon_strategique = values[7]  # lecon_strategique
        conseil_continuite = values[8]  # conseil_continuite
        impact_long_terme = values[9]  # impact_long_terme
        # values[10] = variables (NULL)
        # values[11] = language
        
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
        continue

# Sauvegarder
output_dir = Path('output')
output_dir.mkdir(exist_ok=True)

with open(output_dir / 'texts_daily_challenges_140_en_ALL_PARTS.json', 'w', encoding='utf-8') as f:
    json.dump(challenges, f, ensure_ascii=False, indent=2)

print(f"\n✅ {len(challenges)} daily challenges extraits avec TOUTES les parties")
print(f"\n📂 Fichier créé:")
print(f"   - output/texts_daily_challenges_140_en_ALL_PARTS.json")

# Afficher les 2 premiers exemples
if len(challenges) >= 2:
    print(f"\n📋 Exemple COMM-01-EN:")
    print(f"   Titre: {challenges[0]['title']}")
    print(f"   Instruction: {challenges[0]['instruction'][:80]}...")
    print(f"   Leçon: {challenges[0]['lecon_strategique'][:80]}...")
    print(f"   Conseil: {challenges[0]['conseil_continuite'][:80]}...")
    print(f"   Impact: {challenges[0]['impact_long_terme'][:80] if isinstance(challenges[0]['impact_long_terme'], str) else challenges[0]['impact_long_terme']}...")
    
    print(f"\n📋 Exemple COMM-02-EN:")
    print(f"   Titre: {challenges[1]['title']}")
    print(f"   Instruction: {challenges[1]['instruction'][:80]}...")
    print(f"   Leçon: {challenges[1]['lecon_strategique'][:80]}...")
    print(f"   Conseil: {challenges[1]['conseil_continuite'][:80]}...")

print(f"\n⚠️  PROCHAINE ÉTAPE: Révision manuelle de la ponctuation 1 par 1")

