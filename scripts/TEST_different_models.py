#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Script TEST : Tester différents MODÈLES ElevenLabs
"""

from pathlib import Path

# Configuration
ELEVENLABS_API_KEY = "sk_b45ffd68ef25e704f357a63127d71884f3a8d631d9f1ff02"
VOICE_ID_ADINA = "FvmvwvObRqIHojkEGh5N"
OUTPUT_FORMAT = "mp3_44100_64"

# Texte de test
TEST_TEXT = "Tu organises la fête surprise de ta grand-mère ! Tu veux commander 100 cupcakes pour tous les invités."

def test_models():
    from elevenlabs.client import ElevenLabs
    
    client = ElevenLabs(api_key=ELEVENLABS_API_KEY)
    
    # Créer dossier temp
    temp_dir = Path(__file__).parent / 'temp_test_models'
    temp_dir.mkdir(exist_ok=True)
    
    print("============================================================")
    print("🧪 TEST DES DIFFÉRENTS MODÈLES")
    print("============================================================\n")
    
    # Modèles à tester
    models = [
        {
            'id': 'eleven_multilingual_v2',
            'name': 'Multilingual v2 (actuel)'
        },
        {
            'id': 'eleven_turbo_v2_5',
            'name': 'Turbo v2.5 (plus récent)'
        },
        {
            'id': 'eleven_turbo_v2',
            'name': 'Turbo v2'
        }
    ]
    
    for model in models:
        print(f"🎙️  Test : {model['name']}")
        print(f"   ID : {model['id']}")
        
        try:
            # Générer l'audio
            audio = client.text_to_speech.convert(
                text=TEST_TEXT,
                voice_id=VOICE_ID_ADINA,
                model_id=model['id'],
                voice_settings={
                    "stability": 0.78,
                    "similarity_boost": 1.0,
                    "style": 0.22,
                    "use_speaker_boost": True
                }
            )
            
            # Sauvegarder
            output_file = temp_dir / f"{model['id']}.mp3"
            with open(output_file, 'wb') as f:
                for chunk in audio:
                    f.write(chunk)
            
            print(f"   ✅ Généré : {output_file.name}\n")
            
        except Exception as e:
            print(f"   ❌ Erreur : {e}\n")
    
    print("============================================================")
    print("✅ TESTS TERMINÉS !")
    print("============================================================")
    print(f"\n📂 Dossier : {temp_dir}")
    print(f"\n🎧 Compare les modèles pour voir s'il y a une différence de qualité/ton")

if __name__ == '__main__':
    test_models()



