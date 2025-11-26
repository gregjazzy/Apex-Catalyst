#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Génération de TOUS les 140 audios français avec ElevenLabs
"""
import os
import json
import time
from elevenlabs.client import ElevenLabs
from elevenlabs import VoiceSettings

# Configuration
ELEVENLABS_API_KEY = "sk_43b8f6b2b256fc6b38871da676872b3efce0e5f31e31266d"
VOICE_ID = "FvmvwvObRqIHojkEGh5N"

# Charger les 140 défis
with open('/Users/gregorymittelette/Documents/Apex-Desktop/texts_all_140_daily_challenges_fr_READY.json', 'r', encoding='utf-8') as f:
    challenges = json.load(f)

# Initialiser ElevenLabs
client = ElevenLabs(api_key=ELEVENLABS_API_KEY)

print("🎵 GÉNÉRATION DE 140 AUDIOS FRANÇAIS AVEC ELEVENLABS")
print("=" * 80)
print(f"Voix ID: {VOICE_ID}")
print(f"Nombre total de défis: {len(challenges)}")
print(f"⚠️  Ceci va prendre environ 10-15 minutes")
print("=" * 80 + "\n")

output_dir = "/Users/gregorymittelette/Documents/Apex-Desktop/audios_fr_140_final"
os.makedirs(output_dir, exist_ok=True)

success_count = 0
error_count = 0
total_chars = 0

start_time = time.time()

for idx, challenge in enumerate(challenges, 1):
    challenge_id = challenge['id']
    text = challenge['text_for_tts']
    filename = challenge['audio_filename']
    char_count = challenge['character_count']
    
    total_chars += char_count
    
    print(f"\r🎤 [{idx}/{len(challenges)}] {challenge_id}...", end='', flush=True)
    
    try:
        # Générer l'audio
        audio_generator = client.text_to_speech.convert(
            voice_id=VOICE_ID,
            text=text,
            model_id="eleven_multilingual_v2",
            voice_settings=VoiceSettings(
                stability=0.5,
                similarity_boost=0.75,
                style=0.0,
                use_speaker_boost=True
            )
        )
        
        # Sauvegarder
        output_path = os.path.join(output_dir, filename)
        with open(output_path, "wb") as f:
            for chunk in audio_generator:
                f.write(chunk)
        
        success_count += 1
        
        # Pause courte pour éviter rate limits
        time.sleep(0.5)
        
    except Exception as e:
        print(f"\n❌ Erreur sur {challenge_id}: {e}")
        error_count += 1
        time.sleep(2)  # Pause plus longue en cas d'erreur

elapsed_time = time.time() - start_time

print("\n\n" + "=" * 80)
print("📊 RÉSUMÉ FINAL")
print("=" * 80)
print(f"✅ Succès: {success_count}/{len(challenges)}")
print(f"❌ Erreurs: {error_count}/{len(challenges)}")
print(f"📝 Caractères totaux: {total_chars:,}")
print(f"⏱️  Temps écoulé: {elapsed_time/60:.1f} minutes")
print(f"📁 Dossier: {output_dir}")

if success_count == len(challenges):
    print(f"\n🎉 TOUS LES 140 AUDIOS FRANÇAIS ONT ÉTÉ GÉNÉRÉS !")
else:
    print(f"\n⚠️  {error_count} audio(s) n'ont pas pu être générés")

print("\n📝 Prochaine étape: Uploader vers Supabase Storage")

