#!/usr/bin/env python3
"""
Extraction des 140 défis quotidiens EN avec normalisation pour TTS
Règles complètes pour l'anglais :
- Pas de ponctuation avant/après ! ou ?
- Listes : 1. → "one,", 2. → "two," avec points entre items
- = → "equals"
- 3X → "three times"
- Chiffres isolés → texte (12 → twelve)
- Enlever markdown (*, •, _, #)
- Normaliser guillemets, tirets, ellipses
- Ponctuation des listes à puces (• Item → item.)
- Commencer à "Instruction"
"""
import json
import os
import re
from supabase import create_client, Client

# Initialize Supabase
SUPABASE_URL = os.environ.get("SUPABASE_URL")
SUPABASE_KEY = os.environ.get("SUPABASE_SERVICE_KEY")
supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)

# Dictionnaire de conversion des nombres en anglais
NUMBERS_EN = {
    '0': 'zero', '1': 'one', '2': 'two', '3': 'three', '4': 'four',
    '5': 'five', '6': 'six', '7': 'seven', '8': 'eight', '9': 'nine',
    '10': 'ten', '11': 'eleven', '12': 'twelve', '13': 'thirteen', '14': 'fourteen',
    '15': 'fifteen', '16': 'sixteen', '17': 'seventeen', '18': 'eighteen', '19': 'nineteen',
    '20': 'twenty', '25': 'twenty-five', '30': 'thirty', '42': 'forty-two',
    '100': 'one hundred', '140': 'one hundred forty'
}

def normalize_text_for_tts_en(text: str) -> str:
    """Normaliser le texte pour TTS en anglais"""
    
    # 1. Remplacer les retours à la ligne par des espaces (pour éviter les problèmes de listes)
    text = text.replace('\n', ' ')
    text = re.sub(r'\s+', ' ', text)  # Multiples espaces → 1 espace
    
    # 2. Enlever les caractères markdown
    text = text.replace('*', '')
    text = text.replace('_', '')
    text = text.replace('#', '')
    
    # 3. Traiter les listes à puces : ajouter un point après chaque élément
    text = re.sub(r'•\s*([^•\n]+)', r'\1. ', text)
    
    # 4. Normaliser guillemets et apostrophes
    text = text.replace('"', '"').replace('"', '"')
    text = text.replace(''', "'").replace(''', "'")
    text = text.replace('«', '"').replace('»', '"')
    
    # 5. Normaliser autres caractères
    text = text.replace('—', '-').replace('–', '-')
    text = text.replace('…', '...')
    
    # 6. Remplacer les symboles par du texte (avec/sans espaces)
    text = text.replace(' = ', ' equals ')
    text = text.replace('=', ' equals ')
    text = re.sub(r'(\d+)X', r'\1 times', text, flags=re.IGNORECASE)
    text = re.sub(r'(\d+)x', r'\1 times', text)
    
    # 7. Convertir les listes numérotées (1. → one,)
    def replace_list_item(match):
        num = match.group(1)
        num_word = NUMBERS_EN.get(num, num)
        return f"{num_word}, "
    
    text = re.sub(r'(\d+)\.\s+', replace_list_item, text)
    
    # 8. Ajouter des points avant chaque élément de liste (sauf le premier)
    number_words_list = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten',
                         'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'twenty', 'thirty']
    number_words = '|'.join(number_words_list)
    text = re.sub(rf'(\S) ({number_words}), ', r'\1. \2, ', text)
    
    # 9. Convertir chiffres isolés en texte
    def replace_number(match):
        num = match.group(1)
        if num in NUMBERS_EN:
            return f" {NUMBERS_EN[num]} "
        return f" {num} "
    
    text = re.sub(r'\s(\d{1,3})(?=\s|[.,!?:]|$)', replace_number, text)
    
    # 10. IMPORTANT : Enlever les ponctuations avant/après ! ou ?
    text = re.sub(r'[.,;:]\s*([!?])', r'\1', text)
    text = re.sub(r'([!?])\s*[.,;:]', r'\1', text)
    
    # 11. Nettoyer les espaces multiples
    text = re.sub(r'\s+', ' ', text)
    
    # 12. Nettoyer les espaces finaux
    text = text.strip()
    
    return text

def add_punctuation_smartly(text: str) -> str:
    """Ajoute un point SEULEMENT si pas déjà de ponctuation finale"""
    if not text:
        return ""
    text = text.strip()
    if text and text[-1] in ['.', '!', '?', ':', ';']:
        return text
    return text + '.'

def extract_challenges():
    """Extraire les 140 défis quotidiens EN depuis Supabase"""
    
    print("🔍 EXTRACTION DES DÉFIS QUOTIDIENS EN DEPUIS SUPABASE")
    print("=" * 80)
    
    # Récupérer tous les défis EN (pas les custom)
    response = supabase.table('daily_challenge_templates') \
        .select('*') \
        .like('id', '%-EN') \
        .not_.like('id', 'custom_%') \
        .order('id') \
        .execute()
    
    challenges = response.data
    print(f"✅ {len(challenges)} défis EN trouvés")
    
    # Préparer les données pour TTS
    tts_data = []
    
    for challenge in challenges:
        challenge_id = challenge['id']
        title = challenge.get('title', '')
        instruction = challenge.get('instruction', '')
        goal = challenge.get('goal', '')
        tips = challenge.get('tips', [])
        
        # Joindre les tips
        tips_text = ' '.join(tips) if tips else ''
        
        # Normaliser chaque partie séparément
        instruction_normalized = normalize_text_for_tts_en(instruction) if instruction else ''
        goal_normalized = normalize_text_for_tts_en(goal) if goal else ''
        tips_normalized = normalize_text_for_tts_en(tips_text) if tips_text else ''
        
        # Construire le texte pour TTS (SANS le titre, commencer à "Instruction")
        parts = []
        
        if instruction_normalized:
            parts.append(f"Instruction: {add_punctuation_smartly(instruction_normalized)}")
        
        if goal_normalized:
            parts.append(f"Goal: {add_punctuation_smartly(goal_normalized)}")
        
        if tips_normalized:
            parts.append(f"Tips: {add_punctuation_smartly(tips_normalized)}")
        
        normalized_text = ' '.join(parts)
        
        # Créer le nom de fichier
        audio_filename = f"daily_challenge_{challenge_id.replace('-', '_').lower()}.mp3"
        
        tts_data.append({
            'id': challenge_id,
            'audio_filename': audio_filename,
            'text_for_tts': normalized_text,
            'character_count': len(normalized_text)
        })
        
        print(f"  ✅ {challenge_id} - {len(normalized_text)} caractères")
    
    # Sauvegarder dans un fichier JSON
    output_file = '/Users/gregorymittelette/Documents/Apex-Desktop/texts_all_140_daily_challenges_en_NORMALIZED.json'
    
    with open(output_file, 'w', encoding='utf-8') as f:
        json.dump(tts_data, f, ensure_ascii=False, indent=2)
    
    print("\n" + "=" * 80)
    print(f"✅ Extraction terminée !")
    print(f"📄 Fichier créé : {output_file}")
    print(f"📊 Total : {len(tts_data)} défis")
    print(f"📝 Longueur moyenne : {sum(d['character_count'] for d in tts_data) // len(tts_data)} caractères")
    print("=" * 80)

if __name__ == "__main__":
    extract_challenges()

