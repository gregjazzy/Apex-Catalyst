#!/usr/bin/env python3
"""
Génération des 140 audios français corrigés avec ElevenLabs
"""
import json
import os
import time
from elevenlabs.client import ElevenLabs

# Configuration
ELEVENLABS_API_KEY = "sk_43b8f6b2b256fc6b38871da676872b3efce0e5f31e31266d"
VOICE_ID = "FvmvwvObRqIHojkEGh5N"
OUTPUT_DIR = "/Users/gregorymittelette/Documents/Apex-Desktop/audios_fr_140_CORRECTED"

# Créer le dossier de sortie
os.makedirs(OUTPUT_DIR, exist_ok=True)

# Initialiser ElevenLabs
client = ElevenLabs(api_key=ELEVENLABS_API_KEY)

# Charger les textes corrigés
with open('/Users/gregorymittelette/Documents/Apex-Desktop/texts_all_140_daily_challenges_fr_CORRECTED.json', 'r', encoding='utf-8') as f:
    challenges = json.load(f)

print(f"🎤 GÉNÉRATION DE {len(challenges)} AUDIOS EN FRANÇAIS")
print("=" * 80)
print(f"Voice ID: {VOICE_ID}")
print(f"Dossier de sortie: {OUTPUT_DIR}")
print("=" * 80)

success_count = 0
error_count = 0

for i, challenge in enumerate(challenges, 1):
    challenge_id = challenge['id']
    filename = challenge['audio_filename']
    text = challenge['text_for_tts']
    
    output_path = os.path.join(OUTPUT_DIR, filename)
    
    # Vérifier si le fichier existe déjà
    if os.path.exists(output_path):
        print(f"⏭️  [{i}/{len(challenges)}] {challenge_id} - Déjà généré")
        success_count += 1
        continue
    
    try:
        print(f"🎵 [{i}/{len(challenges)}] Génération de {challenge_id}...")
        
        # Générer l'audio
        audio = client.text_to_speech.convert(
            voice_id=VOICE_ID,
            text=text,
            model_id="eleven_multilingual_v2"
        )
        
        # Sauvegarder le fichier
        with open(output_path, 'wb') as f:
            for chunk in audio:
                f.write(chunk)
        
        print(f"   ✅ Sauvegardé : {filename}")
        success_count += 1
        
        # Pause pour éviter les limites de taux
        time.sleep(1)
        
    except Exception as e:
        print(f"   ❌ Erreur pour {challenge_id}: {e}")
        error_count += 1
        # En cas d'erreur de quota, attendre plus longtemps
        if "quota" in str(e).lower() or "rate" in str(e).lower():
            print("   ⏸️  Attente de 60 secondes...")
            time.sleep(60)

print("\n" + "=" * 80)
print(f"✅ GÉNÉRATION TERMINÉE !")
print(f"   Succès : {success_count}/{len(challenges)}")
print(f"   Erreurs : {error_count}/{len(challenges)}")
print(f"   Dossier : {OUTPUT_DIR}")
print("=" * 80)

