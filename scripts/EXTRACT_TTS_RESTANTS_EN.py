#!/usr/bin/env python3
"""
Extraction des défis Explorer restants (sans launch_week) pour TTS - Version Anglaise
"""

import json
import re
import os
from supabase import create_client

SUPABASE_URL = "https://uzjtspywbfnhpjkuhdml.supabase.co"
SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InV6anRzcHl3YmZuaHBqa3VoZG1sIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzEyNTA5ODcsImV4cCI6MjA0NjgyNjk4N30.HbgHMnB-uY9yKSv6XyFpKkSIgn4UEVxvPhbZuQEm1_A"

supabase = create_client(SUPABASE_URL, SUPABASE_KEY)

def clean_text_for_tts(text):
    """Nettoie le texte pour une meilleure prononciation TTS"""
    if not text:
        return ""
    
    # Remplacer les flèches
    text = text.replace('→', ', ')
    text = text.replace('←', ', ')
    
    # Supprimer les emojis problématiques
    text = re.sub(r'[❌✅💡🎯📝⭐🔥✨😰🎉🏃✂️📊🤔🔍🚀💪🧠📱🎮🌟👀🤝💭🎵🔄⚡️🌈🏆📚🎨🌱💫🔑✋😊🙏👋🧩🎭🗣️👂💬🎤📣🔊👁️🫂💝🌍🏠🎁📅⏰🔮🌸🦋🐝🌻🍀🌊🏔️🌅🎪🎢🎡🎠🎪]', '', text)
    
    # Normaliser la ponctuation
    text = re.sub(r'!\.\.\.', '!', text)
    text = re.sub(r'\.\.\.\!', '!', text)
    text = re.sub(r'\?\.\.\. ', '? ', text)
    text = re.sub(r'\.\.\.', ', ', text)
    
    # Transformer les multiplicateurs (3X -> 3 times)
    text = re.sub(r'(\d+)X', r'\1 times', text)
    text = re.sub(r'(\d+)x', r'\1 times', text)
    
    # Transformer les fractions (80/20 -> eighty twenty)
    text = re.sub(r'80/20', 'eighty-twenty', text)
    
    # Transformer les heures
    text = re.sub(r'(\d+)h(\d+)', r'\1 hours \2 minutes', text)
    text = re.sub(r'(\d+)h', r'\1 hours', text)
    text = re.sub(r'(\d+) min', r'\1 minutes', text)
    text = re.sub(r'(\d+) sec', r'\1 seconds', text)
    
    # Genre pour "1" en anglais (a/an)
    vowels_words = ['hour', 'idea', 'option', 'action', 'activity', 'error', 'example', 'emotion', 'object', 'answer', 'obstacle', 'opportunity', 'element']
    for word in vowels_words:
        text = re.sub(rf'\b1 {word}', f'an {word}', text, flags=re.IGNORECASE)
    
    # Autres cas -> "one" ou "a"
    text = re.sub(r'\b1 (person|thing|time|day|week|step|question|goal)', r'one \1', text, flags=re.IGNORECASE)
    
    # Nettoyer les espaces multiples
    text = re.sub(r'\s+', ' ', text)
    
    return text.strip()

def format_impact_long_terme(impacts):
    """Formate l'impact à long terme pour TTS"""
    if not impacts or not isinstance(impacts, list):
        return ""
    
    ordinals = ["First", "Second", "Third", "Fourth", "Fifth"]
    formatted = []
    for i, impact in enumerate(impacts[:5]):
        if impact:
            ordinal = ordinals[i] if i < len(ordinals) else f"Point {i+1}"
            formatted.append(f"{ordinal}, {clean_text_for_tts(impact)}")
    
    return " ".join(formatted)

def extract_challenges():
    """Extrait les défis Explorer anglais sans launch_week"""
    
    # Récupérer les défis Explorer EN sans launch_week
    response = supabase.table('daily_challenge_templates').select('*').eq('language', 'en').eq('age_level', 'explorer').is_('launch_week', 'null').execute()
    
    challenges = response.data
    print(f"📋 {len(challenges)} défis Explorer EN sans launch_week trouvés")
    
    results = []
    
    for challenge in challenges:
        template_id = challenge.get('id', '')
        titre = challenge.get('titre', '')
        instruction = challenge.get('instruction', '')
        lecon = challenge.get('lecon_strategique', '')
        conseil = challenge.get('conseil_continuite', '')
        impact = challenge.get('impact_long_terme', [])
        
        # Construire le texte complet pour TTS
        parts = []
        
        if instruction:
            parts.append(f"Instructions. {clean_text_for_tts(instruction)}")
        
        if lecon:
            parts.append(f"Goal. {clean_text_for_tts(lecon)}")
        
        if conseil:
            parts.append(f"Tips. {clean_text_for_tts(conseil)}")
        
        if impact:
            impact_text = format_impact_long_terme(impact)
            if impact_text:
                parts.append(f"Long-term impact. {impact_text}")
        
        full_text = " ".join(parts)
        
        # Générer le nom de fichier
        safe_id = template_id.replace('-EN', '').replace('-', '_').lower()
        filename = f"daily_challenge_{safe_id}_complete_en.mp3"
        
        results.append({
            "id": template_id,
            "titre": titre,
            "filename": filename,
            "text_for_tts": full_text
        })
    
    return results

def main():
    os.makedirs("output", exist_ok=True)
    
    challenges = extract_challenges()
    
    # Sauvegarder en JSON
    with open("output/TTS_RESTANTS_EN.json", "w", encoding="utf-8") as f:
        json.dump(challenges, f, ensure_ascii=False, indent=2)
    
    # Sauvegarder en TXT pour review
    with open("output/TTS_RESTANTS_EN.txt", "w", encoding="utf-8") as f:
        for c in challenges:
            f.write(f"=== {c['id']} ===\n")
            f.write(f"Titre: {c['titre']}\n")
            f.write(f"Fichier: {c['filename']}\n")
            f.write(f"Texte:\n{c['text_for_tts']}\n")
            f.write("\n" + "="*60 + "\n\n")
    
    print(f"✅ {len(challenges)} défis extraits")
    print(f"📄 Fichiers: output/TTS_RESTANTS_EN.json, output/TTS_RESTANTS_EN.txt")

if __name__ == "__main__":
    main()



