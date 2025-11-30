#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Extraction PRIORITAIRE des défis pour TTS
Ordre : Leader (tous) → Challenger (tous) → Explorer (prioritaires uniquement)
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
    for emoji in ['❌', '✅', '⚠️', '💡', '🎯', '📝', '⭐', '🔥', '✨', '😰', '🎉', '🏃', '✂️', '📊', '🤔', '🔍', '🚀', '💪', '🧠', '🎓', '📚', '🌟', '💼', '🔑', '🛠️', '📈', '💭']:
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

def format_impact_list(impact_data, lang='fr'):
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
    if lang == 'fr':
        ordinals = ["Premièrement", "Deuxièmement", "Troisièmement", "Quatrièmement", "Cinquièmement"]
    else:
        ordinals = ["First", "Second", "Third", "Fourth", "Fifth"]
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

def process_challenge(challenge, lang='fr'):
    challenge_id = challenge['id']
    instruction = clean_text_for_tts(challenge.get('instruction', ''))
    objectif = clean_text_for_tts(challenge.get('lecon_strategique', ''))
    conseils = clean_text_for_tts(challenge.get('conseil_continuite', ''))
    impact = format_impact_list(challenge.get('impact_long_terme'), lang)
    
    parts = []
    if lang == 'fr':
        if instruction:
            parts.append(f"Instructions. {add_punctuation(instruction)}")
        if objectif:
            parts.append(f"Objectif. {add_punctuation(objectif)}")
        if conseils:
            parts.append(f"Conseils. {add_punctuation(conseils)}")
        if impact:
            parts.append(f"Impact à long terme. {add_punctuation(impact)}")
    else:
        if instruction:
            parts.append(f"Instructions. {add_punctuation(instruction)}")
        if objectif:
            parts.append(f"Objective. {add_punctuation(objectif)}")
        if conseils:
            parts.append(f"Tips. {add_punctuation(conseils)}")
        if impact:
            parts.append(f"Long term impact. {add_punctuation(impact)}")
    
    text_for_tts = " ".join(parts)
    base_id = challenge_id.replace('-FR', '').replace('-EN', '').lower().replace('-', '_')
    suffix = 'fr' if lang == 'fr' else 'en'
    audio_filename = f"daily_challenge_{base_id}_complete_{suffix}.mp3"
    
    return {
        "id": challenge_id,
        "titre": challenge.get('titre', ''),
        "age_level": challenge.get('age_level', ''),
        "theme": challenge.get('theme', ''),
        "launch_week": challenge.get('launch_week'),
        "audio_filename": audio_filename,
        "text_for_tts": text_for_tts,
        "character_count": len(text_for_tts)
    }

supabase = create_client(SUPABASE_URL, SUPABASE_SERVICE_KEY)

print("=" * 70)
print("📥 EXTRACTION PRIORITAIRE POUR TTS")
print("   Ordre : Leader → Challenger → Explorer (prioritaires)")
print("=" * 70)

# 1. TOUS les défis Leader FR
leaders_fr = supabase.table('daily_challenge_templates').select('*').eq('language', 'fr').eq('age_level', 'leader').order('id').execute()
print(f"\n🟣 Leader FR : {len(leaders_fr.data)} défis")

# 2. TOUS les défis Challenger FR
challengers_fr = supabase.table('daily_challenge_templates').select('*').eq('language', 'fr').eq('age_level', 'challenger').order('id').execute()
print(f"🔵 Challenger FR : {len(challengers_fr.data)} défis")

# 3. Explorer prioritaires (avec launch_week) FR
explorers_fr = supabase.table('daily_challenge_templates').select('*').eq('language', 'fr').eq('age_level', 'explorer').not_.is_('launch_week', 'null').order('launch_week').execute()
print(f"🟢 Explorer prioritaires FR : {len(explorers_fr.data)} défis")

# Versions EN
leaders_en = supabase.table('daily_challenge_templates').select('*').eq('language', 'en').eq('age_level', 'leader').order('id').execute()
challengers_en = supabase.table('daily_challenge_templates').select('*').eq('language', 'en').eq('age_level', 'challenger').order('id').execute()
explorers_en = supabase.table('daily_challenge_templates').select('*').eq('language', 'en').eq('age_level', 'explorer').not_.is_('launch_week', 'null').order('launch_week').execute()

print(f"\n🟣 Leader EN : {len(leaders_en.data)} défis")
print(f"🔵 Challenger EN : {len(challengers_en.data)} défis")
print(f"🟢 Explorer prioritaires EN : {len(explorers_en.data)} défis")

