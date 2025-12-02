#!/usr/bin/env python3
"""
Génération TTS pour les défis anglais restants via ElevenLabs
"""

import json
import os
import requests
import time

ELEVENLABS_API_KEY = "745e3dba303a7884ee76904e66936b854381054e556df546eaf31813d17e3693"
VOICE_ID = "FvmvwvObRqIHojkEGh5N"

OUTPUT_DIR = "output/audio_restants_en"

def generate_audio(text, filename):
    """Génère un audio via ElevenLabs API"""
    url = f"https://api.elevenlabs.io/v1/text-to-speech/{VOICE_ID}"
    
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
            "similarity_boost": 0.75
        }
    }
    
    response = requests.post(url, json=data, headers=headers)
    
    if response.status_code == 200:
        filepath = os.path.join(OUTPUT_DIR, filename)
        with open(filepath, 'wb') as f:
            f.write(response.content)
        return True
    else:
        print(f"Erreur API: {response.status_code} - {response.text}")
        return False

def main():
    os.makedirs(OUTPUT_DIR, exist_ok=True)
    
    # Charger les défis
    with open("output/TTS_RESTANTS_EN.json", "r", encoding="utf-8") as f:
        challenges = json.load(f)
    
    print(f"🎙️ Génération de {len(challenges)} audios anglais...")
    
    success = 0
    errors = []
    
    for i, challenge in enumerate(challenges, 1):
        filename = challenge["filename"]
        text = challenge["text_for_tts"]
        
        # Vérifier si déjà généré
        filepath = os.path.join(OUTPUT_DIR, filename)
        if os.path.exists(filepath):
            print(f"⏭️ [{i}/{len(challenges)}] {filename} (déjà existant)")
            success += 1
            continue
        
        if generate_audio(text, filename):
            print(f"✅ [{i}/{len(challenges)}] {filename}")
            success += 1
        else:
            print(f"❌ [{i}/{len(challenges)}] {filename}")
            errors.append(filename)
        
        # Pause pour éviter rate limiting
        time.sleep(0.5)
    
    print(f"\n{'='*50}")
    print(f"✅ Générés: {success}/{len(challenges)}")
    if errors:
        print(f"❌ Erreurs: {len(errors)}")

if __name__ == "__main__":
    main()



