#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Extraction de TOUS les défis hebdomadaires pour TTS - VERSION COMPLÈTE
Inclut : Instruction + Objectif + Conseils + Impact à long terme
"""
import json
import re
from supabase import create_client

# Configuration
SUPABASE_URL = "https://wbnhtuktxccnxqqonryg.supabase.co"
SUPABASE_SERVICE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indibmh0dWt0eGNjbnhxcW9ucnlnIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2MjgyMDQ0MiwiZXhwIjoyMDc4Mzk2NDQyfQ.F8QhnMSmdZL4DM8E7pZq7fR6WNkHk5MxVtAMkS8qLL0"

def clean_text_for_tts(text):
    """
    Nettoie le texte pour le TTS
    """
    if not text:
        return ""
    
    # Enlever les caractères markdown
    text = text.replace('*', '')
    text = text.replace('•', '')
    text = text.replace('_', '')
    text = text.replace('#', '')
    
    # Normaliser les guillemets et apostrophes
    text = text.replace('"', '"').replace('"', '"')
    text = text.replace(''', "'").replace(''', "'")
    text = text.replace('«', '"').replace('»', '"')
    
    # Normaliser autres caractères spéciaux
    text = text.replace('—', '-')
    text = text.replace('–', '-')
    text = text.replace('…', '...')
    
    # Flèches → texte naturel
    text = text.replace('→', ', ')
    text = text.replace('←', ', ')
    text = text.replace('↓', ', ')
    text = text.replace('↑', ', ')
    
    # Emojis problématiques
    emojis_to_remove = ['❌', '✅', '⚠️', '💡', '🎯', '📝', '⭐', '🔥', '✨', 
                        '😰', '🎉', '🏃', '✂️', '📊', '🤔', '🔍', '🚀', '💪',
                        '🧠', '🎓', '📚', '🌟', '💼', '🔑', '🛠️', '📈', '💭']
    for emoji in emojis_to_remove:
        text = text.replace(emoji, '')
    
    # Combinaisons problématiques
    text = text.replace('!...', '!')
    text = text.replace('...!', '!')
    text = text.replace('?...', '?')
    text = text.replace('...?', '?')
    
    # Multiplicateurs (3X → 3 fois)
    text = re.sub(r'(\d+)X', r'\1 fois', text)
    text = re.sub(r'(\d+)x', r'\1 fois', text)
    
    # Fractions
    text = text.replace('80/20', 'quatre-vingt vingt')
    
    # Heures
    text = re.sub(r'(\d+)h(\d+)', r'\1 heures \2', text)
    text = re.sub(r'(\d+)h\b', r'\1 heures', text)
    
    # Minutes/Secondes
    text = re.sub(r'(\d+) ?min\b', r'\1 minutes', text)
    text = re.sub(r'(\d+) ?sec\b', r'\1 secondes', text)
    
    # Accord masculin/féminin pour "1"
    mots_feminins = [
        'personne', 'personnes', 'heure', 'heures', 'minute', 'minutes',
        'seconde', 'secondes', 'semaine', 'semaines', 'année', 'années',
        'chose', 'choses', 'fois', 'idée', 'idées', 'question', 'questions',
        'réponse', 'réponses', 'phrase', 'phrases', 'stratégie', 'stratégies',
        'tâche', 'tâches', 'activité', 'activités', 'partie', 'parties',
        'option', 'options', 'solution', 'solutions', 'situation', 'situations',
        'action', 'actions', 'mission', 'missions', 'décision', 'décisions',
        'information', 'informations', 'conversation', 'conversations',
        'émotion', 'émotions', 'relation', 'relations', 'équipe', 'équipes',
        'erreur', 'erreurs', 'étape', 'étapes', 'règle', 'règles',
        'technique', 'techniques', 'méthode', 'méthodes', 'liste', 'listes',
        'seule', 'dame', 'femme', 'fille', 'amie'
    ]
    
    for mot in mots_feminins:
        text = re.sub(rf'\b1 {mot}\b', f'une {mot}', text, flags=re.IGNORECASE)
    
    text = re.sub(r'\b1 ([a-zéèêëàâäùûüôöîïç]+)\b', r'un \1', text)
    
    # Enlever double espaces
    text = re.sub(r'\s+', ' ', text)
    
    return text.strip()

def format_impact_list(impact_data):
    """
    Formate la liste d'impacts pour le TTS
    """
    if not impact_data:
        return ""
    
    # Si c'est déjà une liste Python
    if isinstance(impact_data, list):
        impacts = impact_data
    # Si c'est une string JSON array
    elif isinstance(impact_data, str):
        try:
            impacts = json.loads(impact_data)
        except:
            # Format PostgreSQL array {"item1","item2"}
            if impact_data.startswith('{') and impact_data.endswith('}'):
                content = impact_data[1:-1]
                impacts = [s.strip('"') for s in content.split('","')]
            else:
                impacts = [impact_data]
    else:
        return ""
    
    # Nettoyer chaque impact
    cleaned = [clean_text_for_tts(i) for i in impacts if i]
    
    if not cleaned:
        return ""
    
    # Formater avec "Premièrement", "Deuxièmement", etc.
    ordinals = ["Premièrement", "Deuxièmement", "Troisièmement", "Quatrièmement", "Cinquièmement"]
    
    formatted_parts = []
    for i, impact in enumerate(cleaned[:5]):
        if i < len(ordinals):
            formatted_parts.append(f"{ordinals[i]}, {impact}")
        else:
            formatted_parts.append(impact)
    
    return ". ".join(formatted_parts)

def add_punctuation_smartly(text):
    """
    Ajoute un point si le texte ne finit pas par une ponctuation
    """
    if not text:
        return ""
    
    text = text.strip()
    
    if text and text[-1] in ['.', '!', '?', ':', ';']:
        return text
    
    return text + '.'

# Initialisation
supabase = create_client(SUPABASE_URL, SUPABASE_SERVICE_KEY)

print("📥 EXTRACTION COMPLÈTE DES DÉFIS HEBDOMADAIRES POUR TTS")
print("=" * 80)
print("✅ Inclut : Instruction + Objectif + Conseils + Impact à long terme")
print("=" * 80)

# Extraire tous les défis français (basé sur la colonne language, pas le suffixe ID)
response_fr = supabase.table('daily_challenge_templates')\
    .select('*')\
    .eq('language', 'fr')\
    .order('id')\
    .execute()

# Extraire tous les défis anglais
response_en = supabase.table('daily_challenge_templates')\
    .select('*')\
    .eq('language', 'en')\
    .order('id')\
    .execute()

print(f"\n📊 Défis trouvés :")
print(f"   - Français : {len(response_fr.data or [])}")
print(f"   - Anglais  : {len(response_en.data or [])}")

# Traiter les défis français
output_fr = []

for challenge in (response_fr.data or []):
    challenge_id = challenge['id']
    
    # Extraire les champs
    instruction = clean_text_for_tts(challenge.get('instruction', ''))
    objectif = clean_text_for_tts(challenge.get('lecon_strategique', ''))
    conseils = clean_text_for_tts(challenge.get('conseil_continuite', ''))
    impact = format_impact_list(challenge.get('impact_long_terme'))
    
    # Construire le texte complet pour TTS
    parts = []
    
    if instruction:
        parts.append(f"Instructions. {add_punctuation_smartly(instruction)}")
    
    if objectif:
        parts.append(f"Objectif. {add_punctuation_smartly(objectif)}")
    
    if conseils:
        parts.append(f"Conseils. {add_punctuation_smartly(conseils)}")
    
    if impact:
        parts.append(f"Impact à long terme. {add_punctuation_smartly(impact)}")
    
    text_for_tts = " ".join(parts)
    
    # Nom du fichier audio
    base_id = challenge_id.replace('-FR', '').lower().replace('-', '_')
    audio_filename = f"daily_challenge_{base_id}_complete_fr.mp3"
    
    output_fr.append({
        "id": challenge_id,
        "titre": challenge.get('titre', ''),
        "age_level": challenge.get('age_level', 'explorer'),
        "theme": challenge.get('theme', ''),
        "audio_filename": audio_filename,
        "text_for_tts": text_for_tts,
        "character_count": len(text_for_tts),
        "sections": {
            "instruction": instruction,
            "objectif": objectif,
            "conseils": conseils,
            "impact": impact
        }
    })

# Traiter les défis anglais
output_en = []

for challenge in (response_en.data or []):
    challenge_id = challenge['id']
    
    # Extraire les champs
    instruction = clean_text_for_tts(challenge.get('instruction', ''))
    objectif = clean_text_for_tts(challenge.get('lecon_strategique', ''))
    conseils = clean_text_for_tts(challenge.get('conseil_continuite', ''))
    impact_raw = challenge.get('impact_long_terme')
    
    # Pour l'anglais, formater différemment
    if impact_raw:
        if isinstance(impact_raw, list):
            impacts = impact_raw
        elif isinstance(impact_raw, str):
            try:
                impacts = json.loads(impact_raw)
            except:
                if impact_raw.startswith('{') and impact_raw.endswith('}'):
                    content = impact_raw[1:-1]
                    impacts = [s.strip('"') for s in content.split('","')]
                else:
                    impacts = [impact_raw]
        else:
            impacts = []
        
        ordinals_en = ["First", "Second", "Third", "Fourth", "Fifth"]
        impact_parts = []
        for i, imp in enumerate(impacts[:5]):
            cleaned = clean_text_for_tts(imp)
            if cleaned:
                if i < len(ordinals_en):
                    impact_parts.append(f"{ordinals_en[i]}, {cleaned}")
                else:
                    impact_parts.append(cleaned)
        impact = ". ".join(impact_parts)
    else:
        impact = ""
    
    # Construire le texte complet pour TTS
    parts = []
    
    if instruction:
        parts.append(f"Instructions. {add_punctuation_smartly(instruction)}")
    
    if objectif:
        parts.append(f"Objective. {add_punctuation_smartly(objectif)}")
    
    if conseils:
        parts.append(f"Tips. {add_punctuation_smartly(conseils)}")
    
    if impact:
        parts.append(f"Long term impact. {add_punctuation_smartly(impact)}")
    
    text_for_tts = " ".join(parts)
    
    # Nom du fichier audio
    base_id = challenge_id.replace('-EN', '').lower().replace('-', '_')
    audio_filename = f"daily_challenge_{base_id}_complete_en.mp3"
    
    output_en.append({
        "id": challenge_id,
        "titre": challenge.get('titre', ''),
        "age_level": challenge.get('age_level', 'explorer'),
        "theme": challenge.get('theme', ''),
        "audio_filename": audio_filename,
        "text_for_tts": text_for_tts,
        "character_count": len(text_for_tts),
        "sections": {
            "instruction": instruction,
            "objective": objectif,
            "tips": conseils,
            "impact": impact
        }
    })

# Sauvegarder les fichiers
output_dir = '/Users/gregorymittelette/Documents/Apex-Desktop/scripts/output'

# JSON Français
with open(f'{output_dir}/DEFIS_HEBDO_TTS_FR.json', 'w', encoding='utf-8') as f:
    json.dump(output_fr, f, indent=2, ensure_ascii=False)

# JSON Anglais
with open(f'{output_dir}/DEFIS_HEBDO_TTS_EN.json', 'w', encoding='utf-8') as f:
    json.dump(output_en, f, indent=2, ensure_ascii=False)

# Fichier texte lisible Français
with open(f'{output_dir}/DEFIS_HEBDO_TTS_FR.txt', 'w', encoding='utf-8') as f:
    f.write("=" * 80 + "\n")
    f.write("DÉFIS HEBDOMADAIRES - TEXTES POUR TTS (FRANÇAIS)\n")
    f.write("=" * 80 + "\n\n")
    
    for item in output_fr:
        f.write(f"[{item['id']}] {item['titre']}\n")
        f.write(f"Niveau: {item['age_level']} | Thème: {item['theme']}\n")
        f.write(f"Fichier: {item['audio_filename']}\n")
        f.write(f"Caractères: {item['character_count']}\n")
        f.write("-" * 60 + "\n")
        f.write(item['text_for_tts'] + "\n")
        f.write("\n" + "=" * 80 + "\n\n")

# Fichier texte lisible Anglais
with open(f'{output_dir}/DEFIS_HEBDO_TTS_EN.txt', 'w', encoding='utf-8') as f:
    f.write("=" * 80 + "\n")
    f.write("WEEKLY CHALLENGES - TEXTS FOR TTS (ENGLISH)\n")
    f.write("=" * 80 + "\n\n")
    
    for item in output_en:
        f.write(f"[{item['id']}] {item['titre']}\n")
        f.write(f"Level: {item['age_level']} | Theme: {item['theme']}\n")
        f.write(f"File: {item['audio_filename']}\n")
        f.write(f"Characters: {item['character_count']}\n")
        f.write("-" * 60 + "\n")
        f.write(item['text_for_tts'] + "\n")
        f.write("\n" + "=" * 80 + "\n\n")

# Statistiques
print("\n" + "=" * 80)
print("✅ FICHIERS CRÉÉS")
print("=" * 80)

print(f"\n📄 FRANÇAIS :")
print(f"   - JSON : {output_dir}/DEFIS_HEBDO_TTS_FR.json")
print(f"   - TXT  : {output_dir}/DEFIS_HEBDO_TTS_FR.txt")
print(f"   - Nombre : {len(output_fr)} défis")

total_chars_fr = sum(item['character_count'] for item in output_fr)
print(f"   - Caractères totaux : {total_chars_fr:,}")

print(f"\n📄 ANGLAIS :")
print(f"   - JSON : {output_dir}/DEFIS_HEBDO_TTS_EN.json")
print(f"   - TXT  : {output_dir}/DEFIS_HEBDO_TTS_EN.txt")
print(f"   - Nombre : {len(output_en)} défis")

total_chars_en = sum(item['character_count'] for item in output_en)
print(f"   - Caractères totaux : {total_chars_en:,}")

# Répartition par niveau
print(f"\n📊 RÉPARTITION PAR NIVEAU :")
for lang, data in [("FR", output_fr), ("EN", output_en)]:
    levels = {}
    for item in data:
        level = item['age_level'] or 'non défini'
        levels[level] = levels.get(level, 0) + 1
    print(f"   {lang}: {levels}")

# Afficher un exemple avec toutes les sections
if output_fr:
    print(f"\n📋 EXEMPLE COMPLET (premier défi FR) :")
    ex = output_fr[0]
    print(f"   ID: {ex['id']}")
    print(f"   Titre: {ex['titre']}")
    print(f"   Niveau: {ex['age_level']}")
    print(f"   Fichier: {ex['audio_filename']}")
    print(f"   Longueur: {ex['character_count']} caractères")
    print(f"\n   TEXTE TTS :")
    # Afficher le texte découpé proprement
    text = ex['text_for_tts']
    if len(text) > 300:
        print(f"   {text[:300]}...")
    else:
        print(f"   {text}")

print("\n✅ Prêt pour génération TTS avec ElevenLabs !")

