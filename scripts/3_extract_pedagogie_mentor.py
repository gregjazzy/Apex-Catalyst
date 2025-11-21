#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Script 3 : Extraction des contenus pédagogiques (voix Mentor)
Extrait les leçons stratégiques et les briefings/FTG depuis translations/fr.json
"""

import json
import csv
from pathlib import Path

# Prompts de ton pour la voix Mentor
TONE_PROMPT_LESSON = '[Explique la leçon de manière réfléchie et sage, comme un mentor qui transmet un enseignement important] '
TONE_PROMPT_BRIEFING_TITLE = '[Annonce l\'étape de manière structurée et claire] '
TONE_PROMPT_BRIEFING_INSTRUCTION = '[Guide de manière patiente et encourageante, comme un bon professeur] '

# ID de la voix Mentor
VOICE_ID_MENTOR = "QbsdzCokdlo98elkq4Pc"

def load_translations():
    """Charge le fichier translations/fr.json"""
    translations_path = Path(__file__).parent.parent / 'translations' / 'fr.json'
    
    if not translations_path.exists():
        raise FileNotFoundError(f"❌ Fichier introuvable : {translations_path}")
    
    with open(translations_path, 'r', encoding='utf-8') as f:
        return json.load(f)

def extract_pedagogical_texts(translations):
    """Extrait tous les contenus pédagogiques"""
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
            
            # 1. Leçon Stratégique
            if 'leconStrategique' in defi_content:
                texts_to_generate.append({
                    'module_id': module_id,
                    'defi_id': defi_id,
                    'content_type': 'lecon_strategique',
                    'step_key': None,
                    'voice_id': VOICE_ID_MENTOR,
                    'tone_prompt': TONE_PROMPT_LESSON,
                    'text': defi_content['leconStrategique'],
                    'filename': f'{module_id}_{defi_id}_lecon_strategique_fr.mp3'
                })
            
            # 2. Briefing (Fiche de Travail Guidée)
            if 'briefing' in defi_content and isinstance(defi_content['briefing'], dict):
                for step_key, step_content in defi_content['briefing'].items():
                    if not isinstance(step_content, dict):
                        continue
                    
                    # Titre de l'étape
                    if 'titre' in step_content:
                        texts_to_generate.append({
                            'module_id': module_id,
                            'defi_id': defi_id,
                            'content_type': 'briefing_step_title',
                            'step_key': step_key,
                            'voice_id': VOICE_ID_MENTOR,
                            'tone_prompt': TONE_PROMPT_BRIEFING_TITLE,
                            'text': step_content['titre'],
                            'filename': f'{module_id}_{defi_id}_briefing_{step_key}_titre_fr.mp3'
                        })
                    
                    # Instruction de l'étape
                    if 'instruction' in step_content:
                        texts_to_generate.append({
                            'module_id': module_id,
                            'defi_id': defi_id,
                            'content_type': 'briefing_step_instruction',
                            'step_key': step_key,
                            'voice_id': VOICE_ID_MENTOR,
                            'tone_prompt': TONE_PROMPT_BRIEFING_INSTRUCTION,
                            'text': step_content['instruction'],
                            'filename': f'{module_id}_{defi_id}_briefing_{step_key}_instruction_fr.mp3'
                        })
    
    return texts_to_generate

def save_outputs(texts_to_generate):
    """Sauvegarde les résultats en CSV et JSON"""
    output_dir = Path(__file__).parent / 'output'
    output_dir.mkdir(exist_ok=True)
    
    # Sauvegarder en JSON
    json_path = output_dir / 'texts_pedagogie_mentor.json'
    with open(json_path, 'w', encoding='utf-8') as f:
        json.dump(texts_to_generate, f, ensure_ascii=False, indent=2)
    
    # Sauvegarder en CSV
    csv_path = output_dir / 'texts_pedagogie_mentor.csv'
    with open(csv_path, 'w', encoding='utf-8', newline='') as f:
        writer = csv.DictWriter(f, fieldnames=['module_id', 'defi_id', 'content_type', 'step_key', 'voice_id', 'tone_prompt', 'text', 'filename'])
        writer.writeheader()
        writer.writerows(texts_to_generate)
    
    print(f"\n💾 Fichier sauvegardé : {json_path}")
    print(f"💾 Fichier CSV sauvegardé : {csv_path}")

def main():
    print("============================================================")
    print("📚 EXTRACTION CONTENU PÉDAGOGIQUE - FRANÇAIS")
    print("🎙️  Voix : Mentor/Pédagogique")
    print("📖 Leçons Stratégiques + Briefing/FTG")
    print("============================================================")
    
    print("🔍 Lecture de translations/fr.json...")
    translations = load_translations()
    
    print("📊 Extraction des textes...")
    texts_to_generate = extract_pedagogical_texts(translations)
    
    print(f"\n✅ {len(texts_to_generate)} textes pédagogiques extraits !")
    
    # Statistiques
    stats = {}
    for item in texts_to_generate:
        content_type = item['content_type']
        stats[content_type] = stats.get(content_type, 0) + 1
    
    print("\n📊 Statistiques :")
    for content_type, count in stats.items():
        print(f"   - {content_type.replace('_', ' ').title()} : {count}")
    
    # Sauvegarder
    save_outputs(texts_to_generate)
    
    print("\n============================================================")
    print("✅ EXTRACTION TERMINÉE !")
    print("============================================================")
    print("\n🚀 Prochaine étape : Lancer le script 4_generate_and_upload_mentor.py")

if __name__ == '__main__':
    main()



