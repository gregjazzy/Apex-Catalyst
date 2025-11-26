#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Extraction de TOUS les 140 défis quotidiens français depuis Supabase
Pour génération TTS (ElevenLabs ou Coqui)

RÈGLES COMPLÈTES :
1. PAS de titre (commence par "Instruction:")
2. PAS de ponctuation avant/après !
3. Nettoyage caractères markdown et spéciaux
4. Conversion = → "égale"
5. Conversion chiffres+X → "X fois" (3X → trois fois)
6. Conversion chiffres seuls en texte
7. MAJUSCULES → minuscules (sauf début de phrase et acronymes)
"""
import json
import re
from supabase import create_client

# Configuration
SUPABASE_URL = "https://wbnhtuktxccnxqqonryg.supabase.co"
SUPABASE_SERVICE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indibmh0dWt0eGNjbnhxcW9ucnlnIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2MjgyMDQ0MiwiZXhwIjoyMDc4Mzk2NDQyfQ.F8QhnMSmdZL4DM8E7pZq7fR6WNkHk5MxVtAMkS8qLL0"

# Dictionnaires de conversion
NUMBERS_FR = {
    '0': 'zéro', '1': 'un', '2': 'deux', '3': 'trois', '4': 'quatre',
    '5': 'cinq', '6': 'six', '7': 'sept', '8': 'huit', '9': 'neuf',
    '10': 'dix', '11': 'onze', '12': 'douze', '13': 'treize', '14': 'quatorze',
    '15': 'quinze', '16': 'seize', '17': 'dix-sept', '18': 'dix-huit', '19': 'dix-neuf',
    '20': 'vingt', '25': 'vingt-cinq', '30': 'trente', '42': 'quarante-deux',
    '100': 'cent', '140': 'cent quarante'
}

# Acronymes à garder en majuscules
ACRONYMS = ['IA', 'AI', 'TTS', 'QCM', 'SMS', 'GPS', 'USB', 'PC', 'TV', 'OK', 'VIP']

def normalize_for_tts(text):
    """
    Normalise le texte pour le TTS avec toutes les règles
    """
    if not text:
        return ""
    
    # 1. Enlever les caractères markdown
    text = text.replace('*', '')
    text = text.replace('•', '')
    text = text.replace('_', '')
    text = text.replace('#', '')
    
    # 2. Normaliser guillemets et apostrophes
    text = text.replace('"', '"').replace('"', '"')
    text = text.replace(''', "'").replace(''', "'")
    text = text.replace('«', '"').replace('»', '"')
    
    # 3. Normaliser autres caractères
    text = text.replace('—', '-').replace('–', '-')
    text = text.replace('…', '...')
    
    # 4. Convertir = en "égale"
    text = text.replace(' = ', ' égale ')
    text = text.replace('=', ' égale ')
    
    # 5. Convertir chiffre+X en "chiffre fois" (ex: 3X → trois fois)
    # Pattern: un ou plusieurs chiffres suivis de X
    def replace_times(match):
        num = match.group(1)
        if num in NUMBERS_FR:
            return f"{NUMBERS_FR[num]} fois"
        return f"{num} fois"
    
    text = re.sub(r'(\d+)X', replace_times, text, flags=re.IGNORECASE)
    
    # 6. Convertir chiffres isolés en texte (quand c'est pertinent)
    # Seulement les chiffres entourés d'espaces ou ponctuation
    def replace_number(match):
        num = match.group(1)
        if num in NUMBERS_FR:
            return f" {NUMBERS_FR[num]} "
        return f" {num} "
    
    # Chiffres isolés (pas dans les dates, heures, etc.)
    text = re.sub(r'\s(\d{1,3})(?=\s|[.,!?:]|$)', replace_number, text)
    
    # 7. Gérer les MAJUSCULES
    # Protéger les acronymes
    protected_words = {}
    for acronym in ACRONYMS:
        if acronym in text:
            placeholder = f"__ACRONYM_{acronym}__"
            protected_words[placeholder] = acronym
            text = text.replace(acronym, placeholder)
    
    # Convertir en lowercase par mots (garder majuscule début de phrase)
    sentences = re.split(r'([.!?:]\s+)', text)
    normalized_sentences = []
    
    for i, part in enumerate(sentences):
        if i % 2 == 0:  # C'est une phrase
            if part:
                # Première lettre en majuscule, reste en minuscule
                words = part.split()
                if words:
                    # Premier mot : majuscule
                    words[0] = words[0][0].upper() + words[0][1:].lower() if len(words[0]) > 1 else words[0].upper()
                    # Autres mots : minuscule (sauf si acronyme protégé)
                    for j in range(1, len(words)):
                        if not any(ph in words[j] for ph in protected_words.keys()):
                            words[j] = words[j].lower()
                part = ' '.join(words)
        normalized_sentences.append(part)
    
    text = ''.join(normalized_sentences)
    
    # Restaurer les acronymes
    for placeholder, acronym in protected_words.items():
        text = text.replace(placeholder, acronym)
    
    # 8. Nettoyer espaces multiples
    text = re.sub(r'\s+', ' ', text)
    
    return text.strip()

def add_punctuation_smartly(text):
    """
    Ajoute un point SEULEMENT si pas déjà de ponctuation finale
    """
    if not text:
        return ""
    text = text.strip()
    if text and text[-1] in ['.', '!', '?', ':', ';']:
        return text
    return text + '.'

# Initialisation
supabase = create_client(SUPABASE_URL, SUPABASE_SERVICE_KEY)

print("📥 EXTRACTION DES 140 DÉFIS QUOTIDIENS FRANÇAIS")
print("=" * 80)
print("✅ Règles appliquées :")
print("   - Pas de titre")
print("   - Commence par 'Instruction:'")
print("   - Pas de ponctuation avant/après !")
print("   - Caractères markdown nettoyés")
print("   - '=' → 'égale'")
print("   - '3X' → 'trois fois'")
print("   - Chiffres → texte")
print("   - MAJUSCULES → minuscules (sauf début/acronymes)")
print("=" * 80 + "\n")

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
print(f"✅ {len(challenges)} défis français extraits\n")

output_data = []
warnings = []

for idx, challenge in enumerate(challenges, 1):
    challenge_id = challenge['id']
    
    # Extraire et normaliser les champs
    instruction = normalize_for_tts(challenge.get('instruction', ''))
    objectif = normalize_for_tts(challenge.get('lecon_strategique', ''))
    conseils = normalize_for_tts(challenge.get('conseil_continuite', ''))
    
    # Construire le texte pour TTS
    parts = []
    if instruction:
        parts.append(f"Instruction: {add_punctuation_smartly(instruction)}")
    if objectif:
        parts.append(f"Objectif: {add_punctuation_smartly(objectif)}")
    if conseils:
        parts.append(f"Conseils: {add_punctuation_smartly(conseils)}")
    
    text_for_tts = " ".join(parts)
    
    # Vérifications
    if '=' in text_for_tts:
        warnings.append(f"⚠️  {challenge_id}: Contient encore '='")
    if re.search(r'\d+X', text_for_tts):
        warnings.append(f"⚠️  {challenge_id}: Contient encore un chiffre+X")
    
    # Nom du fichier audio
    base_id = challenge_id.replace('-FR', '').lower().replace('-', '_')
    audio_filename = f"daily_challenge_{base_id}_fr.mp3"
    
    output_data.append({
        "id": challenge_id,
        "audio_filename": audio_filename,
        "text_for_tts": text_for_tts,
        "character_count": len(text_for_tts)
    })
    
    if idx <= 3:  # Afficher les 3 premiers comme exemple
        print(f"✅ {challenge_id}")
        print(f"   Fichier: {audio_filename}")
        print(f"   Extrait: {text_for_tts[:100]}...")
        print()

if len(challenges) > 3:
    print(f"... et {len(challenges) - 3} autres défis\n")

# Sauvegarder le fichier JSON
output_path = '/Users/gregorymittelette/Documents/Apex-Desktop/texts_all_140_daily_challenges_fr_normalized.json'

with open(output_path, 'w', encoding='utf-8') as f:
    json.dump(output_data, f, indent=2, ensure_ascii=False)

print("=" * 80)
print("✅ FICHIER JSON CRÉÉ")
print("=" * 80)
print(f"📄 Fichier : {output_path}")
print(f"📊 Nombre de défis : {len(output_data)}")

if warnings:
    print(f"\n⚠️  AVERTISSEMENTS ({len(warnings)}) :")
    for warning in warnings[:10]:  # Afficher max 10 warnings
        print(f"   {warning}")
    if len(warnings) > 10:
        print(f"   ... et {len(warnings) - 10} autres avertissements")
else:
    print("\n✅ Aucun avertissement - Tous les textes sont normalisés !")

print("\n💡 Prêt pour génération TTS avec ElevenLabs ou Coqui !")

