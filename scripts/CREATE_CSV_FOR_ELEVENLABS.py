#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Créer un CSV pour upload sur ElevenLabs Projects
"""

import json
import csv
from pathlib import Path

# Charger les données extraites
json_file = Path(__file__).parent / 'output' / 'texts_daily_challenges_140_fr_COMPLETE_FINAL.json'

if not json_file.exists():
    print(f"❌ Lancer d'abord: python3 extract_140_daily_challenges_fr_FINAL.py")
    exit(1)

with open(json_file, 'r', encoding='utf-8') as f:
    challenges = json.load(f)

# Créer le CSV pour ElevenLabs
output_csv = Path(__file__).parent / 'output' / 'elevenlabs_daily_challenges_fr.csv'

with open(output_csv, 'w', encoding='utf-8', newline='') as f:
    writer = csv.writer(f)
    
    # Header : name, text
    writer.writerow(['name', 'text'])
    
    for challenge in challenges:
        name = challenge['filename'].replace('.mp3', '')
        text = challenge['text_for_tts']
        
        writer.writerow([name, text])

print(f"✅ CSV créé : {output_csv}")
print(f"📊 {len(challenges)} entrées")
print(f"\n📤 Pour utiliser :")
print(f"1. Allez sur https://elevenlabs.io/projects")
print(f"2. Créez un nouveau projet")
print(f"3. Uploadez ce CSV")
print(f"4. Sélectionnez la voix 'Adina'")
print(f"5. Cliquez sur 'Generate'")

