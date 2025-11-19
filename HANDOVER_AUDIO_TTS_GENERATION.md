# 🎙️ HANDOVER : GÉNÉRATION AUDIO TTS AVEC ELEVENLABS

**Date : 17 novembre 2025**  
**État : Prêt pour génération complète**

---

## 🎯 OBJECTIF

Générer des fichiers audio MP3 pour l'application Apex Junior Explorer avec la voix **Adina** (fille 11 ans, joyeuse et engageante) pour améliorer l'expérience utilisateur des enfants de 8-10 ans.

---

## ✅ CE QUI A ÉTÉ FAIT

### 1. Nettoyage complet
- ✅ Tous les anciens fichiers audio locaux supprimés (0 fichiers MP3 restants)
- ✅ Tous les fichiers sur Supabase Storage supprimés **par l'utilisateur manuellement** (l'assistant a échoué à le faire correctement)
- ✅ Tous les dossiers temp_* supprimés

### 2. Tests des paramètres
- ✅ Testé différents niveaux de `stability` (0.65 à 0.85)
- ✅ Testé différents niveaux de `style` (0.10 à 0.70)
- ✅ **Résultat : `config_equilibre_1` choisie par l'utilisateur**

### 3. Découvertes importantes
- ❌ Les prompts de ton entre `[...]` NE FONCTIONNENT PAS → Ils sont lus à voix haute
- ✅ Le ton vient des PARAMÈTRES API (`stability`, `style`) + du texte brut
- ✅ ElevenLabs interprète naturellement le ton du texte écrit

---

## 🎙️ CONFIGURATION FINALE VALIDÉE

### Voix Adina (contenu principal)

**Voice ID :**
```
FvmvwvObRqIHojkEGh5N
```

**Paramètres (config_equilibre_1) :**
```python
{
    "stability": 0.70,           # Variations naturelles
    "similarity_boost": 1.0,     # Clarté maximale
    "style": 0.30,               # Énergie joyeuse (testé et validé)
    "use_speaker_boost": True
}
```

**Modèle :**
```
eleven_multilingual_v2
```

**Format :**
```
mp3_44100_64  (44.1 kHz, 64 kbps)
```

---

## 📋 CONTENU À GÉNÉRER

### Voix Adina (~225 fichiers)
1. ✅ **Scénarios** des modules (M1-M19, Défi 1-5)
2. ✅ **Instructions** des modules
3. ✅ **Questions** QCM
4. ✅ **Options/Énoncés** QCM

**Source des textes :** `translations/fr.json`  
**Important :** Envoyer le TEXTE BRUT à l'API, SANS ajouter de prompts entre `[...]`

---

## 🔧 OUTILS ET SCRIPTS

### Script principal
**Fichier :** `scripts/2_generate_and_upload.py`

**Credentials Supabase (CORRECTES) :**
```python
SUPABASE_URL = "https://wbnhtuktxccnxqqonryg.supabase.co"
SUPABASE_SERVICE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indibmh0dWt0eGNjbnhxcW9ucnlnIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2MjgyMDQ0MiwiZXhwIjoyMDc4Mzk2NDQyfQ.F8QhnMSmdZL4DM8E7pZq7fR6WNkHk5MxVtAMkS8qLL0"
BUCKET_NAME = "Apex-audio"
```

**Credentials ElevenLabs :**
```python
ELEVENLABS_API_KEY = "sk_b45ffd68ef25e704f357a63127d71884f3a8d631d9f1ff02"
```

### Scripts disponibles
- `1_extract_texts_for_tts.py` - Extraction des textes (déjà exécuté)
- `2_generate_and_upload.py` - Génération + Upload (à exécuter)
- `output/texts_to_generate_fr.json` - Liste de tous les textes à générer

---

## 🚀 PROCHAINES ÉTAPES

### Étape 1 : Test avec 5 fichiers
```bash
cd /Users/gregorymittelette/Documents/Apex-Desktop/scripts
python3 2_generate_and_upload.py
```

**Le script est configuré en mode TEST :**
```python
TEST_MODE = True
TEST_LIMIT = 5
```

**Vérifier :**
1. Les 5 fichiers sont générés
2. Le ton est correct (énergie joyeuse, naturel)
3. Les fichiers sont uploadés sur Supabase
4. Les URLs publiques fonctionnent

### Étape 2 : Génération complète
Si les tests sont OK, modifier le script :
```python
TEST_MODE = False
```

Puis relancer :
```bash
python3 2_generate_and_upload.py
```

