#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Génération TTS ElevenLabs pour modules Challenger/Leader FR
"""
import json
import requests
import time
import os

ELEVENLABS_API_KEY = "745e3dba303a7884ee76904e66936b854381054e556df546eaf31813d17e3693"
VOICE_ID = "FvmvwvObRqIHojkEGh5N"

INPUT_FILE = "/Users/gregorymittelette/Documents/Apex-Desktop/scripts/output/MODULES_CHALLENGER_LEADER_TTS_FR.json"
OUTPUT_DIR = "/Users/gregorymittelette/Documents/Apex-Desktop/scripts/output/audio_modules_fr"

os.makedirs(OUTPUT_DIR, exist_ok=True)

with open(INPUT_FILE, 'r', encoding='utf-8') as f:
    items = json.load(f)

print("=" * 70)
print(f"🎤 GÉNÉRATION TTS MODULES CHALLENGER/LEADER - {len(items)} audios")
print("=" * 70)
print(f"Voice ID: {VOICE_ID}")
print(f"Output: {OUTPUT_DIR}")
print("=" * 70)

success = 0
errors = []

for i, item in enumerate(items, 1):
    audio_filename = item['audio_filename']
    text = item['text_for_tts']
    char_count = item['character_count']
    module_id = item['module_id']
    content_type = item['content_type']
    
    output_path = os.path.join(OUTPUT_DIR, audio_filename)
    
    if os.path.exists(output_path):
        print(f"[{i}/{len(items)}] ⏭️ {audio_filename} - déjà généré")
        success += 1
        continue
    
    print(f"[{i}/{len(items)}] 🔊 {module_id} {content_type} ({char_count} chars)...", end=" ", flush=True)
    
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
            with open(output_path, 'wb') as f:
                f.write(response.content)
            print(f"✅")
            success += 1
        else:
            error_msg = f"Error {response.status_code}: {response.text[:100]}"
            print(f"❌ {error_msg}")
            errors.append((audio_filename, error_msg))
            
            if response.status_code == 401 or "quota" in response.text.lower():
                print("\n⚠️ Quota dépassé ou erreur API - arrêt")
                break
        
        time.sleep(0.3)
        
    except Exception as e:
        print(f"❌ {str(e)}")
        errors.append((audio_filename, str(e)))

print("\n" + "=" * 70)
print("📊 RÉSULTAT")
print("=" * 70)
print(f"✅ Générés : {success}/{len(items)}")
print(f"❌ Erreurs : {len(errors)}")

if errors:
    print("\n❌ Erreurs :")
    for filename, error in errors[:5]:
        print(f"   {filename}: {error[:50]}")

print(f"\n📁 Fichiers: {OUTPUT_DIR}")

