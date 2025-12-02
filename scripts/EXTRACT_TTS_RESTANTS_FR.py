#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Extraction des défis Explorer RESTANTS (sans launch_week) pour TTS
"""
import json
import re
from supabase import create_client

SUPABASE_URL = "https://wbnhtuktxccnxqqonryg.supabase.co"
SUPABASE_SERVICE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indibmh0dWt0eGNjbnhxcW9ucnlnIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2MjgyMDQ0MiwiZXhwIjoyMDc4Mzk2NDQyfQ.F8QhnMSmdZL4DM8E7pZq7fR6WNkHk5MxVtAMkS8qLL0"

def clean_text_for_tts(text):
    if not text:
        return ""
    text = text.replace('*', '').replace('•', '').replace('_', '').replace('#', '')
    text = text.replace('"', '"').replace('"', '"')
    text = text.replace(''', "'").replace(''', "'")
    text = text.replace('«', '"').replace('»', '"')
    text = text.replace('—', '-').replace('–', '-').replace('…', '...')
    text = text.replace('→', ', ').replace('←', ', ').replace('↓', ', ').replace('↑', ', ')
    for emoji in ['❌', '✅', '⚠️', '💡', '🎯', '📝', '⭐', '🔥', '✨', '😰', '🎉', '🏃', '✂️', '📊', '🤔', '🔍', '🚀', '💪', '🧠', '🎓', '📚', '🌟', '💼', '🔑', '🛠️', '📈', '💭', '👋', '🤝', '💬', '😊', '🙏', '❤️', '👀', '📞', '✋', '🎤', '🏆', '🎁', '📖', '🔄', '⏰', '🌈', '🎨', '🎵', '🌱', '🍀', '🌍', '🏠', '👨‍👩‍👧‍👦', '👥', '🧩', '🎲', '🧘', '🏋️', '🚴', '🏊', '⚽', '🎮', '📱', '💻', '🖥️', '📺', '🎬', '🎭', '📸', '✏️', '🖊️', '📋', '📌', '🗂️', '📁', '📎', '🔒', '🔓']:
        text = text.replace(emoji, '')
    text = text.replace('!...', '!').replace('...!', '!').replace('?...', '?').replace('...?', '?')
    text = re.sub(r'(\d+)X', r'\1 fois', text)
    text = re.sub(r'(\d+)x', r'\1 fois', text)
    text = text.replace('80/20', 'quatre-vingt vingt')
    text = re.sub(r'(\d+)h(\d+)', r'\1 heures \2', text)
    text = re.sub(r'(\d+)h\b', r'\1 heures', text)
    text = re.sub(r'(\d+) ?min\b', r'\1 minutes', text)
    text = re.sub(r'(\d+) ?sec\b', r'\1 secondes', text)
    mots_feminins = ['personne', 'personnes', 'heure', 'heures', 'minute', 'minutes', 'seconde', 'secondes', 'semaine', 'semaines', 'année', 'années', 'chose', 'choses', 'fois', 'idée', 'idées', 'question', 'questions', 'réponse', 'réponses', 'phrase', 'phrases', 'stratégie', 'stratégies', 'tâche', 'tâches', 'activité', 'activités', 'partie', 'parties', 'option', 'options', 'solution', 'solutions', 'situation', 'situations', 'action', 'actions', 'mission', 'missions', 'décision', 'décisions', 'information', 'informations', 'conversation', 'conversations', 'émotion', 'émotions', 'relation', 'relations', 'équipe', 'équipes', 'erreur', 'erreurs', 'étape', 'étapes', 'règle', 'règles', 'technique', 'techniques', 'méthode', 'méthodes', 'liste', 'listes', 'seule', 'dame', 'femme', 'fille', 'amie']
    for mot in mots_feminins:
        text = re.sub(rf'\b1 {mot}\b', f'une {mot}', text, flags=re.IGNORECASE)
    text = re.sub(r'\b1 ([a-zéèêëàâäùûüôöîïç]+)\b', r'un \1', text)
    text = re.sub(r'\s+', ' ', text)
    return text.strip()

def format_impact_list(impact_data):
    if not impact_data:
        return ""
    if isinstance(impact_data, list):
        impacts = impact_data
    elif isinstance(impact_data, str):
        try:
            impacts = json.loads(impact_data)
        except:
            if impact_data.startswith('{') and impact_data.endswith('}'):
                content = impact_data[1:-1]
                impacts = [s.strip('"') for s in content.split('","')]
            else:
                impacts = [impact_data]
    else:
        return ""
    cleaned = [clean_text_for_tts(i) for i in impacts if i]
    if not cleaned:
        return ""
    ordinals = ["Premièrement", "Deuxièmement", "Troisièmement", "Quatrièmement", "Cinquièmement"]
    formatted_parts = []
    for i, impact in enumerate(cleaned[:5]):
        if i < len(ordinals):
            formatted_parts.append(f"{ordinals[i]}, {impact}")
        else:
            formatted_parts.append(impact)
    return ". ".join(formatted_parts)

def add_punctuation(text):
    if not text:
        return ""
    text = text.strip()
    if text and text[-1] in ['.', '!', '?', ':', ';']:
        return text
    return text + '.'

def process_challenge(challenge):
    challenge_id = challenge['id']
    instruction = clean_text_for_tts(challenge.get('instruction', ''))
    objectif = clean_text_for_tts(challenge.get('lecon_strategique', ''))
    conseils = clean_text_for_tts(challenge.get('conseil_continuite', ''))
    impact = format_impact_list(challenge.get('impact_long_terme'))
    
    parts = []
    if instruction:
        parts.append(f"Instructions. {add_punctuation(instruction)}")
    if objectif:
        parts.append(f"Objectif. {add_punctuation(objectif)}")
    if conseils:
        parts.append(f"Conseils. {add_punctuation(conseils)}")
    if impact:
        parts.append(f"Impact à long terme. {add_punctuation(impact)}")
    
    text_for_tts = " ".join(parts)
    base_id = challenge_id.replace('-FR', '').replace('-EN', '').lower().replace('-', '_')
    audio_filename = f"daily_challenge_{base_id}_complete_fr.mp3"
    
    return {
        "id": challenge_id,
        "titre": challenge.get('titre', ''),
        "theme": challenge.get('theme', ''),
        "audio_filename": audio_filename,
        "text_for_tts": text_for_tts,
        "character_count": len(text_for_tts)
    }

supabase = create_client(SUPABASE_URL, SUPABASE_SERVICE_KEY)

print("=" * 70)
print("📥 EXTRACTION DES DÉFIS EXPLORER RESTANTS (SANS LAUNCH_WEEK)")
print("=" * 70)

# Récupérer TOUS les défis Explorer FR
all_explorers = supabase.table('daily_challenge_templates').select('*').eq('language', 'fr').eq('age_level', 'explorer').order('id').execute()
print(f"\n📊 Total défis Explorer FR : {len(all_explorers.data)}")

# Filtrer ceux SANS launch_week (les restants)
restants = [c for c in all_explorers.data if c.get('launch_week') is None]
print(f"🟡 Explorer RESTANTS (sans launch_week) : {len(restants)} défis")

# Traiter
output = []
for c in restants:
    output.append(process_challenge(c))

# Sauvegarder
output_dir = '/Users/gregorymittelette/Documents/Apex-Desktop/scripts/output'

with open(f'{output_dir}/TTS_RESTANTS_FR.json', 'w', encoding='utf-8') as f:
    json.dump(output, f, indent=2, ensure_ascii=False)

with open(f'{output_dir}/TTS_RESTANTS_FR.txt', 'w', encoding='utf-8') as f:
    f.write("=" * 70 + "\n")
    f.write("DÉFIS EXPLORER RESTANTS POUR TTS - FRANÇAIS\n")
    f.write("(Sans launch_week - non prioritaires)\n")
    f.write("=" * 70 + "\n\n")
    
    for i, item in enumerate(output, 1):
        f.write(f"[{i}] [{item['id']}] {item['titre']}\n")
        f.write(f"Thème: {item['theme']}\n")
        f.write(f"Fichier: {item['audio_filename']}\n")
        f.write(f"Caractères: {item['character_count']}\n")
        f.write("-" * 50 + "\n")
        f.write(item['text_for_tts'] + "\n\n")

# Stats
print("\n" + "=" * 70)
print("✅ FICHIERS CRÉÉS")
print("=" * 70)

total = len(output)
chars = sum(item['character_count'] for item in output)

print(f"\n📄 FRANÇAIS : {total} défis | {chars:,} caractères")
print(f"   → {output_dir}/TTS_RESTANTS_FR.json")
print(f"   → {output_dir}/TTS_RESTANTS_FR.txt")

print("\n✅ Prêt pour génération TTS avec ElevenLabs !")



