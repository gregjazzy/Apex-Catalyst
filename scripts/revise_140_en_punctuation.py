#!/usr/bin/env python3
"""
Révision manuelle de la ponctuation des 140 daily challenges anglais
"""
import json
from pathlib import Path

print("📝 RÉVISION PONCTUATION - 140 DAILY CHALLENGES EN")
print("=" * 70)

# Lire les challenges extraits
input_file = Path('output/daily_challenges_140_en_extracted.json')
with open(input_file, 'r', encoding='utf-8') as f:
    challenges_raw = json.load(f)

challenges_revised = []

print(f"🔄 Révision en cours de {len(challenges_raw)} challenges...")

for idx, challenge in enumerate(challenges_raw, 1):
    template_id = challenge['template_id']
    title = challenge['title']
    instruction_raw = challenge['instruction']
    lecon_raw = challenge['lecon']
    
    # Réviser instruction (remplacer bullets par texte fluide)
    instruction = instruction_raw
    # Remplacer newlines + bullets par virgules
    instruction = instruction.replace('\n\n', ' ').replace('\n', ' ')
    instruction = instruction.replace('• "', '').replace('"', '')
    instruction = instruction.replace('• ', '. ')
    
    # Réviser lecon (Tips/Goal)
    lecon = lecon_raw
    lecon = lecon.replace('\n\n', ' ').replace('\n', ' ')
    lecon = lecon.replace('• ', '. ')
    
    # Construire le texte complet avec pauses
    full_text = f"{title}... Instructions... {instruction}... Goal... {lecon}"
    
    # Nettoyer le template_id pour le nom de fichier
    safe_template_id = template_id.replace('-', '_').lower()
    
    challenges_revised.append({
        "template_id": template_id,
        "title": title,
        "content_type": "daily_challenge",
        "text": full_text,
        "filename": f"daily_challenge_{safe_template_id}.mp3"
    })
    
    if idx % 10 == 0:
        print(f"   ✓ {idx}/{len(challenges_raw)} terminés...")

# Sauvegarder
output_file = Path('output/texts_daily_challenges_140_en_REVISED.json')
with open(output_file, 'w', encoding='utf-8') as f:
    json.dump(challenges_revised, f, ensure_ascii=False, indent=2)

print(f"\n✅ {len(challenges_revised)} challenges révisés!")
print(f"\n📂 Fichier créé:")
print(f"   {output_file.absolute()}")
print(f"\n💡 Prêt pour la génération TTS avec la voix Jenny!")



