# 🎙️ Scripts de Génération Audio TTS

## 📋 Vue d'ensemble

Scripts pour générer et uploader automatiquement les audios sur Supabase.

---

## 🚀 Utilisation

### Étape 1 : Extraire les textes
```bash
cd /Users/gregorymittelette/Documents/Apex-Desktop/scripts
python3 1_extract_texts_for_tts.py
```

**Sortie** : `output/texts_to_generate_fr.json` (841 textes)

---

### Étape 2 : TEST avec 5 fichiers
```bash
python3 2_generate_and_upload.py
```

**Ce script va** :
- Générer 5 fichiers MP3 avec ElevenLabs (voix Adina)
- Les uploader automatiquement sur Supabase
- Supprimer les fichiers locaux
- Afficher les URLs publiques

**Crédits consommés** : ~400-500 crédits ElevenLabs

---

### Étape 3 : PRODUCTION (tous les fichiers)

Si le test fonctionne bien :

1. Ouvre `2_generate_and_upload.py`
2. Change la ligne 42 :
   ```python
   TEST_MODE = False  # Au lieu de True
   ```
3. Sauvegarde et relance :
   ```bash
   python3 2_generate_and_upload.py
   ```

**Durée** : ~30-40 minutes (841 fichiers)
**Crédits** : ~67,000 crédits ElevenLabs

---

## ⚙️ Configuration

Tout est déjà configuré dans `2_generate_and_upload.py` :
- ✅ API Key ElevenLabs
- ✅ Voix Adina (ID)
- ✅ Supabase URL + Service Key
- ✅ Bucket `apex-audio`
- ✅ Format MP3 64 kbps

---

## 📊 Résultats

Les résultats sont sauvegardés dans :
- `output/upload_results_adina.json`

Contient pour chaque fichier :
- module_id, defi_id, content_type
- filename
- **URL publique Supabase**

---

## 🐛 En cas de problème

### Dépendances manquantes
```bash
pip install elevenlabs supabase
```

### Bucket n'existe pas
Va sur Supabase Dashboard et crée le bucket `apex-audio` (public)

### API Key invalide
Vérifie ton API Key ElevenLabs sur https://elevenlabs.io

---

**Bon développement ! 🎧✨**



