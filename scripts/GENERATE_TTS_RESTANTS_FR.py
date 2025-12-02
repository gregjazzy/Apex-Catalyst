#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Génération TTS des défis Explorer restants avec ElevenLabs
"""
import json
import os
import time
import requests

ELEVENLABS_API_KEY = "745e3dba303a7884ee76904e66936b854381054e556df546eaf31813d17e3693"
VOICE_ID = "FvmvwvObRqIHojkEGh5N"

OUTPUT_DIR = "/Users/gregorymittelette/Documents/Apex-Desktop/scripts/output/audio_restants_fr"
INPUT_FILE = "/Users/gregorymittelette/Documents/Apex-Desktop/scripts/output/TTS_RESTANTS_FR.json"

os.makedirs(OUTPUT_DIR, exist_ok=True)

with open(INPUT_FILE, 'r', encoding='utf-8') as f:
    challenges = json.load(f)

print("=" * 70)
print(f"🎙️ GÉNÉRATION TTS - DÉFIS EXPLORER RESTANTS")
print(f"   {len(challenges)} audios à générer")
print("=" * 70)

success = 0
errors = []

for i, challenge in enumerate(challenges, 1):
    filename = challenge['audio_filename']
    filepath = os.path.join(OUTPUT_DIR, filename)
    
    if os.path.exists(filepath):
        print(f"[{i}/{len(challenges)}] ⏭️ {filename} (déjà existant)")
        success += 1
        continue
    
    text = challenge['text_for_tts']
    
    print(f"[{i}/{len(challenges)}] 🎤 {challenge['id']} - {challenge['titre'][:40]}...")
    
    try:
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
            with open(filepath, 'wb') as f:
                f.write(response.content)
            print(f"   ✅ Généré ({len(response.content):,} bytes)")
            success += 1
        else:
            print(f"   ❌ Erreur {response.status_code}: {response.text[:100]}")
            errors.append((challenge['id'], response.status_code))
        
        time.sleep(0.5)
        
    except Exception as e:
        print(f"   ❌ Exception: {str(e)[:100]}")
        errors.append((challenge['id'], str(e)))

print("\n" + "=" * 70)
print("📊 RÉSUMÉ")
print("=" * 70)
print(f"✅ Réussis : {success}/{len(challenges)}")
print(f"❌ Erreurs : {len(errors)}")
if errors:
    print("\nDétail des erreurs :")
    for err_id, err_msg in errors:
        print(f"  - {err_id}: {err_msg}")

print(f"\n📁 Fichiers dans : {OUTPUT_DIR}")



