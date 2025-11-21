#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Script TEST : Nettoyer 1 seul audio pour tester
"""

import json
import os
from pathlib import Path
from pydub import AudioSegment
import requests

SUPABASE_URL = "https://wbnhtuktxccnxqqonryg.supabase.co"

# Test avec le premier fichier scénario
def test_one_file():
    # Charger les résultats
    adina_file = Path(__file__).parent / 'output' / 'upload_results_adina.json'
    
    with open(adina_file, 'r', encoding='utf-8') as f:
        files = json.load(f)
    
    # Trouver un scénario
    test_file = None
    for f in files:
        if f['content_type'] == 'scenario':
            test_file = f
            break
    
    if not test_file:
        print("❌ Pas de scénario trouvé")
        return
    
    print(f"🧪 TEST avec : {test_file['filename']}")
    print(f"📝 URL : {test_file['url']}")
    
    # Créer dossier temp
    temp_dir = Path(__file__).parent / 'temp_test'
    temp_dir.mkdir(exist_ok=True)
    
    original = temp_dir / "original.mp3"
    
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
    
    # Tester plusieurs coupes
    cuts_to_test = [2000, 3000, 3500, 4000, 5000]
    
    for cut_ms in cuts_to_test:
        output = temp_dir / f"cut_{cut_ms}ms.mp3"
        cut_audio = audio[cut_ms:]
        cut_audio.export(output, format="mp3", bitrate="64k")
        print(f"✂️  Coupé à {cut_ms}ms → {output.name}")
    
    print(f"\n📂 Fichiers générés dans : {temp_dir}")
    print(f"\n🎧 ÉCOUTE les fichiers pour trouver la bonne durée !")
    print(f"   Cherche où le texte commence SANS le prompt")

if __name__ == '__main__':
    test_one_file()



