#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Script TEST : Tester différents paramètres STYLE pour le ton
"""

import json
from pathlib import Path

# Configuration
ELEVENLABS_API_KEY = "sk_b45ffd68ef25e704f357a63127d71884f3a8d631d9f1ff02"
VOICE_ID_ADINA = "FvmvwvObRqIHojkEGh5N"
MODEL_ID = "eleven_multilingual_v2"
OUTPUT_FORMAT = "mp3_44100_64"

# Texte de test (un scénario)
TEST_TEXT = "Tu organises la fête surprise de ta grand-mère ! Tu veux commander 100 cupcakes pour tous les invités. Le pâtissier les vend par boîtes de 12."

def test_style_variations():
    from elevenlabs.client import ElevenLabs
    
    client = ElevenLabs(api_key=ELEVENLABS_API_KEY)
    
    # Créer dossier temp
    temp_dir = Path(__file__).parent / 'temp_test_style'
    temp_dir.mkdir(exist_ok=True)
    
    print("============================================================")
    print("🧪 TEST DES PARAMÈTRES STYLE")
    print("============================================================")
    print(f"\n📝 Texte de test : {TEST_TEXT[:50]}...")
    print(f"\n🎙️  Voix : Adina\n")
    
    # Configurations à tester
    configs = [
        {
            'name': 'style_010_calme',
            'stability': 0.78,
            'similarity_boost': 1.0,
            'style': 0.10,  # Très peu expressif
            'use_speaker_boost': True
        },
        {
            'name': 'style_022_normal',
            'stability': 0.78,
            'similarity_boost': 1.0,
            'style': 0.22,  # Notre config actuelle
            'use_speaker_boost': True
        },
        {
            'name': 'style_030_expressif',
            'stability': 0.78,
            'similarity_boost': 1.0,
            'style': 0.30,  # Plus expressif
            'use_speaker_boost': True
        },
        {
            'name': 'style_050_tres_expressif',
            'stability': 0.78,
            'similarity_boost': 1.0,
            'style': 0.50,  # Très expressif
            'use_speaker_boost': True
        },
        {
            'name': 'style_070_maximum',
            'stability': 0.78,
            'similarity_boost': 1.0,
            'style': 0.70,  # Maximum d'expression
            'use_speaker_boost': True
        }
    ]
    
    for config in configs:
        print(f"\n🎨 Test : {config['name']}")
        print(f"   Style : {config['style']}")
        
        try:
            # Générer l'audio
            audio = client.text_to_speech.convert(
                text=TEST_TEXT,
                voice_id=VOICE_ID_ADINA,
                model_id=MODEL_ID,
                voice_settings={
                    "stability": config['stability'],
                    "similarity_boost": config['similarity_boost'],
                    "style": config['style'],
                    "use_speaker_boost": config['use_speaker_boost']
                }
            )
            
            # Sauvegarder
            output_file = temp_dir / f"{config['name']}.mp3"
            with open(output_file, 'wb') as f:
                for chunk in audio:
                    f.write(chunk)
            
            print(f"   ✅ Généré : {output_file.name}")
            
        except Exception as e:
            print(f"   ❌ Erreur : {e}")
    
    print("\n============================================================")
    print("✅ TESTS TERMINÉS !")
    print("============================================================")
    print(f"\n📂 Dossier : {temp_dir}")
    print(f"\n🎧 ÉCOUTE les 5 fichiers et compare :")
    print(f"   - style_010_calme.mp3 (peu expressif)")
    print(f"   - style_022_normal.mp3 (actuel)")
    print(f"   - style_030_expressif.mp3")
    print(f"   - style_050_tres_expressif.mp3")
    print(f"   - style_070_maximum.mp3 (très expressif)")
    print(f"\n💡 Dis-moi lequel a le meilleur TON !")

if __name__ == '__main__':
    test_style_variations()



