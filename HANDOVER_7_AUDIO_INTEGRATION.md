# HANDOVER 7 - INTÉGRATION COMPLÈTE AUDIO TTS (FRANÇAIS + ANGLAIS)

**Date :** 18 novembre 2025  
**Contexte :** Génération et intégration de tous les fichiers audio TTS pour Apex Junior Explorer en français et anglais

---

## 📊 RÉSUMÉ EXÉCUTIF

### Audio Anglais (Jenny Voice) - ✅ 100% COMPLET
- **452 fichiers audio** générés et uploadés sur Supabase
- Tous les contenus vocalisés : modules, QCMs, daily challenges, FTG, leçons stratégiques
- Intégration dynamique dans l'application avec détection automatique de la langue

### Audio Français - ⚠️ EN COURS
- **116 fichiers** déjà uploadés (Adina + Mentor)
- **233 fichiers** en attente de génération TTS
- Fichiers de textes révisés et prêts pour génération externe

---

## 🎯 TRAVAIL RÉALISÉ

### 1. AUDIO ANGLAIS (JENNY VOICE) - COMPLET ✅

#### 1.1 Extraction et Révision des Textes
Tous les textes anglais ont été :
- ✅ Extraits depuis `translations/en.json` et fichiers SQL
- ✅ Révisés manuellement pour améliorer la ponctuation TTS
- ✅ Formatés avec pauses (`...`) entre sections

**Fichiers créés :**
- `scripts/output/texts_scenarios_en_REVISED.json` (41 fichiers)
- `scripts/output/texts_instructions_en_REVISED.json` (41 fichiers)
- `scripts/output/texts_qcm_complete_en_REVISED.json` (34 fichiers)
- `scripts/output/texts_lecons_strategiques_en.json` (75 fichiers)
- `scripts/output/texts_daily_challenges_140_en_FINAL.json` (140 fichiers)
- `scripts/output/texts_ftg_en_REVISED.json` (121 fichiers)

**Règles de révision appliquées :**
- Bullets (•) transformés en texte fluide avec virgules
- Parenthèses uniformisées : `(texte)` → `, texte,`
- Symboles nettoyés : `→` → `then`, emojis supprimés
- Newlines remplacés par espaces
- Pauses (`...`) ajoutées entre sections (titre, instructions, goal, tips)

#### 1.2 Génération TTS Externe
Tous les fichiers audio générés en externe par l'utilisateur avec **voix Jenny** (Coqui TTS).

#### 1.3 Upload vers Supabase
Scripts Python créés pour convertir WAV → MP3 et uploader :

**Scripts d'upload créés :**
```
scripts/UPLOAD_SCENARIOS_EN_REVISED.py (41 fichiers)
scripts/UPLOAD_INSTRUCTIONS_EN_REVISED.py (41 fichiers)
scripts/UPLOAD_QCM_EN_REVISED.py (34 fichiers)
scripts/UPLOAD_LECONS_EN.py (75 fichiers)
scripts/UPLOAD_DAILY_CHALLENGES_140_EN.py (140 fichiers)
scripts/UPLOAD_FTG_EN.py (121 fichiers)
```

**Structure Supabase :**
```
Apex-audio/
├── modules/en/
│   ├── m1_defi1_scenario_en.mp3
│   ├── m1_defi1_instruction_en.mp3
│   ├── m1_defi1_question_complete_en.mp3
│   └── ... (116 fichiers)
├── lecons/en/
│   ├── m1_defi1_lecon_strategique_en.mp3
│   └── ... (75 fichiers)
├── daily_challenges/en/
│   ├── daily_challenge_comm_01_en.mp3
│   └── ... (140 fichiers)
└── ftg/en/
    ├── m1_defi1_ftg_etape1_en.mp3
    └── ... (121 fichiers)
```

#### 1.4 Intégration Application
**Modifications du code :**

