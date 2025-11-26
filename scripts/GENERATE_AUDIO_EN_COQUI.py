#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Génération et upload des audios ANGLAIS pour les 12 défis modifiés
Utilise Coqui TTS (local)
"""
import os
import time
from supabase import create_client
from TTS.api import TTS

# Configuration
SUPABASE_URL = "https://wbnhtuktxccnxqqonryg.supabase.co"
SUPABASE_SERVICE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indibmh0dWt0eGNjbnhxcW9ucnlnIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2MjgyMDQ0MiwiZXhwIjoyMDc4Mzk2NDQyfQ.F8QhnMSmdZL4DM8E7pZq7fR6WNkHk5MxVtAMkS8qLL0"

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

print("🎵 GÉNÉRATION DES AUDIOS ANGLAIS AVEC COQUI TTS")
print("=" * 80)
print(f"Nombre de défis : {len(MODIFIED_IDS_EN)}")
print("=" * 80)

# Initialiser Coqui TTS
print("\n⏳ Initialisation de Coqui TTS (modèle anglais)...")
try:
    tts = TTS(model_name="tts_models/en/ljspeech/tacotron2-DDC", progress_bar=False)
    print("✅ Coqui TTS initialisé")
except Exception as e:
    print(f"❌ Erreur d'initialisation Coqui TTS : {e}")
    print("💡 Essai avec un autre modèle...")
    try:
        tts = TTS(model_name="tts_models/en/ljspeech/fast_pitch", progress_bar=False)
        print("✅ Coqui TTS initialisé (fast_pitch)")
    except Exception as e2:
        print(f"❌ Impossible d'initialiser Coqui TTS : {e2}")
        exit(1)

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
    
    # Construire le texte pour TTS (AVEC LE TITRE)
    title = challenge.get('title', 'Daily Challenge')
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
    print(f"   Titre : {title}")
    print(f"   Fichier : {audio_filename}")
    print(f"   Longueur texte : {len(text_for_tts)} caractères")
    
    try:
        # Générer l'audio avec Coqui TTS
        print(f"   ⏳ Génération audio avec Coqui TTS...")
        temp_file = f"/tmp/{audio_filename}"
        
        tts.tts_to_file(
            text=text_for_tts,
            file_path=temp_file
        )
        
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

