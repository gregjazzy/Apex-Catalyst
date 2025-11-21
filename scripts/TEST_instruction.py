#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Script TEST : Tester INSTRUCTION
"""

import json
from pathlib import Path
from pydub import AudioSegment
import requests

def test_instruction():
    # Charger les résultats
    adina_file = Path(__file__).parent / 'output' / 'upload_results_adina.json'
    
    with open(adina_file, 'r', encoding='utf-8') as f:
        files = json.load(f)
    
    # Trouver une instruction
    test_file = None
    for f in files:
        if f['content_type'] == 'instruction':
            test_file = f
            break
    
    if not test_file:
        print("❌ Pas d'instruction trouvée")
        return
    
    print(f"🧪 TEST INSTRUCTION : {test_file['filename']}")
    print(f"📝 URL : {test_file['url']}")
    
    # Créer dossier temp
    temp_dir = Path(__file__).parent / 'temp_test_instruction'
    temp_dir.mkdir(exist_ok=True)
    
    original = temp_dir / "instruction_original.mp3"
    
    # Télécharger
    print("\n⬇️  Téléchargement...")
    response = requests.get(test_file['url'])
    with open(original, 'wb') as f:
        f.write(response.content)
    print("✅ Téléchargé")
    
    # Charger et afficher la durée
    audio = AudioSegment.from_mp3(original)
    duration_ms = len(audio)
    print(f"\n⏱️  Durée totale : {duration_ms}ms ({duration_ms/1000:.1f}s)")
    
    # Tester plusieurs coupes (instruction a un prompt plus long)
    cuts_to_test = [3000, 3500, 4000, 4500, 5000, 5500, 6000]
    
    for cut_ms in cuts_to_test:
        output = temp_dir / f"instruction_cut_{cut_ms}ms.mp3"
        cut_audio = audio[cut_ms:]
        cut_audio.export(output, format="mp3", bitrate="64k")
        print(f"✂️  Coupé à {cut_ms}ms → {output.name}")
    
    print(f"\n📂 Fichiers générés dans : {temp_dir}")
    print(f"\n🎧 ÉCOUTE les fichiers !")
    print(f"   Prompt attendu : '[Explique de manière claire et sympa, comme à un ami]'")

if __name__ == '__main__':
    test_instruction()