1. **`services/audioService.ts`** - Gestion dynamique des langues
```typescript
export function getAudioUrl(metadata: AudioMetadata, language: 'fr' | 'en' = 'fr'): string {
  const { moduleId, defiId, contentType, stepKey, templateId } = metadata;
  
  let filename: string;
  let folder: string;
  
  if (contentType === 'daily_challenge_complete') {
    folder = `daily_challenges/${language}`;
    const safeTemplateId = templateId?.replace(/-/g, '_').toLowerCase() || '';
    filename = `daily_challenge_${safeTemplateId}.mp3`;
  } else if (contentType === 'briefing_step_instruction') {
    folder = `ftg/${language}`;
    filename = `${moduleId}_${defiId}_ftg_${stepKey}_${language}.mp3`;
  } else if (contentType === 'lecon_strategique') {
    folder = `lecons/${language}`;
    filename = `${moduleId}_${defiId}_lecon_strategique_${language}.mp3`;
  } else {
    folder = `modules/${language}`;
    filename = `${moduleId}_${defiId}_${contentType}_${language}.mp3`;
  }
  
  return `${SUPABASE_STORAGE_URL}/${folder}/${filename}`;
}
```

2. **`components/AudioSection.tsx`** - Détection automatique de la langue
```typescript
const { i18n } = useTranslation();
const currentLanguage = (i18n.language.startsWith('en') ? 'en' : 'fr') as 'fr' | 'en';

const { audioState, isLoading, play, pause } = useAudio({ 
  metadata, 
  language: currentLanguage 
});
```

3. **`screens/DefiScreen.tsx`** - QCM avec audio unique
```typescript
// Audio unique pour question + options
const { audioState, isLoading, play, pause } = useAudio({
  metadata: {
    moduleId: moduleId,
    defiId: defiId,
    contentType: 'question_complete'
  },
  language: currentLanguage
});
```

4. **`screens/DailyChallengeScreen.tsx`** - Audio daily challenges
```typescript
const { audioState, isLoading: isAudioLoading, play, pause } = useAudio({
  metadata: {
    templateId: challenge?.template_id,
    contentType: 'daily_challenge_complete'
  },
  language: currentLanguage
});
```

5. **`translations/en.json` et `translations/fr.json`** - Clé `_lang`
```json
{
  "_lang": "en",  // ou "fr"
  // ... reste des traductions
}
```

---

### 2. AUDIO FRANÇAIS - EN COURS ⚠️

#### 2.1 Audio Déjà Disponibles ✅

**Voix Adina (enfant) - 116 fichiers :**
- 41 Scenarios (`modules/fr/`)
- 41 Instructions (`modules/fr/`)
- 34 QCMs complets (`modules/fr/`)

**Voix Mentor (adulte) - 177 fichiers :**
- Uploadés manuellement dans `ftg/fr/` et `lecons/fr/`
- Détails exacts non documentés

#### 2.2 Audio à Générer 📝

**Fichiers de textes révisés et prêts :**

1. **✅ Leçons Stratégiques FR - 75 fichiers (Voix Mentor)**
   - Fichier : `/Users/gregorymittelette/Documents/Apex-Desktop/scripts/output/texts_lecons_strategiques_fr_REVISED.json`
   - Ponctuation révisée
   - Prêt pour génération TTS

2. **✅ FTG (Briefings) FR - 121 fichiers (Voix Mentor)**
   - Fichier : `/Users/gregorymittelette/Documents/Apex-Desktop/scripts/output/texts_ftg_fr.json`
   - À réviser pour ponctuation avant génération

3. **⚠️ Daily Challenges FR - 37 fichiers (Voix Adina)**
   - Fichier : `/Users/gregorymittelette/Documents/Apex-Desktop/scripts/output/daily_challenges_140_fr_extracted.json`
   - Seulement 37 sur 140 ont du contenu complet
   - 103 daily challenges français manquent de contenu (instructions, leçons, conseils vides dans les SQL)

#### 2.3 Scripts d'Extraction Créés
```
scripts/extract_lecons_strategiques_fr.py
scripts/extract_ftg_fr.py
scripts/extract_140_daily_challenges_fr.py
scripts/revise_140_en_punctuation.py (template pour FR)
```

---

## 🔧 PROBLÈMES RÉSOLUS

### Problème 1 : Daily Challenges 140 vs 4
**Symptôme :** Confusion sur le nombre de daily challenges français  
**Cause :** Seuls 4 templates étaient dans Supabase, mais 140 existent dans les fichiers SQL  
**Solution :** Extraction depuis `DAILY_CHALLENGES_140_FR_FINAL.sql`, mais seulement 37 ont du contenu complet

### Problème 2 : Audio QCM avec "bip" entre fichiers
**Symptôme :** Bruit de transition lors du merge question + options  
**Cause :** Différences de format audio (WAV vs MP3, sample rates différents)  
**Solution :** Conversion uniforme avec FFmpeg avant merge :
```bash
ffmpeg -i input.wav -ar 44100 -ac 2 -b:a 192k output.mp3
```