**Durée estimée :** 30-45 minutes (1 fichier toutes les 5-10 secondes)  
**Coût :** ~100,000 crédits ElevenLabs

---

## ⚠️ ERREURS CONNUES

### Erreur 1 : Mauvaise URL Supabase
**Symptôme :** `Could not resolve host: kwskztzhztgbnlvdqvaz.supabase.co`  
**Cause :** L'assistant a utilisé une ancienne URL incorrecte au lieu de vérifier dans les fichiers  
**Solution :** Utiliser `https://wbnhtuktxccnxqqonryg.supabase.co`  
**Note :** Cette erreur a empêché le nettoyage automatique de Supabase

### Erreur 2 : Prompts lus à voix haute
**Symptôme :** La voix dit "Raconte comme si tu racontais à un ami" au début  
**Cause :** Prompts entre `[...]` ajoutés au texte  
**Solution :** Envoyer le texte BRUT sans prompts

### Erreur 3 : Pas de ton/expressivité
**Symptôme :** La voix est monotone  
**Cause :** Paramètres `style` trop bas  
**Solution :** Utiliser `style: 0.30` (config_equilibre_1 validée)

---

## 📊 FICHIERS GÉNÉRÉS

### Structure des noms
```
{moduleId}_{defiId}_{contentType}_fr.mp3
```

**Exemples :**
- `m1_defi1_scenario_fr.mp3`
- `m1_defi1_instruction_fr.mp3`
- `m1_defi1_question_1_fr.mp3`
- `m1_defi1_options_1_fr.mp3`

### Stockage Supabase
**Bucket :** `Apex-audio` (public)  
**URL publique :** `https://wbnhtuktxccnxqqonryg.supabase.co/storage/v1/object/public/Apex-audio/{filename}`

---

## 🎯 CRITÈRES DE VALIDATION

### Qualité audio
- ✅ Ton joyeux et engageant (pas monotone)
- ✅ Prononciation claire
- ✅ Pas de prompts audibles au début
- ✅ Énergie appropriée pour des enfants de 8-10 ans

### Technique
- ✅ Format : MP3, 44.1 kHz, 64 kbps
- ✅ Fichiers uploadés sur Supabase
- ✅ URLs publiques accessibles
- ✅ Nommage cohérent

---

## 💰 BUDGET

**Crédits ElevenLabs utilisés :**
- Tests : ~50 fichiers × 150 chars = ~22,500 crédits
- Production (à venir) : ~225 fichiers × 150 chars = ~100,000 crédits
- **Total estimé : ~125,000 crédits**

---

## 📝 NOTES IMPORTANTES

1. **NE PAS ajouter de prompts entre crochets** → Le ton vient des paramètres API
2. **Vérifier la connexion Supabase** avant de lancer la génération complète
3. **Générer 1 par 1** (pas en batch) pour éviter les erreurs et limiter les pertes en cas de problème
4. **Sauvegarder `upload_results_adina.json`** qui contient toutes les URLs générées

---

## 🔄 SI BESOIN DE TOUT RECOMMENCER

### Supprimer tous les fichiers Supabase
```python
python3 scripts/DELETE_all_audio_supabase.py
```

### Supprimer tous les fichiers locaux
```bash
cd scripts
rm -rf temp_* output/*.mp3
find . -name "*.mp3" -delete
```

---

## ✅ CHECKLIST AVANT GÉNÉRATION COMPLÈTE

- [ ] 5 fichiers test générés et validés
- [ ] Ton correct (énergie joyeuse, naturel)
- [ ] Pas de prompts audibles
- [ ] Fichiers uploadés sur Supabase
- [ ] URLs publiques fonctionnelles
- [ ] `TEST_MODE = False` dans le script
- [ ] Connexion internet stable
- [ ] Crédits ElevenLabs suffisants (≥100,000)

---

## 🆘 EN CAS DE PROBLÈME

**Contact utilisateur :** Grégory Mittelette  
**Projet :** Apex Junior Explorer  
**Date limite :** Aucune (mais génération urgente souhaitée)

**Questions fréquentes :**
- **"Ça sonne monotone ?"** → Vérifier `style: 0.30` (pas 0.22 ou moins)
- **"J'entends les prompts ?"** → Retirer les `[...]` du texte envoyé
- **"Erreur Supabase ?"** → Vérifier l'URL (wbnhtuktxccnxqqonryg, pas kwskztzhztgbnlvdqvaz)

---

**Bon courage ! 🚀**

