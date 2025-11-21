#!/usr/bin/env python3
"""
Extraction des FTG (Briefings) en anglais depuis translations/en.json
"""
import json
from pathlib import Path

print("📝 EXTRACTION DES FTG EN ANGLAIS")
print("=" * 70)

# Lire le fichier de traductions EN
translations_file = Path('/Users/gregorymittelette/Documents/Apex-Desktop/translations/en.json')
with open(translations_file, 'r', encoding='utf-8') as f:
    translations = json.load(f)

ftg_texts = []

# Parcourir les modules (m1, m2, etc.)
for module_key in translations.keys():
    if not module_key.startswith('m') or not module_key[1:].isdigit():
        continue
    
    module_data = translations[module_key]
    module_id = module_key
    
    # Parcourir les défis (defi1, defi2, etc.)
    for defi_key in module_data.keys():
        if not defi_key.startswith('defi'):
            continue
        
        defi_data = module_data[defi_key]
        defi_id = defi_key
        
        # Vérifier si le défi a un briefing
        if 'briefing' not in defi_data:
            continue
        
        briefing = defi_data['briefing']
        
        # Parcourir les étapes du briefing (etape1, etape2, etc.)
        etape_keys = [k for k in briefing.keys() if k.startswith('etape')]
        
        for etape_key in sorted(etape_keys):
            etape_data = briefing[etape_key]
            
            if 'instruction' in etape_data:
                instruction = etape_data['instruction']
                
                ftg_texts.append({
                    "module_id": module_id,
                    "defi_id": defi_id,
                    "step_key": etape_key,
                    "content_type": "briefing_step_instruction",
                    "text": instruction,
                    "filename": f"{module_id}_{defi_id}_ftg_{etape_key}_en.mp3"
                })
                
                print(f"✓ {module_id}/{defi_id}/{etape_key}: {instruction[:60]}...")

# Sauvegarder
output_dir = Path('output')
output_dir.mkdir(exist_ok=True)

output_file = output_dir / 'texts_ftg_en_RAW.json'
with open(output_file, 'w', encoding='utf-8') as f:
    json.dump(ftg_texts, f, ensure_ascii=False, indent=2)

print(f"\n✅ {len(ftg_texts)} instructions FTG extraites")
print(f"\n📂 Fichier créé:")
print(f"   {output_file.absolute()}")
print(f"\n💡 Ces textes doivent être révisés pour la ponctuation!")



