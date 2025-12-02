#!/bin/bash
# Script complet pour générer et uploader les audios anglais restants

echo "🇬🇧 GÉNÉRATION AUDIOS ANGLAIS - DÉFIS RESTANTS"
echo "=============================================="

cd /Users/gregorymittelette/Documents/Apex-Desktop/scripts

# Étape 1: Extraction
echo ""
echo "📋 Étape 1: Extraction des textes..."
python3 EXTRACT_TTS_RESTANTS_EN.py

# Vérifier si l'extraction a réussi
if [ ! -f "output/TTS_RESTANTS_EN.json" ]; then
    echo "❌ Erreur: Extraction échouée"
    exit 1
fi

# Étape 2: Génération TTS
echo ""
echo "🎙️ Étape 2: Génération des audios (peut prendre 15-20 min)..."
python3 GENERATE_TTS_RESTANTS_EN.py

# Étape 3: Upload
echo ""
echo "📤 Étape 3: Upload vers Supabase..."
python3 UPLOAD_RESTANTS_EN.py

echo ""
echo "✅ TERMINÉ !"



