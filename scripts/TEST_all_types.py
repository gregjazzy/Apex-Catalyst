#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Script TEST : Tester TOUS les types de contenu
"""

import json
from pathlib import Path
from pydub import AudioSegment
import requests

# Types à tester
TYPES_TO_TEST = ['titre', 'scenario', 'instruction', 'question', 'options']

def test_all_types():
    # Charger les résultats
    adina_file = Path(__file__).parent / 'output' / 'upload_results_adina.json'
    
    with open(adina_file, 'r', encoding='utf-8') as f:
        files = json.load(f)
    
    # Créer dossier temp
    temp_dir = Path(__file__).parent / 'temp_test_all'
    temp_dir.mkdir(exist_ok=True)
    
    print("============================================================")
    print("🧪 TEST DE TOUS LES TYPES DE CONTENU")
    print("============================================================\n")
    
    for content_type in TYPES_TO_TEST:
        # Trouver un fichier de ce type
        test_file = None
        for f in files:
            if f['content_type'] == content_type:
                test_file = f
                break
        
        if not test_file:
            print(f"⚠️  {content_type} : Pas de fichier trouvé")
            continue
        
        print(f"\n📝 {content_type.upper()} : {test_file['filename']}")
        
        # Télécharger
        original = temp_dir / f"{content_type}_original.mp3"
        response = requests.get(test_file['url'])
        with open(original, 'wb') as f:
            f.write(response.content)
        
        # Charger
        audio = AudioSegment.from_mp3(original)
        duration_ms = len(audio)
        print(f"   ⏱️  Durée : {duration_ms}ms ({duration_ms/1000:.1f}s)")
        
        # Créer plusieurs coupes
        cuts = [1500, 2000, 2500, 3000, 3500, 4000, 4500, 5000]
        
        for cut_ms in cuts:
            if cut_ms >= duration_ms:
                continue
            output = temp_dir / f"{content_type}_cut_{cut_ms}ms.mp3"
            cut_audio = audio[cut_ms:]
            cut_audio.export(output, format="mp3", bitrate="64k")
        
        print(f"   ✅ {len([c for c in cuts if c < duration_ms])} versions créées")
    
    print("\n============================================================")
    print("✅ TOUS LES TESTS GÉNÉRÉS !")
    print("============================================================")
    print(f"\n📂 Dossier : {temp_dir}")
    print(f"\n🎧 ÉCOUTE chaque type et note la bonne durée :")
    print(f"   - titre_cut_XXXXms.mp3")
    print(f"   - scenario_cut_XXXXms.mp3")
    print(f"   - instruction_cut_XXXXms.mp3")
    print(f"   - question_cut_XXXXms.mp3")
    print(f"   - options_cut_XXXXms.mp3")

if __name__ == '__main__':
    test_all_types()