### Problème 3 : Audio coupé avec fade-in/fade-out
**Symptôme :** Début et fin de l'audio tronqués  
**Cause :** Filtres `afade` trop agressifs dans FFmpeg  
**Solution :** Suppression des filtres fade, merge direct

### Problème 4 : Leçons stratégiques ne jouaient pas
**Symptôme :** Audio des leçons stratégiques silencieux  
**Cause :** `defiId` incorrect (pas de re-render du composant)  
**Solution :** Ajout d'une `key` prop au `StrategicLessonModal` pour forcer le re-render

### Problème 5 : Structure des FTG dans translations
**Symptôme :** Extraction FTG échouait (0 résultats)  
**Cause :** Structure incorrecte assumée (`briefing.etapes` array vs `briefing.etape1`, `etape2` keys)  
**Solution :** Itération sur les clés `etapeX` au lieu d'un array

---

## 📁 FICHIERS IMPORTANTS

### Scripts Python
```
scripts/
├── extract_ftg_en.py
├── extract_ftg_fr.py
├── extract_lecons_strategiques_fr.py
├── extract_140_daily_challenges_en_v2.py
├── extract_140_daily_challenges_fr.py
├── revise_140_en_punctuation.py
├── UPLOAD_SCENARIOS_EN_REVISED.py
├── UPLOAD_INSTRUCTIONS_EN_REVISED.py
├── UPLOAD_QCM_EN_REVISED.py
├── UPLOAD_LECONS_EN.py
├── UPLOAD_DAILY_CHALLENGES_140_EN.py
└── UPLOAD_FTG_EN.py
```

### Fichiers de Sortie
```
scripts/output/
├── texts_scenarios_en_REVISED.json (41)
├── texts_instructions_en_REVISED.json (41)
├── texts_qcm_complete_en_REVISED.json (34)
├── texts_lecons_strategiques_en.json (75)
├── texts_daily_challenges_140_en_FINAL.json (140)
├── texts_ftg_en_REVISED.json (121)
├── texts_lecons_strategiques_fr_REVISED.json (75) ✅ PRÊT
├── texts_ftg_fr.json (121) ⚠️ À RÉVISER
└── daily_challenges_140_fr_extracted.json (37) ⚠️ INCOMPLET
```

---

## 🎯 PROCHAINES ÉTAPES

### Pour l'Utilisateur

1. **Générer audio français (Voix Mentor) :**
   - ✅ 75 Leçons Stratégiques FR
     - Fichier : `texts_lecons_strategiques_fr_REVISED.json`
     - Voix : Mentor (adulte, pédagogique)
   
2. **Réviser + Générer FTG FR :**
   - Réviser ponctuation du fichier `texts_ftg_fr.json`
   - Générer 121 fichiers audio (Voix Mentor)

3. **Compléter Daily Challenges FR :**
   - Rédiger le contenu manquant pour les 103 daily challenges français
   - Ou générer uniquement les 37 disponibles (Voix Adina)

### Scripts à Créer

Après génération des audios français :
```python
scripts/UPLOAD_LECONS_FR.py  # 75 fichiers
scripts/UPLOAD_FTG_FR.py     # 121 fichiers
scripts/UPLOAD_DAILY_CHALLENGES_FR.py  # 37 ou 140 fichiers
```

---

## 📊 STATISTIQUES FINALES

### Audio Anglais ✅
| Type | Quantité | Voix | Dossier Supabase |
|------|----------|------|------------------|
| Scenarios | 41 | Jenny | `modules/en/` |
| Instructions | 41 | Jenny | `modules/en/` |
| QCMs complets | 34 | Jenny | `modules/en/` |
| Leçons Stratégiques | 75 | Jenny | `lecons/en/` |
| Daily Challenges | 140 | Jenny | `daily_challenges/en/` |
| FTG (Briefings) | 121 | Jenny | `ftg/en/` |
| **TOTAL** | **452** | Jenny | - |

