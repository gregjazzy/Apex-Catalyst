#!/usr/bin/env python3
import json
from pathlib import Path
import re

print("📝 EXTRACTION COMPLÈTE DES 140 DAILY CHALLENGES FRANÇAIS")
print("=" * 60)

sql_file = Path('/Users/gregorymittelette/Documents/Apex-Desktop/DAILY_CHALLENGES_140_FR_COMPLET_FINAL.sql')
with open(sql_file, 'r', encoding='utf-8') as f:
    content = f.read()

# Regex pour capturer les groupes de valeurs
pattern = re.compile(
    r"VALUES\s*\("
    r"'([^']*)',\s*"  # 1: id
    r"'([^']*)',\s*"  # 2: titre
    r"'((?:[^']|'')*)',\s*" # 3: instruction (gère les '' échappés)
    r"'([^']*)',\s*"  # 4: theme
    r"'([^']*)',\s*"  # 5: target_challenges (JSON array string)
    r"'([^']*)',\s*"  # 6: target_goals (JSON array string)
    r"(\d+|NULL),\s*" # 7: xp (nombre ou NULL, non quoté)
    r"'((?:[^']|'')*)',\s*" # 8: lecon_strategique
    r"'((?:[^']|'')*)',\s*" # 9: conseil_continuite
    r"'((?:[^']|'')*)',\s*" # 10: impact_long_terme
    r"(NULL|'[^']*')?,\s*" # 11: variables (NULL ou string quotée, optionnel)
    r"'([^']*)'\s*"   # 12: language
    r"\);"
)

challenges = []

for match in pattern.finditer(content):
    try:
        # Récupérer les groupes capturés
        template_id = match.group(1)
        title = match.group(2)
        instruction = match.group(3).replace("''", "'") # Dé-échapper les apostrophes
        lecon_strategique = match.group(8).replace("''", "'") # Dé-échapper les apostrophes
        conseil_continuite = match.group(9).replace("''", "'") # Dé-échapper les apostrophes
        impact_long_terme_raw = match.group(10).replace("''", "'") # Dé-échapper les apostrophes

        # Nettoyer et formater impact_long_terme
        # Supprimer les accolades et les guillemets internes, remplacer les virgules par des points
        impact_long_terme = impact_long_terme_raw.strip('{}').replace('"', '').replace(',', '. ')
        # Assurer une majuscule après chaque point si ce n'est pas déjà le cas
        impact_long_terme = re.sub(r'\.\s*([a-z])', lambda pat: '. ' + pat.group(1).upper(), impact_long_terme)
        # Gérer le cas où il n'y a pas de point après le premier élément
        if impact_long_terme and impact_long_terme[0].islower():
            impact_long_terme = impact_long_terme[0].upper() + impact_long_terme[1:]


        # Construire le texte complet pour le TTS avec identifiants clairs
        text_for_tts = (
            f"{title}. "
            f"[INSTRUCTIONS] {instruction}. "
            f"[OBJECTIF] {lecon_strategique}. "
            f"[CONSEILS] {conseil_continuite}. "
            f"[IMPACT] {impact_long_terme}"
        )
        
        # Remplacer les ponctuations problématiques
        text_for_tts = text_for_tts.replace('!...', '.').replace('...!', '.').replace('!', '.').replace('...', '.')

        challenges.append({
            "template_id": template_id,
            "title": title,
            "instruction": instruction,
            "lecon_strategique": lecon_strategique,
            "conseil_continuite": conseil_continuite,
            "impact_long_terme": impact_long_terme,
            "text_for_tts": text_for_tts,
            "filename": f"daily_challenge_{template_id.replace('-', '_').lower()}.mp3"
        })

    except Exception as e:
        print(f"⚠️  Erreur sur un INSERT: {str(e)}")
        print(f"   Ligne problématique: {match.group(0)[:200]}...")
        continue

output_dir = Path('output')
output_dir.mkdir(exist_ok=True)

output_file = output_dir / 'texts_daily_challenges_140_fr_COMPLETE_FINAL.json'
with open(output_file, 'w', encoding='utf-8') as f:
    json.dump(challenges, f, ensure_ascii=False, indent=2)

print(f"\n✅ {len(challenges)} daily challenges FR extraits avec TOUTES les parties")
print(f"\n📂 Fichier créé:")
print(f"   - {output_file}")

if challenges:
    print(f"\n📋 Exemple {challenges[0]['template_id']}:")
    print(f"   Titre: {challenges[0]['title']}")
    print(f"   Instruction: {challenges[0]['instruction'][:80]}...")
    print(f"   Leçon: {challenges[0]['lecon_strategique'][:80]}...")
    print(f"   Conseil: {challenges[0]['conseil_continuite'][:80]}...")
    print(f"   Impact: {challenges[0]['impact_long_terme'][:80]}...")
    print(f"   Text TTS (50 premiers chars): {challenges[0]['text_for_tts'][:100]}...")

print(f"\n⚠️  PROCHAINE ÉTAPE: Génération audio avec ElevenLabs (voix Adina)")

