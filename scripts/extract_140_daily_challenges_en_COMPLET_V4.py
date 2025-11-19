#!/usr/bin/env python3
import json
from pathlib import Path
import re

print("📝 EXTRACTION COMPLÈTE DES 140 DAILY CHALLENGES ANGLAIS - V4")
print("=" * 60)

# Lire le fichier SQL
sql_file = Path('/Users/gregorymittelette/Documents/Apex-Desktop/DAILY_CHALLENGES_140_EN_TO_PASTE.sql')
with open(sql_file, 'r', encoding='utf-8') as f:
    content = f.read()

# Séparer chaque INSERT
inserts = content.split('INSERT INTO daily_challenge_templates')

challenges = []

for idx, insert in enumerate(inserts[1:], 1):  # Skip le premier qui est vide
    try:
        # Extraire les VALUES avec le contenu entre parenthèses
        values_match = re.search(r"VALUES\s*\((.*)\);", insert, re.DOTALL)
        if not values_match:
            continue
        
        values_str = values_match.group(1).strip()
        
        # Parser: extraire les 12 colonnes
        # Structure: id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language
        
        parts = []
        current = ""
        in_string = False
        in_json = False
        brace_count = 0
        escape_next = False
        
        i = 0
        while i < len(values_str):
            char = values_str[i]
            
            # Gérer l'échappement
            if escape_next:
                current += char
                escape_next = False
                i += 1
                continue
            
            # Détecter les JSON arrays {
            if char == '{' and in_string:
                in_json = True
                brace_count += 1
                current += char
            elif char == '}' and in_json:
                brace_count -= 1
                current += char
                if brace_count == 0:
                    in_json = False
            # Détecter les strings '
            elif char == "'" and not in_json:
                if not in_string:
                    # Début de string
                    in_string = True
                else:
                    # Vérifier si c'est un escape ''
                    if i + 1 < len(values_str) and values_str[i + 1] == "'":
                        current += "'"
                        i += 2
                        continue
                    else:
                        # Fin de string
                        parts.append(current)
                        current = ""
                        in_string = False
            # Détecter NULL
            elif char == ',' and not in_string and not in_json:
                # Vérifier si on a un NULL avant
                if current.strip() == "" or current.strip() == "NULL":
                    parts.append(None)
                    current = ""
            elif in_string or in_json:
                current += char
            elif char not in [',', ' ', '\n', '\t'] and not in_string:
                # Peut être NULL ou un nombre
                current += char
            
            i += 1
        
        # Ajouter le dernier élément
        if current.strip() and current.strip() != "NULL":
            parts.append(current.strip().strip("'"))
        elif current.strip() == "NULL":
            parts.append(None)
        
        # Debug: afficher les parties extraites
        if len(parts) < 12:
            print(f"⚠️  Challenge {idx}: Seulement {len(parts)} parties extraites")
            continue
        
        template_id = parts[0]
        title = parts[1]
        instruction = parts[2]
        # parts[3] = theme
        # parts[4] = target_challenges
        # parts[5] = target_goals
        # parts[6] = xp
        lecon_strategique = parts[7]
        conseil_continuite = parts[8]
        impact_long_terme = parts[9]
        # parts[10] = variables (NULL)
        # parts[11] = language
        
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
        print(f"⚠️  Erreur challenge {idx}: {str(e)[:100]}")
        continue

# Sauvegarder
output_dir = Path('output')
output_dir.mkdir(exist_ok=True)

with open(output_dir / 'texts_daily_challenges_140_en_COMPLET_BRUT_V4.json', 'w', encoding='utf-8') as f:
    json.dump(challenges, f, ensure_ascii=False, indent=2)

print(f"\n✅ {len(challenges)} daily challenges extraits avec TOUTES les parties")
print(f"\n📂 Fichier créé:")
print(f"   - output/texts_daily_challenges_140_en_COMPLET_BRUT_V4.json")
print(f"\n📊 Contenu extrait pour chaque challenge:")
print(f"   - Titre")
print(f"   - Instructions")
print(f"   - Leçon stratégique (Goal)")
print(f"   - Conseil de continuité (Tips)")
print(f"   - Impact long terme")
print(f"\n⚠️  PROCHAINE ÉTAPE: Révision manuelle de la ponctuation 1 par 1")