### Audio Français (État Actuel)
| Type | Quantité | Voix | État | Dossier Supabase |
|------|----------|------|------|------------------|
| Scenarios | 41 | Adina | ✅ Uploadé | `modules/fr/` |
| Instructions | 41 | Adina | ✅ Uploadé | `modules/fr/` |
| QCMs complets | 34 | Adina | ✅ Uploadé | `modules/fr/` |
| Leçons Stratégiques | 75 | Mentor | 📝 Prêt à générer | `lecons/fr/` |
| Daily Challenges | 37 | Adina | 📝 Prêt (partiel) | `daily_challenges/fr/` |
| FTG (Briefings) | 121 | Mentor | ⚠️ À réviser | `ftg/fr/` |
| **UPLOADÉ** | **116** | - | ✅ | - |
| **À GÉNÉRER** | **233** | - | 📝 | - |
| **TOTAL PRÉVU** | **349** | - | - | - |

---

## 🔑 INFORMATIONS TECHNIQUES

### Configuration ElevenLabs (Non utilisée - TTS externe)
```python
# Voix Adina (enfant)
VOICE_ID_ADINA = "FvmvwvObRqIHojkEGh5N"
VOICE_SETTINGS = {
    "stability": 0.70,
    "similarity_boost": 1.0,
    "style": 0.30,
    "use_speaker_boost": True
}

# Voix Mentor (adulte)
VOICE_ID_MENTOR = "F1toM6PcP54s45kOOAyV"
VOICE_SETTINGS = {
    "stability": 0.82,
    "similarity_boost": 1.00,
    "style": 0.08,
    "use_speaker_boost": True
}
```

### Configuration Supabase
```python
SUPABASE_URL = "https://wbnhtuktxccnxqqonryg.supabase.co"
SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." # Service role key
BUCKET_NAME = "Apex-audio"
```

### FFmpeg - Conversion WAV → MP3
```bash
ffmpeg -y -i input.wav \
  -ar 44100 \      # Sample rate
  -ac 2 \          # Stereo
  -b:a 192k \      # Bitrate
  -f mp3 \         # Format
  output.mp3
```

### FFmpeg - Merge Audio avec Silence
```bash
# Créer silence
ffmpeg -f lavfi -i anullsrc=r=44100:cl=stereo -t 1 -q:a 9 silence.mp3

# Convertir inputs
ffmpeg -i question.wav -ar 44100 -ac 2 -b:a 192k question.mp3
ffmpeg -i options.wav -ar 44100 -ac 2 -b:a 192k options.mp3

# Concaténer
echo "file 'question.mp3'" > concat.txt
echo "file 'silence.mp3'" >> concat.txt
echo "file 'options.mp3'" >> concat.txt
ffmpeg -f concat -safe 0 -i concat.txt -c copy output.mp3
```

---

## 🎨 RÈGLES DE RÉVISION PONCTUATION (Pour Référence)

### Transformations Appliquées
```python
# Bullets → virgules
text = text.replace('• ', ', ')

# Parenthèses → virgules
text = text.replace(' (', ', ')
text = text.replace(')', ',')

# Symboles → texte
text = text.replace('→', 'then')  # ou 'alors' en FR
text = text.replace('✅', '')
text = text.replace('□', '')
# ... autres emojis

# Newlines → espaces
text = text.replace('\n\n', ' ').replace('\n', ' ')

# Nettoyer
text = text.replace(',,', ',')
text = text.replace('  ', ' ')
text = text.strip()
```

### Format Daily Challenges
```
{titre}... Instructions... {instruction}... Goal... {lecon}... Tips... {conseil}
```

---

## 📝 NOTES IMPORTANTES

1. **Voix Jenny** : Utilisée pour TOUS les contenus anglais (cohérence)
2. **Voix Adina** : Voix enfant pour contenus éducatifs français (scenarios, instructions, QCMs)
3. **Voix Mentor** : Voix adulte pédagogique pour guidage français (FTG, leçons stratégiques)
4. **Format audio** : MP3, 44.1kHz, stéréo, 192kbps
5. **Pauses** : `...` (3 points) entre sections pour respiration TTS
6. **Naming convention** : `{module}_{defi}_{type}_{langue}.mp3`

---

## 🚨 ATTENTION

### Daily Challenges Français Incomplets
**Problème :** Seuls 37 daily challenges français sur 140 ont du contenu complet dans les fichiers SQL.

**Fichiers SQL vérifiés :**
- `DAILY_CHALLENGES_140_FR_COPIER_COLLER.sql` : 140 entrées mais champs vides
- `DAILY_CHALLENGES_140_FR_VERSION_1.sql` : 140 entrées mais champs vides
- `DAILY_CHALLENGES_140_FR_FINAL.sql` : 37 entrées avec contenu ✅

