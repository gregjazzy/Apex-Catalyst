#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Script 1 : Extraction des textes pour TTS (voix Adina)
Extrait les titres, scénarios, instructions, questions et options depuis translations/fr.json
"""

import json
import csv
from pathlib import Path

# Prompts de ton pour chaque type de contenu
TONE_PROMPTS = {
    'titre': '[Annonce avec excitation et enthousiasme] ',ok on prend celle lambda
    'scenario': '[Raconte comme si tu racontais à un ami] ',
    'instruction': '[Explique de manière claire et sympa, comme à un ami] ',
    'question': '[Pose une question de façon curieuse et intriguée] ',
    'options': '[Énumère les options de façon claire et posée] '
}

def load_translations():
    """Charge le fichier translations/fr.json"""
    translations_path = Path(__file__).parent.parent / 'translations' / 'fr.json'
    
    if not translations_path.exists():
        raise FileNotFoundError(f"❌ Fichier introuvable : {translations_path}")
    
    with open(translations_path, 'r', encoding='utf-8') as f:
        return json.load(f)

def extract_texts(translations):
    """Extrait tous les textes à générer"""
    texts_to_generate = []
    
    # Parcourir tous les modules
    for module_id, module_content in translations.items():
        if not module_id.startswith('m'):
            continue
            
        print(f"📦 Traitement du module : {module_id}")
        
        # Parcourir tous les défis du module
        for defi_id, defi_content in module_content.items():
            if not defi_id.startswith('defi'):
                continue
            
            if not isinstance(defi_content, dict):
                continue
            
            # 1. Titre
            if 'titre' in defi_content:
                texts_to_generate.append({
                    'module_id': module_id,
                    'defi_id': defi_id,
                    'content_type': 'titre',
                    'tone_prompt': TONE_PROMPTS['titre'],
                    'text': defi_content['titre'],
                    'filename': f'{module_id}_{defi_id}_titre_fr.mp3'
                })
            
            # 2. Scénario
            if 'scenario' in defi_content:
                texts_to_generate.append({
                    'module_id': module_id,
                    'defi_id': defi_id,
                    'content_type': 'scenario',
                    'tone_prompt': TONE_PROMPTS['scenario'],
                    'text': defi_content['scenario'],
                    'filename': f'{module_id}_{defi_id}_scenario_fr.mp3'
                })
            
            # 3. Instruction
            if 'instruction' in defi_content:
                texts_to_generate.append({
                    'module_id': module_id,
                    'defi_id': defi_id,
                    'content_type': 'instruction',
                    'tone_prompt': TONE_PROMPTS['instruction'],
                    'text': defi_content['instruction'],
                    'filename': f'{module_id}_{defi_id}_instruction_fr.mp3'
                })
            
            # 4. Question (si QCM)
            if 'question' in defi_content:
                texts_to_generate.append({
                    'module_id': module_id,
                    'defi_id': defi_id,
                    'content_type': 'question',
                    'tone_prompt': TONE_PROMPTS['question'],
                    'text': defi_content['question'],
                    'filename': f'{module_id}_{defi_id}_question_fr.mp3'
                })
            
            # 5. Options (si QCM)
            if 'options' in defi_content and isinstance(defi_content['options'], list):
                options_text_parts = []
                for idx, option in enumerate(defi_content['options']):
                    letter = chr(65 + idx)  # A, B, C, D...
                    options_text_parts.append(f"Option {letter} : {option}")
                
                options_text = " ".join(options_text_parts)
                
                texts_to_generate.append({
                    'module_id': module_id,
                    'defi_id': defi_id,
                    'content_type': 'options',
                    'tone_prompt': TONE_PROMPTS['options'],
                    'text': options_text,
                    'filename': f'{module_id}_{defi_id}_options_fr.mp3'
                })
    
    return texts_to_generate

def save_outputs(texts_to_generate):
    """Sauvegarde les résultats en CSV et JSON"""
    output_dir = Path(__file__).parent / 'output'
    output_dir.mkdir(exist_ok=True)
    
    # Sauvegarder en JSON
    json_path = output_dir / 'texts_to_generate_fr.json'
    with open(json_path, 'w', encoding='utf-8') as f:
        json.dump(texts_to_generate, f, ensure_ascii=False, indent=2)
    
    # Sauvegarder en CSV
    csv_path = output_dir / 'texts_to_generate_fr.csv'
    with open(csv_path, 'w', encoding='utf-8', newline='') as f:
        writer = csv.DictWriter(f, fieldnames=['module_id', 'defi_id', 'content_type', 'tone_prompt', 'text', 'filename'])
        writer.writeheader()
        writer.writerows(texts_to_generate)
    
    # Créer un index de mapping
    mapping_index = {}
    for item in texts_to_generate:
        key = f"{item['module_id']}_{item['defi_id']}_{item['content_type']}"
        mapping_index[key] = {
            'filename': item['filename'],
            'text_length': len(item['text'])
        }
    
    index_path = output_dir / 'audio_mapping_index.json'
    with open(index_path, 'w', encoding='utf-8') as f:
        json.dump(mapping_index, f, ensure_ascii=False, indent=2)
    
    print(f"\n💾 Fichier sauvegardé : {json_path}")
    print(f"💾 Fichier CSV sauvegardé : {csv_path}")
    print(f"💾 Fichier d'index créé : {index_path}")

def main():
    print("============================================================")
    print("📝 EXTRACTION TEXTES POUR TTS - FRANÇAIS")
    print("🎙️  Voix : Adina (11-12 ans)")
    print("============================================================")
    
    print("🔍 Lecture de translations/fr.json...")
    translations = load_translations()
    
    print("📊 Extraction des textes...")
    texts_to_generate = extract_texts(translations)
    
    print(f"\n✅ {len(texts_to_generate)} textes extraits !")
    
    # Statistiques
    stats = {}
    for item in texts_to_generate:
        content_type = item['content_type']
        stats[content_type] = stats.get(content_type, 0) + 1
    
    print("\n📊 Statistiques :")
    for content_type, count in stats.items():
        print(f"   - {content_type.capitalize()} : {count}")
    
    # Sauvegarder
    save_outputs(texts_to_generate)
    
    print("\n============================================================")
    print("✅ EXTRACTION TERMINÉE !")
    print("============================================================")
    print("\n🚀 Prochaine étape : Lancer le script 2_generate_and_upload.py")

if __name__ == '__main__':
    main()



