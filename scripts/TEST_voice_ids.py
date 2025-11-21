#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Script TEST : Comparer les 2 VOICE_ID Adina
"""

from pathlib import Path

# Configuration
ELEVENLABS_API_KEY = "sk_b45ffd68ef25e704f357a63127d71884f3a8d631d9f1ff02"
OUTPUT_FORMAT = "mp3_44100_64"

# Texte de test
TEST_TEXT = "Tu organises la fête surprise de ta grand-mère ! Tu veux commander 100 cupcakes pour tous les invités."

def test_voice_ids():
    from elevenlabs.client import ElevenLabs
    
    client = ElevenLabs(api_key=ELEVENLABS_API_KEY)
    
    # Créer dossier temp
    temp_dir = Path(__file__).parent / 'temp_test_voice_ids'
    temp_dir.mkdir(exist_ok=True)
    
    print("============================================================")
    print("🧪 TEST DES 2 VOICE_ID ADINA")
    print("============================================================\n")
    
    # Voice IDs à tester
    voice_ids = [
        {
            'id': 'FvmvwvObRqIHojkEGh5N',
            'name': 'Adina (voice_id actuel)'
        },
        {
            'id': 'pNInz6obpgDQGcFmaJgB',
            'name': 'Adina French Young (nouveau)'
        }
    ]
    
    for voice in voice_ids:
        print(f"🎙️  Test : {voice['name']}")
        print(f"   ID : {voice['id']}")
        
        try:
            # Générer l'audio
            audio = client.text_to_speech.convert(
                text=TEST_TEXT,
                voice_id=voice['id'],
                model_id='eleven_multilingual_v2',
                voice_settings={
                    "stability": 0.78,
                    "similarity_boost": 1.0,
                    "style": 0.22,
                    "use_speaker_boost": True
                }
            )
            
            # Sauvegarder
            output_file = temp_dir / f"voice_{voice['id'][:8]}.mp3"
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
    print(f"\n🎧 Compare les 2 voix pour voir s'il y a une différence")

if __name__ == '__main__':
    test_voice_ids()



