#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Extraction de TOUS les défis quotidiens français depuis Supabase
Pour génération TTS avec Coqui
Règles appliquées :
1. PAS de titre (commence par "Instruction:")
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
    
    # Emojis de statut (problématiques car lus comme "croix rouge", "coche verte")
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
    
    # === NOMBRES ET UNITÉS ===
    
    # Multiplicateurs (3X → 3 fois)
    text = re.sub(r'(\d+)X', r'\1 fois', text)
    text = re.sub(r'(\d+)x', r'\1 fois', text)
    
    # Fractions (80/20 → 80 20)
    text = text.replace('80/20', 'quatre-vingt vingt')
    
    # Heures (14h → 14 heures, 15h30 → 15 heures 30)
    text = re.sub(r'(\d+)h(\d+)', r'\1 heures \2', text)
    text = re.sub(r'(\d+)h\b', r'\1 heures', text)
    
    # Minutes (30 min → 30 minutes)
    text = re.sub(r'(\d+) ?min\b', r'\1 minutes', text)
    
    # Secondes (30 sec → 30 secondes)
    text = re.sub(r'(\d+) ?sec\b', r'\1 secondes', text)
    
    # === ACCORD MASCULIN/FÉMININ POUR "1" ===
    
    # Liste des mots féminins courants (1 → une)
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
    
    # Remplacer "1 [mot_féminin]" par "une [mot_féminin]"
    for mot in mots_feminins:
        text = re.sub(rf'\b1 {mot}\b', f'une {mot}', text, flags=re.IGNORECASE)
    
    # Remplacer "1 [autre_mot]" par "un [mot]" (masculin par défaut)
    # On fait ça APRÈS les féminins pour ne pas écraser
    text = re.sub(r'\b1 ([a-zéèêëàâäùûüôöîïç]+)\b', r'un \1', text)
    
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

print("📥 EXTRACTION DE TOUS LES DÉFIS QUOTIDIENS FRANÇAIS")
print("=" * 80)

# Extraire tous les défis français
response = supabase.table('daily_challenge_templates')\
    .select('*')\
    .like('id', '%-FR')\
    .order('id')\
    .execute()

if not response.data:
    print("❌ Aucun défi trouvé")
    exit(1)

challenges = response.data
print(f"✅ {len(challenges)} défis français extraits")

# Créer le fichier JSON pour TTS
output_data = []

for challenge in challenges:
    challenge_id = challenge['id']
    
    # Extraire les champs (sans le titre !)
    instruction = clean_text_for_tts(challenge.get('instruction', ''))
    objectif = clean_text_for_tts(challenge.get('lecon_strategique', ''))
    conseils = clean_text_for_tts(challenge.get('conseil_continuite', ''))
    
    # Construire le texte pour TTS
    # Format: Instruction: [...]. Objectif: [...]. Conseils: [...]
    # IMPORTANT: Ajouter ponctuation intelligemment (pas après !)
    
    parts = []
    
    if instruction:
        parts.append(f"Instruction: {add_punctuation_smartly(instruction)}")
    
    if objectif:
        parts.append(f"Objectif: {add_punctuation_smartly(objectif)}")
    
    if conseils:
        parts.append(f"Conseils: {add_punctuation_smartly(conseils)}")
    
    text_for_tts = " ".join(parts)
    
    # Nom du fichier audio
    base_id = challenge_id.replace('-FR', '').lower().replace('-', '_')
    audio_filename = f"daily_challenge_{base_id}_fr.mp3"
    
    output_data.append({
        "id": challenge_id,
        "audio_filename": audio_filename,
        "text_for_tts": text_for_tts,
        "character_count": len(text_for_tts)
    })
    
    print(f"✅ {challenge_id} → {audio_filename}")

# Sauvegarder le fichier JSON
output_path = '/Users/gregorymittelette/Documents/Apex-Desktop/texts_all_daily_challenges_fr.json'

with open(output_path, 'w', encoding='utf-8') as f:
    json.dump(output_data, f, indent=2, ensure_ascii=False)

print("\n" + "=" * 80)
print("✅ FICHIER JSON CRÉÉ")
print("=" * 80)
print(f"📄 Fichier : {output_path}")
print(f"📊 Nombre de défis : {len(output_data)}")
print(f"\n✅ Règles appliquées :")
print(f"   - ❌ Pas de titre dans l'audio")
print(f"   - ✅ Commence par 'Instruction:'")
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

