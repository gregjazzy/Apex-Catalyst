#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Extraction de TOUS les défis quotidiens anglais depuis Supabase
Pour génération TTS avec Coqui
Règles appliquées :
1. PAS de titre (commence par "Instructions:")
2. PAS de ponctuation avant/après !
3. Nettoyage des caractères markdown et spéciaux
"""
import json
import re
from supabase import create_client

# Configuration
SUPABASE_URL = "https://wbnhtuktxccnxqqonryg.supabase.co"
SUPABASE_SERVICE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indibmh0dWt0eGNjbnhxcW9ucnlnIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2MjgyMDQ0MiwiZXhwIjoyMDc4Mzk2NDQyfQ.F8QhnMSmdZL4DM8E7pZq7fR6WNkHk5MxVtAMkS8qLL0"

def clean_text_for_tts(text):
    """
    Nettoie le texte pour le TTS en enlevant les caractères problématiques
    """
    if not text:
        return ""
    
    # Enlever les caractères markdown
    text = text.replace('*', '')  # Astérisques
    text = text.replace('•', '')  # Bullet points
    text = text.replace('_', '')  # Underscores
    text = text.replace('#', '')  # Hash
    
    # Normaliser les guillemets et apostrophes
    text = text.replace('"', '"').replace('"', '"')  # Guillemets courbes → droits
    text = text.replace(''', "'").replace(''', "'")  # Apostrophes courbes → droites
    text = text.replace('«', '"').replace('»', '"')  # Guillemets français → droits
    
    # Normaliser autres caractères spéciaux
    text = text.replace('—', '-')  # Tiret long
    text = text.replace('–', '-')  # Tiret moyen
    text = text.replace('…', '...')  # Points de suspension
    
    # === NOUVEAUX NETTOYAGES TTS ===
    
    # Flèches → texte naturel
    text = text.replace('→', ', ')
    text = text.replace('←', ', ')
    text = text.replace('↓', ', ')
    text = text.replace('↑', ', ')
    
    # Emojis de statut (problématiques car lus comme "red cross", "green check")
    text = text.replace('❌', '')
    text = text.replace('✅', '')
    text = text.replace('⚠️', '')
    
    # Emojis décoratifs (supprimer pour audio propre)
    text = text.replace('💡', '')
    text = text.replace('🎯', '')
    text = text.replace('📝', '')
    text = text.replace('⭐', '')
    text = text.replace('🔥', '')
    text = text.replace('✨', '')
    text = text.replace('😰', '')
    text = text.replace('🎉', '')
    text = text.replace('🏃', '')
    text = text.replace('✂️', '')
    text = text.replace('📊', '')
    text = text.replace('🤔', '')
    text = text.replace('🔍', '')
    
    # Combinaisons problématiques
    text = text.replace('!...', '!')
    text = text.replace('...!', '!')
    text = text.replace('?...', '?')
    text = text.replace('...?', '?')
    
    # === NUMBERS AND UNITS ===
    
    # Multipliers (3X → 3 times)
    text = re.sub(r'(\d+)X', r'\1 times', text)
    text = re.sub(r'(\d+)x', r'\1 times', text)
    
    # Fractions (80/20 → 80 20)
    text = text.replace('80/20', 'eighty twenty')
    
    # Hours (14h → 14 hours, but also handle PM format)
    text = re.sub(r'(\d+)h(\d+)', r'\1 hours \2', text)
    text = re.sub(r'(\d+)h\b', r'\1 hours', text)
    
    # Minutes (30 min → 30 minutes)
    text = re.sub(r'(\d+) ?min\b', r'\1 minutes', text)
    
    # Seconds (30 sec → 30 seconds)
    text = re.sub(r'(\d+) ?sec\b', r'\1 seconds', text)
    
    # === "1" → "one" or "a/an" ===
    
    # Words that sound better with "a/an" instead of "one"
    # "1 person" → "one person" (for counting)
    # But in English, TTS usually handles "1" well, so we just convert to "one"
    
    # Words starting with vowel sounds → "an"
    vowel_words = [
        'hour', 'hours', 'idea', 'ideas', 'option', 'options',
        'activity', 'activities', 'action', 'actions', 'emotion', 'emotions',
        'error', 'errors', 'example', 'examples', 'expert', 'experts'
    ]
    
    # Replace "1 [vowel_word]" with "one [word]"
    for mot in vowel_words:
        text = re.sub(rf'\b1 {mot}\b', f'one {mot}', text, flags=re.IGNORECASE)
    
    # Replace other "1 [word]" with "one [word]"
    text = re.sub(r'\b1 ([a-zA-Z]+)\b', r'one \1', text)
    
    # Enlever double espaces
    text = re.sub(r'\s+', ' ', text)
    
    return text.strip()

def add_punctuation_smartly(text):
    """
    Ajoute un point à la fin SEULEMENT si le texte ne finit pas déjà par une ponctuation
    """
    if not text:
        return ""
    
    text = text.strip()
    
    # Si le texte finit déjà par une ponctuation, ne rien ajouter
    if text and text[-1] in ['.', '!', '?', ':', ';']:
        return text
    
    # Sinon, ajouter un point
    return text + '.'

# Initialisation
supabase = create_client(SUPABASE_URL, SUPABASE_SERVICE_KEY)

print("📥 EXTRACTION DE TOUS LES DÉFIS QUOTIDIENS ANGLAIS")
print("=" * 80)

# Extraire tous les défis anglais
response = supabase.table('daily_challenge_templates')\
    .select('*')\
    .like('id', '%-EN')\
    .order('id')\
    .execute()

if not response.data:
    print("❌ Aucun défi trouvé")
    exit(1)

challenges = response.data
print(f"✅ {len(challenges)} défis anglais extraits")

# Créer le fichier JSON pour TTS
output_data = []

for challenge in challenges:
    challenge_id = challenge['id']
    
    # Extraire les champs (sans le titre !)
    instruction = clean_text_for_tts(challenge.get('instruction', ''))
    goal = clean_text_for_tts(challenge.get('lecon_strategique', ''))
    tips = clean_text_for_tts(challenge.get('conseil_continuite', ''))
    
    # Construire le texte pour TTS
    # Format: Instructions: [...]. Goal: [...]. Tips: [...]
    # IMPORTANT: Ajouter ponctuation intelligemment (pas après !)
    
    parts = []
    
    if instruction:
        parts.append(f"Instructions: {add_punctuation_smartly(instruction)}")
    
    if goal:
        parts.append(f"Goal: {add_punctuation_smartly(goal)}")
    
    if tips:
        parts.append(f"Tips: {add_punctuation_smartly(tips)}")
    
    text_for_tts = " ".join(parts)
    
    # Nom du fichier audio
    base_id = challenge_id.replace('-EN', '').lower().replace('-', '_')
    audio_filename = f"daily_challenge_{base_id}_en.mp3"
    
    output_data.append({
        "id": challenge_id,
        "audio_filename": audio_filename,
        "text_for_tts": text_for_tts,
        "character_count": len(text_for_tts)
    })
    
    print(f"✅ {challenge_id} → {audio_filename}")

# Sauvegarder le fichier JSON
output_path = '/Users/gregorymittelette/Documents/Apex-Desktop/texts_all_daily_challenges_en.json'

with open(output_path, 'w', encoding='utf-8') as f:
    json.dump(output_data, f, indent=2, ensure_ascii=False)

print("\n" + "=" * 80)
print("✅ FICHIER JSON CRÉÉ")
print("=" * 80)
print(f"📄 Fichier : {output_path}")
print(f"📊 Nombre de défis : {len(output_data)}")
print(f"\n✅ Règles appliquées :")
print(f"   - ❌ Pas de titre dans l'audio")
print(f"   - ✅ Commence par 'Instructions:'")
print(f"   - ❌ Pas de ponctuation avant/après '!'")
print(f"   - ✅ Caractères markdown et spéciaux nettoyés")
print(f"\n💡 Prêt pour génération TTS avec Coqui !")

# Afficher un exemple
if output_data:
    print(f"\n📋 EXEMPLE (premier défi) :")
    print(f"   ID: {output_data[0]['id']}")
    print(f"   Fichier: {output_data[0]['audio_filename']}")
    print(f"   Texte: {output_data[0]['text_for_tts'][:150]}...")
    print(f"   Longueur: {output_data[0]['character_count']} caractères")

