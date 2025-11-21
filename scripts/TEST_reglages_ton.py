#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Script TEST : Tester différentes combinaisons de réglages pour le ton
"""

from pathlib import Path

# Configuration
ELEVENLABS_API_KEY = "sk_b45ffd68ef25e704f357a63127d71884f3a8d631d9f1ff02"
VOICE_ID_ADINA = "FvmvwvObRqIHojkEGh5N"
MODEL_ID = "eleven_multilingual_v2"

# Texte de test (un scénario)
TEST_TEXT = "Tu organises la fête surprise de ta grand-mère ! Tu veux commander 100 cupcakes pour tous les invités. Le pâtissier les vend par boîtes de 12."

def test_reglages():
    from elevenlabs.client import ElevenLabs
    
    client = ElevenLabs(api_key=ELEVENLABS_API_KEY)
    
    # Créer dossier temp
    temp_dir = Path(__file__).parent / 'temp_test_reglages'
    temp_dir.mkdir(exist_ok=True)
    
    print("============================================================")
    print("🧪 TEST DES RÉGLAGES DE TON")
    print("============================================================\n")
    print(f"📝 Texte : {TEST_TEXT[:50]}...\n")
    
    # Configurations à tester
    configs = [
        {
            'name': 'config_actuelle',
            'desc': 'Config actuelle (0.78 / 1.0 / 0.22)',
            'stability': 0.78,
            'similarity_boost': 1.0,
            'style': 0.22,
            'use_speaker_boost': True
        },
        {
            'name': 'config_plus_stable',
            'desc': 'Plus stable, moins de variations (0.85 / 1.0 / 0.22)',
            'stability': 0.85,
            'similarity_boost': 1.0,
            'style': 0.22,
            'use_speaker_boost': True
        },
        {
            'name': 'config_moins_stable',
            'desc': 'Moins stable, plus de variations (0.65 / 1.0 / 0.22)',
            'stability': 0.65,
            'similarity_boost': 1.0,
            'style': 0.22,
            'use_speaker_boost': True
        },
        {
            'name': 'config_plus_style',
            'desc': 'Plus de style/énergie (0.78 / 1.0 / 0.35)',
            'stability': 0.78,
            'similarity_boost': 1.0,
            'style': 0.35,
            'use_speaker_boost': True
        },
        {
            'name': 'config_moins_style',
            'desc': 'Moins de style/énergie (0.78 / 1.0 / 0.15)',
            'stability': 0.78,
            'similarity_boost': 1.0,
            'style': 0.15,
            'use_speaker_boost': True
        },
        {
            'name': 'config_equilibre_1',
            'desc': 'Équilibre 1 (0.70 / 1.0 / 0.30)',
            'stability': 0.70,
            'similarity_boost': 1.0,
            'style': 0.30,
            'use_speaker_boost': True
        },
        {
            'name': 'config_equilibre_2',
            'desc': 'Équilibre 2 (0.75 / 0.9 / 0.25)',
            'stability': 0.75,
            'similarity_boost': 0.9,
            'style': 0.25,
            'use_speaker_boost': True
        }
    ]
    
    for config in configs:
        print(f"🎨 Test : {config['name']}")
        print(f"   {config['desc']}")
        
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
            
            print(f"   ✅ Généré : {output_file.name}\n")
            
        except Exception as e:
            print(f"   ❌ Erreur : {e}\n")
    
    print("============================================================")
    print("✅ TESTS TERMINÉS !")
    print("============================================================")
    print(f"\n📂 Dossier : {temp_dir}")
    print(f"\n🎧 ÉCOUTE les 7 versions et dis-moi laquelle sonne le mieux !")

if __name__ == '__main__':
    test_reglages()



