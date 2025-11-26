#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Extraction des textes ANGLAIS pour les 12 défis modifiés
Format JSON pour transfert manuel vers Coqui
"""
import json
from supabase import create_client

# Configuration
SUPABASE_URL = "https://wbnhtuktxccnxqqonryg.supabase.co"
SUPABASE_SERVICE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indibmh0dWt0eGNjbnhxcW9ucnlnIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2MjgyMDQ0MiwiZXhwIjoyMDc4Mzk2NDQyfQ.F8QhnMSmdZL4DM8E7pZq7fR6WNkHk5MxVtAMkS8qLL0"

# IDs des défis modifiés (version anglaise)
MODIFIED_IDS_EN = [
    'AI-01-EN',
    'AI-13-EN',
    'CONC-01-EN',
    'CONC-02-EN',
    'CONC-04-EN',
    'CONF-03-EN',
    'CONF-10-EN',
    'DIV-02-EN',
    'DIV-08-EN',
    'DIV-12-EN',
    'DIV-15-EN',
    'ORG-01-EN',
]

# Initialisation
supabase = create_client(SUPABASE_URL, SUPABASE_SERVICE_KEY)

print("📥 EXTRACTION DES TEXTES ANGLAIS POUR LES 12 DÉFIS MODIFIÉS")
print("=" * 80)

# Extraire les défis depuis Supabase
response = supabase.table('daily_challenge_templates').select('*').in_('id', MODIFIED_IDS_EN).execute()

if not response.data:
    print("❌ Aucun défi trouvé")
    exit(1)

challenges = sorted(response.data, key=lambda x: x['id'])
print(f"✅ {len(challenges)} défis extraits")

# Créer le fichier JSON
output_data = []

for challenge in challenges:
    challenge_id = challenge['id']
    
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
    
    # Nom du fichier audio (similaire aux autres)
    base_id = challenge_id.replace('-EN', '').lower().replace('-', '_')
    audio_filename = f"daily_challenge_{base_id}_en.mp3"
    
    output_data.append({
        "id": challenge_id,
        "audio_filename": audio_filename,
        "title": title,
        "text_for_tts": text_for_tts,
        "character_count": len(text_for_tts)
    })
    
    print(f"✅ {challenge_id} → {audio_filename}")

# Sauvegarder le fichier JSON
output_path = '/Users/gregorymittelette/Documents/Apex-Desktop/texts_daily_challenges_modified_en.json'

with open(output_path, 'w', encoding='utf-8') as f:
    json.dump(output_data, f, indent=2, ensure_ascii=False)

print("\n" + "=" * 80)
print("✅ FICHIER JSON CRÉÉ")
print("=" * 80)
print(f"📄 Fichier : {output_path}")
print(f"📊 Nombre de défis : {len(output_data)}")
print(f"\n💡 Vous pouvez maintenant transférer ce fichier vers votre système Coqui")
print("   pour générer les audios avec les noms de fichiers corrects.")

