#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Génération TTS avec ElevenLabs API
Test avec 2 défis méthodes
"""

import requests
import os

# Configuration ElevenLabs
ELEVENLABS_API_KEY = "745e3dba303a7884ee76904e66936b854381054e556df546eaf31813d17e3693"
VOICE_ID = "FvmvwvObRqIHojkEGh5N"
API_URL = f"https://api.elevenlabs.io/v1/text-to-speech/{VOICE_ID}"

# Dossier de sortie
OUTPUT_DIR = "/Users/gregorymittelette/Documents/Apex-Desktop/scripts/output/audio_test"
os.makedirs(OUTPUT_DIR, exist_ok=True)

# 2 défis de test (FR)
TEST_DEFIS = [
    {
        "id": "METH-01-FR",
        "filename": "daily_challenge_meth_01_complete_fr.mp3",
        "text": "Instruction: Cette semaine, utilise la technique des 5 Pourquoi sur un problème réel. Exemple : Pourquoi j'ai eu une mauvaise note ? Réponse : Parce que je n'ai pas révisé. Puis : Pourquoi ? Réponse : Parce que j'ai joué aux jeux vidéo. Continue jusqu'à trouver la vraie cause. Note tes 5 pourquoi et la solution que tu en tires. Objectif: Les 5 Pourquoi est une technique inventée par Toyota pour trouver la vraie cause d'un problème. On pose Pourquoi 5 fois de suite. À chaque réponse, on demande encore Pourquoi. Au bout de 5, on trouve la racine du problème, pas juste le symptôme. Les pros utilisent ça partout. Conseils: Utilise les 5 Pourquoi chaque fois qu'un problème se répète. Tu arrêteras de traiter les symptômes et tu résoudras les vraies causes."
    },
    {
        "id": "METH-02-FR",
        "filename": "daily_challenge_meth_02_complete_fr.mp3",
        "text": "Instruction: Cette semaine, crée une Mind Map, ou carte mentale, pour organiser un sujet : un cours à réviser, un projet, ou tes idées. Au centre, écris le thème principal. Autour, dessine des branches avec les idées principales. Sur chaque branche, ajoute des sous-branches avec les détails. Utilise des couleurs et des dessins. Objectif: Le Mind Mapping, ou carte mentale, est une technique inventée par Tony Buzan. Elle utilise la façon dont ton cerveau fonctionne naturellement : par associations et images. Une carte mentale aide à mémoriser trois fois mieux qu'une liste, à voir les connexions entre les idées, et à stimuler la créativité. Conseils: Utilise les Mind Maps pour tes révisions, tes projets, et ton brainstorming. Ton cerveau adore penser visuellement."
    }
]

def generate_audio(text: str, filename: str) -> bool:
    """Génère un audio via ElevenLabs API"""
    
    headers = {
        "Accept": "audio/mpeg",
        "Content-Type": "application/json",
        "xi-api-key": ELEVENLABS_API_KEY
    }
    
    data = {
        "text": text,
        "model_id": "eleven_multilingual_v2",
        "voice_settings": {
            "stability": 0.5,
            "similarity_boost": 0.75,
            "style": 0.0,
            "use_speaker_boost": True
        }
    }
    
    try:
        print(f"🎤 Génération: {filename}")
        response = requests.post(API_URL, json=data, headers=headers)
        
        if response.status_code == 200:
            filepath = os.path.join(OUTPUT_DIR, filename)
            with open(filepath, 'wb') as f:
                f.write(response.content)
            print(f"✅ Sauvegardé: {filepath}")
            return True
        else:
            print(f"❌ Erreur {response.status_code}: {response.text}")
            return False
            
    except Exception as e:
        print(f"❌ Exception: {e}")
        return False

def main():
    print("=" * 60)
    print("🎙️ TEST GÉNÉRATION TTS ELEVENLABS - 2 DÉFIS")
    print("=" * 60)
    print(f"Voice ID: {VOICE_ID}")
    print(f"Output: {OUTPUT_DIR}")
    print("=" * 60)
    
    success = 0
    for defi in TEST_DEFIS:
        if generate_audio(defi["text"], defi["filename"]):
            success += 1
    
    print("=" * 60)
    print(f"✅ {success}/{len(TEST_DEFIS)} audios générés")
    print("=" * 60)

if __name__ == "__main__":
    main()

