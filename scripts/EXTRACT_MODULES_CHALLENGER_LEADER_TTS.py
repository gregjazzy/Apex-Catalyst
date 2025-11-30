#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Extraction des textes des modules Challenger/Leader pour TTS
- QCM : question + options
- Missions : scenario + instruction
"""
import json
import re
import os

TRANSLATIONS_PATH = "/Users/gregorymittelette/Documents/Apex-Desktop/translations/fr.json"
OUTPUT_DIR = "/Users/gregorymittelette/Documents/Apex-Desktop/scripts/output"

CHALLENGER_MODULES = [f'm{i}' for i in range(20, 32)] + ['m44', 'm45']
LEADER_MODULES = [f'm{i}' for i in range(32, 44)] + ['m46', 'm47']

def clean_text_for_tts(text):
    if not text:
        return ""
    text = text.replace('*', '').replace('•', '').replace('_', '').replace('#', '')
    text = text.replace('"', '"').replace('"', '"')
    text = text.replace(''', "'").replace(''', "'")
    text = text.replace('«', '"').replace('»', '"')
    text = text.replace('—', '-').replace('–', '-').replace('…', '...')
    text = text.replace('→', ', ').replace('←', ', ')
    for emoji in ['❌', '✅', '⚠️', '💡', '🎯', '📝', '⭐', '🔥', '✨', '😰', '🎉', '🏃', '✂️', '📊', '🤔', '🔍', '🚀', '💪', '🧠', '🎓', '📚', '🌟', '💼', '🔑', '🛠️', '📈', '💭']:
        text = text.replace(emoji, '')
    text = text.replace('!...', '!').replace('...!', '!').replace('?...', '?').replace('...?', '?')
    text = re.sub(r'(\d+)X', r'\1 fois', text)
    text = re.sub(r'(\d+)h(\d+)', r'\1 heures \2', text)
    text = re.sub(r'(\d+)h\b', r'\1 heures', text)
    text = re.sub(r'(\d+) ?min\b', r'\1 minutes', text)
    text = re.sub(r'(\d+) ?sec\b', r'\1 secondes', text)
    mots_feminins = ['personne', 'personnes', 'heure', 'heures', 'minute', 'minutes', 'seconde', 'secondes', 'semaine', 'fois', 'idée', 'question', 'réponse', 'option', 'solution', 'situation', 'action', 'mission', 'technique', 'méthode']
    for mot in mots_feminins:
        text = re.sub(rf'\b1 {mot}\b', f'une {mot}', text, flags=re.IGNORECASE)
    text = re.sub(r'\b1 ([a-zéèêëàâäùûüôöîïç]+)\b', r'un \1', text)
    text = re.sub(r'\s+', ' ', text)
    return text.strip()

def format_qcm_for_tts(question, options):
    """Formate un QCM : question + options numérotées"""
    text = f"{question} "
    for i, opt in enumerate(options, 1):
        text += f"Option {i}: {opt}. "
    return clean_text_for_tts(text)

print("=" * 70)
print("📥 EXTRACTION MODULES CHALLENGER/LEADER POUR TTS")
print("=" * 70)

with open(TRANSLATIONS_PATH, 'r', encoding='utf-8') as f:
    translations = json.load(f)

output_data = []
stats = {'challenger': {'qcm': 0, 'mission_scenario': 0, 'mission_instruction': 0}, 
         'leader': {'qcm': 0, 'mission_scenario': 0, 'mission_instruction': 0}}

all_modules = [('challenger', m) for m in CHALLENGER_MODULES] + [('leader', m) for m in LEADER_MODULES]

for level, module_id in all_modules:
    module_data = translations.get(module_id)
    if not module_data:
        print(f"⚠️ Module {module_id} non trouvé dans les traductions")
        continue
    
    module_title = module_data.get('title', module_id)
    print(f"\n📦 {module_id} - {module_title} ({level})")
    
    for defi_num in range(1, 5):
        defi_key = f'defi{defi_num}'
        defi_data = module_data.get(defi_key)
        
        if not defi_data:
            continue
        
        titre = defi_data.get('titre', '')
        
        if 'question' in defi_data and 'options' in defi_data:
            question = defi_data.get('question', '')
            options = defi_data.get('options', [])
            
            if question and options:
                text_for_tts = format_qcm_for_tts(question, options)
                filename = f"{module_id}_{defi_key}_question_complete_fr.mp3"
                
                output_data.append({
                    "module_id": module_id,
                    "defi_id": defi_key,
                    "level": level,
                    "type": "qcm",
                    "content_type": "question_complete",
                    "titre": titre,
                    "audio_filename": filename,
                    "text_for_tts": text_for_tts,
                    "character_count": len(text_for_tts)
                })
                stats[level]['qcm'] += 1
                print(f"   ✅ {defi_key} QCM: {len(text_for_tts)} chars")
        
        elif 'scenario' in defi_data and 'instruction' in defi_data:
            scenario = defi_data.get('scenario', '')
            instruction = defi_data.get('instruction', '')
            
            if scenario:
                text_scenario = clean_text_for_tts(scenario)
                filename_scenario = f"{module_id}_{defi_key}_scenario_fr.mp3"
                
                output_data.append({
                    "module_id": module_id,
                    "defi_id": defi_key,
                    "level": level,
                    "type": "mission",
                    "content_type": "scenario",
                    "titre": titre,
                    "audio_filename": filename_scenario,
                    "text_for_tts": text_scenario,
                    "character_count": len(text_scenario)
                })
                stats[level]['mission_scenario'] += 1
                print(f"   ✅ {defi_key} Scenario: {len(text_scenario)} chars")
            
            if instruction:
                text_instruction = clean_text_for_tts(instruction)
                filename_instruction = f"{module_id}_{defi_key}_instruction_fr.mp3"
                
                output_data.append({
                    "module_id": module_id,
                    "defi_id": defi_key,
                    "level": level,
                    "type": "mission",
                    "content_type": "instruction",
                    "titre": titre,
                    "audio_filename": filename_instruction,
                    "text_for_tts": text_instruction,
                    "character_count": len(text_instruction)
                })
                stats[level]['mission_instruction'] += 1
                print(f"   ✅ {defi_key} Instruction: {len(text_instruction)} chars")

output_data_sorted = sorted(output_data, key=lambda x: (0 if x['level'] == 'leader' else 1, x['module_id'], x['defi_id']))

with open(f'{OUTPUT_DIR}/MODULES_CHALLENGER_LEADER_TTS_FR.json', 'w', encoding='utf-8') as f:
    json.dump(output_data_sorted, f, indent=2, ensure_ascii=False)

with open(f'{OUTPUT_DIR}/MODULES_CHALLENGER_LEADER_TTS_FR.txt', 'w', encoding='utf-8') as f:
    f.write("=" * 70 + "\n")
    f.write("MODULES CHALLENGER/LEADER - TEXTES POUR TTS (FRANÇAIS)\n")
    f.write("Ordre: Leader → Challenger\n")
    f.write("=" * 70 + "\n\n")
    
    current_level = None
    current_module = None
    
    for item in output_data_sorted:
        if item['level'] != current_level:
            current_level = item['level']
            f.write("\n" + "=" * 70 + "\n")
            f.write(f">>> {current_level.upper()} <<<\n")
            f.write("=" * 70 + "\n\n")
        
        if item['module_id'] != current_module:
            current_module = item['module_id']
            f.write(f"\n--- {current_module} ---\n\n")
        
        f.write(f"[{item['audio_filename']}]\n")
        f.write(f"Type: {item['type']} | {item['content_type']}\n")
        f.write(f"Chars: {item['character_count']}\n")
        f.write(item['text_for_tts'] + "\n\n")

print("\n" + "=" * 70)
print("📊 STATISTIQUES")
print("=" * 70)

total_challenger = stats['challenger']['qcm'] + stats['challenger']['mission_scenario'] + stats['challenger']['mission_instruction']
total_leader = stats['leader']['qcm'] + stats['leader']['mission_scenario'] + stats['leader']['mission_instruction']

print(f"\n🔵 CHALLENGER:")
print(f"   QCM: {stats['challenger']['qcm']}")
print(f"   Scénarios: {stats['challenger']['mission_scenario']}")
print(f"   Instructions: {stats['challenger']['mission_instruction']}")
print(f"   Total: {total_challenger}")

print(f"\n🟣 LEADER:")
print(f"   QCM: {stats['leader']['qcm']}")
print(f"   Scénarios: {stats['leader']['mission_scenario']}")
print(f"   Instructions: {stats['leader']['mission_instruction']}")
print(f"   Total: {total_leader}")

total = len(output_data)
total_chars = sum(item['character_count'] for item in output_data)

print(f"\n📊 TOTAL: {total} audios | {total_chars:,} caractères")
print(f"\n📁 Fichiers créés:")
print(f"   {OUTPUT_DIR}/MODULES_CHALLENGER_LEADER_TTS_FR.json")
print(f"   {OUTPUT_DIR}/MODULES_CHALLENGER_LEADER_TTS_FR.txt")

