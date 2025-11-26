#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Extraction de TOUS les 140 défis quotidiens français depuis Supabase
Pour génération TTS (ElevenLabs ou Coqui)

RÈGLES COMPLÈTES V5 FINALE :
1. PAS de titre (commence par "Instruction:")
2. PAS de ponctuation avant/après !
3. Nettoyage caractères markdown et spéciaux
4. Conversion = → "égale"
5. Conversion chiffres+X → "X fois" (3X → trois fois)
6. Conversion chiffres dans listes (1. → un,) avec points entre éléments
7. Genre des nombres : 1 heure → une heure, 1 semaine → une semaine
8. Ponctuation des listes à puces (• Item → item.)
9. Conversion chiffres isolés en texte
10. TOUTES majuscules → minuscules (y compris IA)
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

# Mots féminins courants (pour la conversion 1 → une)
FEMININE_WORDS = ['heure', 'minute', 'seconde', 'semaine', 'journée', 'année', 'fois', 
                  'chose', 'idée', 'question', 'réponse', 'personne', 'activité']

def normalize_for_tts(text):
    """
    Normalise le texte pour le TTS avec toutes les règles
    """
    if not text:
        return ""
    
    # 0. Remplacer les sauts de ligne par des espaces
    text = text.replace('\n', ' ')
    
    # 1. Enlever les caractères markdown
    text = text.replace('*', '')
    text = text.replace('_', '')
    text = text.replace('#', '')
    
    # 2. Traiter les listes à puces : ajouter un point après chaque élément
    # Pattern: • Item\n• Item → • Item. • Item.
    # Remplacer • suivi de texte par le texte avec point final
    text = re.sub(r'•\s*([^•\n]+)', r'\1. ', text)
    
    # 3. Normaliser guillemets et apostrophes
    text = text.replace('"', '"').replace('"', '"')
    text = text.replace(''', "'").replace(''', "'")
    text = text.replace('«', '"').replace('»', '"')
    
    # 4. Normaliser autres caractères
    text = text.replace('—', '-').replace('–', '-')
    text = text.replace('…', '...')
    
    # 5. Convertir = en "égale"
    text = text.replace(' = ', ' égale ')
    text = text.replace('=', ' égale ')
    
    # 6. Convertir chiffre+X en "chiffre fois" (ex: 3X → trois fois)
    def replace_times(match):
        num = match.group(1)
        if num in NUMBERS_FR:
            return f"{NUMBERS_FR[num]} fois"
        return f"{num} fois"
    
    text = re.sub(r'(\d+)X', replace_times, text, flags=re.IGNORECASE)
    
    # 7. Convertir les listes numérotées (1. 2. 3. → un, deux, trois)
    def replace_list_item(match):
        num = match.group(1)
        num_word = NUMBERS_FR.get(num, num)
        return f"{num_word}, "
    
    text = re.sub(r'(\d+)\.\s+', replace_list_item, text)
    
    # 8. Ajouter des points avant chaque élément de liste (sauf le premier)
    number_words_list = ['un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 
                         'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize', 'vingt', 'trente']
    number_words = '|'.join(number_words_list)
    text = re.sub(rf'(\S) ({number_words}), ', r'\1. \2, ', text)
    
    # 9. Gérer le genre des nombres AVANT conversion : 1 heure → une heure
    # Remplacer "1" suivi d'un mot féminin par "une"
    for fem_word in FEMININE_WORDS:
        text = re.sub(rf'\b1\s+({fem_word})\b', rf'une \1', text, flags=re.IGNORECASE)
    
    # 10. Convertir chiffres isolés en texte (les autres chiffres)
    def replace_number(match):
        num = match.group(1)
        if num in NUMBERS_FR:
            return f" {NUMBERS_FR[num]} "
        return f" {num} "
    
    text = re.sub(r'\s(\d{1,3})(?=\s|[.,!?:]|$)', replace_number, text)
    
    # 11. TOUT EN MINUSCULES
    text = text.lower()
    
    # 12. Remettre la première lettre en majuscule
    if text:
        text = text[0].upper() + text[1:]
    
    # 13. Nettoyer espaces multiples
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

print("📥 EXTRACTION DES 140 DÉFIS QUOTIDIENS FRANÇAIS (V5 FINALE CORRIGÉE)")
print("=" * 80)
print("✅ Règles appliquées :")
print("   - Pas de titre")
print("   - Commence par 'Instruction:'")
print("   - TOUTES majuscules → minuscules (y compris IA)")
print("   - '=' → 'égale'")
print("   - '3X' → 'trois fois'")
print("   - '1. Demande' → 'un, demande.'")
print("   - '1 heure' → 'une heure' (genre féminin)")
print("   - '1 semaine' → 'une semaine' (genre féminin)")
print("   - '• Item' → 'item.' (ponctuation listes à puces)")
print("   - Chiffres isolés → texte")
print("   - Pas de ponctuation avant/après !")
print("   - Caractères markdown nettoyés")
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
    
    # Nom du fichier audio
    base_id = challenge_id.replace('-FR', '').lower().replace('-', '_')
    audio_filename = f"daily_challenge_{base_id}_fr.mp3"
    
    output_data.append({
        "id": challenge_id,
        "audio_filename": audio_filename,
        "text_for_tts": text_for_tts,
        "character_count": len(text_for_tts)
    })
    
    if idx <= 3:
        print(f"✅ {challenge_id}")
        print(f"   {text_for_tts[:120]}...")
        print()

if len(challenges) > 3:
    print(f"... et {len(challenges) - 3} autres défis\n")

# Sauvegarder le fichier JSON
output_path = '/Users/gregorymittelette/Documents/Apex-Desktop/texts_all_140_daily_challenges_fr_CORRECTED.json'

with open(output_path, 'w', encoding='utf-8') as f:
    json.dump(output_data, f, indent=2, ensure_ascii=False)

print("=" * 80)
print("✅ FICHIER JSON FINAL CRÉÉ (V5 - CORRIGÉ)")
print("=" * 80)
print(f"📄 Fichier : {output_path}")
print(f"📊 Nombre de défis : {len(output_data)}")
print(f"\n✅ Toutes les corrections appliquées (genre + ponctuation listes)")
print(f"💡 Prêt pour génération TTS avec ElevenLabs ou Coqui !")