**Options :**
1. Générer uniquement les 37 disponibles
2. Traduire/adapter les 140 daily challenges anglais en français
3. Rédiger les 103 manquants

---

---

## 🚨 ALERTE IMPORTANTE - DAILY CHALLENGES EN INCOMPLETS

**Découverte le 19 novembre 2025 :**

Les 140 daily challenges anglais actuellement sur Supabase sont **INCOMPLETS** et **INCORRECTS** :

**❌ Problème :**
- **Manque** : La partie LECON_STRATEGIQUE (Goal) n'a jamais été incluse dans les fichiers audio
- **Ordre faux** : CONSEIL_CONTINUITE est lu à la place de LECON_STRATEGIQUE
- **Manque** : IMPACT_LONG_TERME n'est pas formaté correctement

**📊 Structure actuelle (FAUSSE) :**
```
Titre → Instructions → CONSEIL (appelé "Goal") → JSON brut
```

**📊 Structure correcte attendue :**
```
Titre → Instructions → LECON_STRATEGIQUE (Goal) → CONSEIL (Tips) → IMPACT (formaté)
```

**💡 Cause :**
L'extraction initiale n'a pas géré correctement le champ XP (nombre sans quotes) et a donc sauté un champ, décalant tous les index suivants.

**🔧 Solution requise :**
1. ✅ Refaire extraction complète avec les 4 parties
2. ⚠️ Réviser ponctuation  
3. ⚠️ Régénérer 140 fichiers audio avec Jenny
4. ⚠️ Re-uploader pour remplacer les fichiers incomplets

**📁 Fichiers préparés pour extraction correcte :**
- Script à créer dans nouveau chat
- Référence SQL : `DAILY_CHALLENGES_140_EN_TO_PASTE.sql`

**🔧 MÉTHODE D'EXTRACTION ET RÉVISION PONCTUATION :**

### Étape 1 : Extraction depuis SQL

**Important :** Le champ `xp` est un NOMBRE sans quotes, ce qui complique le parsing.

**Structure SQL :**
```sql
INSERT INTO daily_challenge_templates (
  id, titre, instruction, theme, 
  target_challenges, target_goals, xp, 
  lecon_strategique, conseil_continuite, impact_long_terme, 
  variables, language
)
VALUES (
  'COMM-01-EN',                    -- 0. id
  'LISTEN WITH ATTENTION',         -- 1. titre
  'Today, ALL DAY LONG...',        -- 2. instruction
  'communication',                 -- 3. theme
  '{"Shyness"...}',                -- 4. target_challenges (JSON)
  '{"Social relationships"...}',   -- 5. target_goals (JSON)
  30,                               -- 6. xp (NOMBRE SANS QUOTES !)
  'Really listening to others...',  -- 7. lecon_strategique (GOAL)
  'If you continue to listen...',  -- 8. conseil_continuite (TIPS)
  '{"People will listen MORE...}', -- 9. impact_long_terme (JSON)
  NULL,                            -- 10. variables
  'en'                             -- 11. language
);
```

**Code Python pour extraction correcte :**

```python
import json
import re
from pathlib import Path

# Lire le fichier SQL
sql_file = Path('DAILY_CHALLENGES_140_EN_TO_PASTE.sql')
with open(sql_file, 'r', encoding='utf-8') as f:
    content = f.read()

# Utiliser regex pour extraire ligne par ligne
# Pattern qui gère le champ XP (nombre)
pattern = r"VALUES \('([^']+)', '([^']+)', '((?:[^']|'')+)', '[^']+', \{[^\}]+\}, \{[^\}]+\}, (\d+), '((?:[^']|'')+)', '((?:[^']|'')+)', '(\{[^\}]+\})'"

challenges = []
inserts = content.split('INSERT INTO daily_challenge_templates')

for insert_block in inserts[1:]:
    match = re.search(pattern, insert_block, re.DOTALL)
    
    if match:
        template_id = match.group(1)
        title = match.group(2)
        instruction = match.group(3).replace("''", "'")
        # group(4) = xp (ignoré)
        lecon_strategique = match.group(5).replace("''", "'")
        conseil_continuite = match.group(6).replace("''", "'")
        impact_json = match.group(7)
        
        # Parser impact_long_terme (JSON array)
        impact_clean = impact_json.replace('{', '[').replace('}', ']')
        impact_list = eval(impact_clean)
        impact_text = ". ".join(impact_list)
        
        challenges.append({
            "template_id": template_id,
            "title": title,
            "instruction": instruction,
            "lecon_strategique": lecon_strategique,
            "conseil_continuite": conseil_continuite,
            "impact_long_terme": impact_text
        })

print(f"✅ {len(challenges)} challenges extraits")
```