# Traiter FR
output_fr = []
for c in leaders_fr.data:
    output_fr.append(process_challenge(c, 'fr'))
for c in challengers_fr.data:
    output_fr.append(process_challenge(c, 'fr'))
for c in explorers_fr.data:
    output_fr.append(process_challenge(c, 'fr'))

# Traiter EN
output_en = []
for c in leaders_en.data:
    output_en.append(process_challenge(c, 'en'))
for c in challengers_en.data:
    output_en.append(process_challenge(c, 'en'))
for c in explorers_en.data:
    output_en.append(process_challenge(c, 'en'))

# Sauvegarder
output_dir = '/Users/gregorymittelette/Documents/Apex-Desktop/scripts/output'

with open(f'{output_dir}/TTS_PRIORITAIRE_FR.json', 'w', encoding='utf-8') as f:
    json.dump(output_fr, f, indent=2, ensure_ascii=False)

with open(f'{output_dir}/TTS_PRIORITAIRE_EN.json', 'w', encoding='utf-8') as f:
    json.dump(output_en, f, indent=2, ensure_ascii=False)

# Fichier texte lisible
with open(f'{output_dir}/TTS_PRIORITAIRE_FR.txt', 'w', encoding='utf-8') as f:
    f.write("=" * 70 + "\n")
    f.write("DÉFIS PRIORITAIRES POUR TTS - FRANÇAIS\n")
    f.write("Ordre : Leader → Challenger → Explorer (prioritaires)\n")
    f.write("=" * 70 + "\n\n")
    
    current_level = None
    for i, item in enumerate(output_fr, 1):
        if item['age_level'] != current_level:
            current_level = item['age_level']
            f.write("\n" + "=" * 70 + "\n")
            f.write(f">>> {current_level.upper()} <<<\n")
            f.write("=" * 70 + "\n\n")
        
        f.write(f"[{i}] [{item['id']}] {item['titre']}\n")
        f.write(f"Fichier: {item['audio_filename']}\n")
        f.write(f"Caractères: {item['character_count']}\n")
        f.write("-" * 50 + "\n")
        f.write(item['text_for_tts'] + "\n\n")

with open(f'{output_dir}/TTS_PRIORITAIRE_EN.txt', 'w', encoding='utf-8') as f:
    f.write("=" * 70 + "\n")
    f.write("PRIORITY CHALLENGES FOR TTS - ENGLISH\n")
    f.write("Order: Leader → Challenger → Explorer (priority)\n")
    f.write("=" * 70 + "\n\n")
    
    current_level = None
    for i, item in enumerate(output_en, 1):
        if item['age_level'] != current_level:
            current_level = item['age_level']
            f.write("\n" + "=" * 70 + "\n")
            f.write(f">>> {current_level.upper()} <<<\n")
            f.write("=" * 70 + "\n\n")
        
        f.write(f"[{i}] [{item['id']}] {item['titre']}\n")
        f.write(f"File: {item['audio_filename']}\n")
        f.write(f"Characters: {item['character_count']}\n")
        f.write("-" * 50 + "\n")
        f.write(item['text_for_tts'] + "\n\n")

# Stats
print("\n" + "=" * 70)
print("✅ FICHIERS CRÉÉS")
print("=" * 70)

total_fr = len(output_fr)
total_en = len(output_en)
chars_fr = sum(item['character_count'] for item in output_fr)
chars_en = sum(item['character_count'] for item in output_en)

print(f"\n📄 FRANÇAIS : {total_fr} défis | {chars_fr:,} caractères")
print(f"   → {output_dir}/TTS_PRIORITAIRE_FR.json")
print(f"   → {output_dir}/TTS_PRIORITAIRE_FR.txt")

print(f"\n📄 ANGLAIS : {total_en} défis | {chars_en:,} caractères")
print(f"   → {output_dir}/TTS_PRIORITAIRE_EN.json")
print(f"   → {output_dir}/TTS_PRIORITAIRE_EN.txt")

print("\n📊 ORDRE DE PRIORITÉ :")
print(f"   1. Leader      : {len(leaders_fr.data)} FR / {len(leaders_en.data)} EN")
print(f"   2. Challenger  : {len(challengers_fr.data)} FR / {len(challengers_en.data)} EN")
print(f"   3. Explorer    : {len(explorers_fr.data)} FR / {len(explorers_en.data)} EN")

print("\n✅ Prêt pour génération TTS avec ElevenLabs !")

