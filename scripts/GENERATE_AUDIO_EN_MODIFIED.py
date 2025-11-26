#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Génération et upload des audios ANGLAIS pour les 12 défis modifiés
"""
import os
import time
from supabase import create_client
from elevenlabs.client import ElevenLabs
from elevenlabs import VoiceSettings

# Configuration
SUPABASE_URL = "https://wbnhtuktxccnxqqonryg.supabase.co"
SUPABASE_SERVICE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indibmh0dWt0eGNjbnhxcW9ucnlnIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2MjgyMDQ0MiwiZXhwIjoyMDc4Mzk2NDQyfQ.F8QhnMSmdZL4DM8E7pZq7fR6WNkHk5MxVtAMkS8qLL0"
ELEVENLABS_API_KEY = os.environ.get("ELEVENLABS_API_KEY")
VOICE_ID = "FvmvwvObRqIHojkEGh5N"  # Voix anglaise

# IDs des défis modifiés (version anglaise)
MODIFIED_IDS_EN = [
    'CONC-01-EN',
    'CONC-02-EN',
    'CONC-04-EN',
    'CONF-03-EN',
    'CONF-10-EN',
    'AI-01-EN',
    'AI-13-EN',
    'DIV-08-EN',
    'ORG-01-EN',
    'DIV-02-EN',
    'DIV-12-EN',
    'DIV-15-EN',
]

# Initialisation
supabase = create_client(SUPABASE_URL, SUPABASE_SERVICE_KEY)
elevenlabs_client = ElevenLabs(api_key=ELEVENLABS_API_KEY)

print("🎵 GÉNÉRATION DES AUDIOS ANGLAIS POUR LES DÉFIS MODIFIÉS")
print("=" * 80)
print(f"Voix ElevenLabs : {VOICE_ID}")
print(f"Nombre de défis : {len(MODIFIED_IDS_EN)}")
print("=" * 80)

# Étape 1 : Extraire les défis depuis Supabase
print("\n📥 ÉTAPE 1 : Extraction des défis depuis Supabase...")
response = supabase.table('daily_challenge_templates').select('*').in_('id', MODIFIED_IDS_EN).execute()

if not response.data:
    print("❌ Aucun défi trouvé")
    exit(1)

challenges = {c['id']: c for c in response.data}
print(f"✅ {len(challenges)} défis extraits")

# Étape 2 : Générer et uploader les audios
print("\n🎤 ÉTAPE 2 : Génération et upload des audios...")
print("-" * 80)

success_count = 0
error_count = 0

for challenge_id in MODIFIED_IDS_EN:
    if challenge_id not in challenges:
        print(f"⚠️  {challenge_id} : Non trouvé dans la base")
        error_count += 1
        continue
    
    challenge = challenges[challenge_id]
    
    # Construire le texte pour TTS
    title = challenge.get('title', '')
    instruction = challenge.get('instruction', '')
    goal = challenge.get('lecon_strategique', '')
    tips = challenge.get('conseil_continuite', '')
    
    text_for_tts = (
        f"Title: {title}. "
        f"Instructions: {instruction}. "
        f"Goal: {goal}. "
        f"Tips: {tips}"
    )
    
    # Nom du fichier audio
    base_id = challenge_id.replace('-EN', '').lower().replace('-', '_')
    audio_filename = f"daily_challenge_{base_id}_en.mp3"
    
    print(f"\n🎵 {challenge_id}")
    print(f"   Fichier : {audio_filename}")
    print(f"   Longueur texte : {len(text_for_tts)} caractères")
    
    try:
        # Générer l'audio avec ElevenLabs
        print(f"   ⏳ Génération audio...")
        audio_generator = elevenlabs_client.text_to_speech.convert(
            voice_id=VOICE_ID,
            text=text_for_tts,
            model_id="eleven_multilingual_v2",
            voice_settings=VoiceSettings(
                stability=0.5,
                similarity_boost=0.75,
                style=0.0,
                use_speaker_boost=True
            )
        )
        
        # Sauvegarder temporairement
        temp_file = f"/tmp/{audio_filename}"
        with open(temp_file, "wb") as f:
            for chunk in audio_generator:
                f.write(chunk)
        
        print(f"   ✅ Audio généré")
        
        # Upload vers Supabase
        print(f"   ⏳ Upload vers Supabase...")
        with open(temp_file, "rb") as f:
            supabase.storage.from_("audio").upload(
                audio_filename,
                f,
                file_options={"content-type": "audio/mpeg", "upsert": "true"}
            )
        
        print(f"   ✅ Upload réussi")
        
        # Nettoyer le fichier temporaire
        os.remove(temp_file)
        
        success_count += 1
        
        # Pause pour éviter les rate limits
        time.sleep(1)
        
    except Exception as e:
        print(f"   ❌ Erreur : {e}")
        error_count += 1

# Résumé
print("\n" + "=" * 80)
print("📊 RÉSUMÉ")
print("=" * 80)
print(f"✅ Succès : {success_count}/{len(MODIFIED_IDS_EN)}")
print(f"❌ Erreurs : {error_count}/{len(MODIFIED_IDS_EN)}")

if success_count == len(MODIFIED_IDS_EN):
    print("\n🎉 TOUS LES AUDIOS ANGLAIS ONT ÉTÉ GÉNÉRÉS ET UPLOADÉS !")
else:
    print(f"\n⚠️  {error_count} audio(s) n'ont pas pu être générés")

print("\n📝 Prochaine étape : Générer les audios français")