### Étape 2 : Révision Ponctuation

**Règles de révision (CRITIQUES pour qualité TTS) :**

```python
def revise_text(text):
    """Révise le texte pour améliorer la qualité TTS"""
    
    # 1. Remplacer newlines par espaces
    text = text.replace('\n\n', ' ').replace('\n', ' ')
    
    # 2. Transformer bullets en texte fluide
    text = text.replace('• "', '').replace('"', '')
    text = text.replace('• ', ', ')  # Bullet → virgule
    
    # 3. Ajouter virgules après introductions
    for intro in ['Examples:', 'Example:', 'Technique:', 'Format:', 
                  'Questions:', 'Process:', 'Steps:', 'Rules:',
                  'Actions:', 'Ideas:', 'Alternatives:', 'Tips:']:
        text = text.replace(intro, intro[:-1] + ',')
    
    # 4. Uniformiser parenthèses avec virgules
    text = text.replace(' (', ', ')
    text = text.replace(')', ',')
    
    # 5. Nettoyer symboles
    text = text.replace('→', 'then')  # ou 'alors' en FR
    for emoji in ['✅', '□', '💧', '💰', '📅', '🔴', 
                  '😤', '👊', '🙌', '✌️', '|']:
        text = text.replace(emoji, '')
    
    # 6. Nettoyer doubles virgules/espaces
    text = text.replace(',,', ',')
    text = text.replace('..', '.')
    text = text.replace(', ,', ',')
    while '  ' in text:
        text = text.replace('  ', ' ')
    
    # 7. Trim
    return text.strip()
```

### Étape 3 : Construction du Texte Complet

```python
challenges_revised = []

for challenge in challenges:
    # Réviser chaque partie
    instruction_rev = revise_text(challenge['instruction'])
    lecon_rev = revise_text(challenge['lecon_strategique'])
    conseil_rev = revise_text(challenge['conseil_continuite'])
    impact_rev = revise_text(challenge['impact_long_terme'])
    
    # Construire texte complet avec pauses (...)
    full_text = (
        f"{challenge['title']}... "
        f"Instructions... {instruction_rev}... "
        f"Goal... {lecon_rev}... "
        f"Tips... {conseil_rev}... "
        f"Impact... {impact_rev}"
    )
    
    safe_id = challenge['template_id'].replace('-', '_').lower()
    
    challenges_revised.append({
        "template_id": challenge['template_id'],
        "title": challenge['title'],
        "content_type": "daily_challenge",
        "text": full_text,
        "filename": f"daily_challenge_{safe_id}.mp3"
    })

# Sauvegarder
with open('texts_daily_challenges_140_en_CORRECT.json', 'w', encoding='utf-8') as f:
    json.dump(challenges_revised, f, ensure_ascii=False, indent=2)
```

**Format final du texte pour TTS :**
```
LISTEN WITH ATTENTION... Instructions... Today, ALL DAY LONG, when someone 
speaks to you, parent, teacher, friend, listen with ATTENTION. Show your 
interest by looking them in the eyes, nodding your head, and letting them 
finish BEFORE you respond. Count to 3 in your head before speaking.... 
Goal... Really listening to others is a SUPERPOWER. When you listen with 
attention, people feel important and respected. You saw today how they 
reacted differently! Those who listen well are loved and respected by 
everyone.... Tips... If you continue to listen with attention EVERY DAY 
for 1 week, you'll see incredible changes in your relationships. People 
will listen to you more too!... Impact... People will listen MORE when 
you speak. Your friends will trust you more. You'll become someone people 
listen to and respect. You'll make friends more easily
```

**⚠️ Points d'attention :**
1. Les `...` (3 points) créent des pauses naturelles pour le TTS
2. La révision de ponctuation est CRITIQUE - ne pas la négliger
3. Vérifier manuellement quelques exemples après extraction
4. Le champ XP (nombre) complique le parsing - utiliser regex robuste

---

**Document créé le :** 18 novembre 2025  
**Dernière mise à jour :** 19 novembre 2025  
**Statut :** ⚠️ Audio anglais incomplet (daily challenges à refaire), audio français en cours (116/349)

