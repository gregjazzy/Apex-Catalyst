#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Génération TTS ElevenLabs pour les 60 défis prioritaires EN
(20 Explorer + 20 Challenger + 20 Leader)
Avec fichier de suivi pour ne pas regénérer
"""
import os
import json
import time
from datetime import datetime
from supabase import create_client

# Configuration
SUPABASE_URL = "https://wbnhtuktxccnxqqonryg.supabase.co"
SUPABASE_SERVICE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indibmh0dWt0eGNjbnhxcW9ucnlnIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2MjgyMDQ0MiwiZXhwIjoyMDc4Mzk2NDQyfQ.F8QhnMSmdZL4DM8E7pZq7fR6WNkHk5MxVtAMkS8qLL0"

ELEVENLABS_API_KEY = "745e3dba303a7884ee76904e66936b854381054e556df546eaf31813d17e3693"
VOICE_ID = "yM93hbw8Qtvdma2wCnJG"  # Voix demandée

# Fichier de suivi
TRACKING_FILE = "scripts/output/TTS_60_PRIORITAIRES_EN_TRACKING.json"
OUTPUT_DIR = "scripts/output/audio_60_prioritaires_en"

# Créer les dossiers
os.makedirs(OUTPUT_DIR, exist_ok=True)
os.makedirs(os.path.dirname(TRACKING_FILE), exist_ok=True)

# Charger le suivi existant
def load_tracking():
    if os.path.exists(TRACKING_FILE):
        with open(TRACKING_FILE, 'r') as f:
            return json.load(f)
    return {"generated": [], "failed": [], "last_run": None}

def save_tracking(data):
    data["last_run"] = datetime.now().isoformat()
    with open(TRACKING_FILE, 'w') as f:
        json.dump(data, f, indent=2)

# Initialisation
supabase = create_client(SUPABASE_URL, SUPABASE_SERVICE_KEY)
tracking = load_tracking()

print("=" * 70)
print("🎙️ GÉNÉRATION TTS ELEVENLABS - 60 DÉFIS PRIORITAIRES EN")
print("=" * 70)
print(f"Voix: {VOICE_ID}")
print(f"Déjà générés: {len(tracking['generated'])}")

# Récupérer les 60 défis prioritaires EN
result = supabase.table('daily_challenge_templates').select('*').eq('language', 'en').not_.is_('launch_week', 'null').order('age_level').order('launch_week').execute()

challenges = result.data
print(f"Défis prioritaires trouvés: {len(challenges)}")

# Filtrer ceux déjà faits
to_generate = [c for c in challenges if c['id'] not in tracking['generated']]
print(f"À générer: {len(to_generate)}")

if not to_generate:
    print("\n✅ Tous les défis ont déjà été générés !")
    exit(0)

# Importer ElevenLabs
try:
    from elevenlabs.client import ElevenLabs
    from elevenlabs import VoiceSettings
    client = ElevenLabs(api_key=ELEVENLABS_API_KEY)
    print("✅ ElevenLabs initialisé")
except ImportError:
    print("❌ ElevenLabs non installé. Run: pip install elevenlabs")
    exit(1)

# Générer les audios
print("\n" + "-" * 70)
success_count = 0
error_count = 0

for i, challenge in enumerate(to_generate):
    challenge_id = challenge['id']
    
    # Construire le texte TTS
    titre = challenge.get('titre', '')
    instruction = challenge.get('instruction', '')
    lecon = challenge.get('lecon_strategique', '')
    conseil = challenge.get('conseil_continuite', '')
    
    text_tts = f"Title: {titre}. Instructions: {instruction}. Goal: {lecon}. Tips: {conseil}"
    
    # Nom du fichier
    base_id = challenge_id.replace('-EN', '').lower().replace('-', '_')
    audio_filename = f"daily_challenge_{base_id}_en.mp3"
    local_path = os.path.join(OUTPUT_DIR, audio_filename)
    
    print(f"\n[{i+1}/{len(to_generate)}] {challenge_id}")
    print(f"   Niveau: {challenge['age_level']} | Semaine: {challenge['launch_week']}")
    print(f"   Titre: {titre[:40]}...")
    print(f"   Caractères: {len(text_tts)}")
    
    try:
        # Générer l'audio
        print(f"   ⏳ Génération...")
        audio = client.text_to_speech.convert(
            voice_id=VOICE_ID,
            text=text_tts,
            model_id="eleven_multilingual_v2",
            voice_settings=VoiceSettings(
                stability=0.5,
                similarity_boost=0.75,
                style=0.3,
                use_speaker_boost=True
            )
        )
        
        # Sauvegarder localement
        with open(local_path, 'wb') as f:
            for chunk in audio:
                f.write(chunk)
        
        print(f"   ✅ Audio généré: {audio_filename}")
        
        # Upload vers Supabase (dossier daily_challenges/en/)
        print(f"   ⏳ Upload vers Supabase...")
        upload_path = f"daily_challenges/en/{audio_filename}"
        with open(local_path, 'rb') as f:
            supabase.storage.from_("Apex-audio").upload(
                upload_path,
                f,
                file_options={"content-type": "audio/mpeg", "upsert": "true"}
            )
        
        print(f"   ✅ Upload réussi")
        
        # Marquer comme fait
        tracking['generated'].append(challenge_id)
        save_tracking(tracking)
        
        success_count += 1
        
        # Pause pour éviter rate limiting
        time.sleep(1)
        
    except Exception as e:
        print(f"   ❌ Erreur: {str(e)[:50]}")
        tracking['failed'].append({"id": challenge_id, "error": str(e)[:100]})
        save_tracking(tracking)
        error_count += 1

# Résumé final
print("\n" + "=" * 70)
print("📊 RÉSUMÉ")
print("=" * 70)
print(f"✅ Succès: {success_count}")
print(f"❌ Erreurs: {error_count}")
print(f"📁 Total générés: {len(tracking['generated'])}/60")
print(f"\n📝 Suivi sauvegardé: {TRACKING_FILE}")

if len(tracking['generated']) == 60:
    print("\n🎉 TOUS LES 60 DÉFIS PRIORITAIRES EN ONT ÉTÉ GÉNÉRÉS !")

