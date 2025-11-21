# 🎤 Plan d'Implémentation TTS avec ElevenLabs

## 🎯 Objectif

Ajouter de l'**audio pré-enregistré avec ElevenLabs** pour les contenus **STATIQUES** de l'application Apex (défis, modules, instructions).

Les contenus **DYNAMIQUES** (feedback IA, commentaires mentors) restent en **texte uniquement**.

---

## ✅ Décisions Prises

### 1. **Audio UNIQUEMENT pour le contenu statique**

#### **AVEC Audio** 🔊
- ✅ Titres des défis quotidiens : "Aide une mamie"
- ✅ Instructions des défis : "Trouve une personne âgée..."
- ✅ Questions des rapports : "Qu'est-ce que tu as fait ?"
- ✅ Briefings des modules : "Bienvenue dans La Boîte à Outils Mathématique..."
- ✅ Leçons stratégiques : Explications pédagogiques des modules

#### **SANS Audio** (reste en texte)
- ❌ Feedback de l'IA : "Bravo Antoine ! Ta réponse montre..."
- ❌ Commentaires du mentor : "Super travail, continue..."
- ❌ Réponses de l'explorateur

---

### 2. **Nombre de voix : À DÉCIDER** 🤔

#### **Option A : UNE SEULE voix (Fille 11 ans)** ⭐ RECOMMANDÉ
**Avantages** :
- ✅ Cohérence et identité forte
- ✅ Lien émotionnel avec un "pair"
- ✅ Plus simple à gérer (1 seule voix)
- ✅ Moins de décisions à prendre

**Voix suggérées** :
- **Français** : "Alice" (ElevenLabs) ou voix clonée
- **Anglais** : "Bella" ou "Emily"

**Ton adapté selon le contenu** :
- Enthousiaste pour les défis
- Posé pour les briefings
- Pédagogique pour les leçons

---

#### **Option B : DEUX voix (Fille 11 ans + Mentor adulte)**
**Avantages** :
- ✅ Distinction claire : pair (défis) vs autorité (leçons)
- ✅ Plus de crédibilité pour les concepts complexes

**Répartition** :
- **Voix Jeune** : Défis quotidiens, instructions, questions
- **Voix Mentor** : Briefings modules, leçons stratégiques

**Voix suggérées** :
- **Français Jeune** : "Alice"
- **Français Mentor** : "Antoine" ou "Charlotte"
- **Anglais Jeune** : "Bella" ou "Emily"
- **Anglais Mentor** : "Adam" ou "Rachel"

---

## 📊 Volume de Contenus à Enregistrer

### **Estimation totale** : ~800 fichiers audio

#### **Défis Quotidiens** (~400 fichiers)
- 280 défis × (titre + instructions) × 2 langues
- Exemple : `defi_1_title_fr.mp3`, `defi_1_instructions_fr.mp3`

#### **Modules** (~300 fichiers)
- 15 modules × briefing × 2 langues
- ~20-30 défis par module × (titre + instructions) × 2 langues
- Leçons stratégiques × 2 langues

#### **Daily Challenges** (~100 fichiers)
- Questions de rapport × 2 langues
- "Qu'est-ce que tu as fait ?", "Comment ça s'est passé ?", etc.

---

## 💰 Coûts ElevenLabs

### **Plans disponibles**

| Plan | Prix | Caractères/mois | Audio estimé |
|------|------|----------------|--------------|
| **Gratuit** | 0€ | 10,000 | ~20-30 audios |
| **Starter** | 5$/mois | 30,000 | ~60-80 audios |
| **Creator** | 22$/mois | 100,000 | ~200-250 audios |
| **Pro** | 99$/mois | 500,000 | ~1000+ audios |

### **Stratégie Recommandée**

#### **Phase 1 : Test (Mois 1)** - Plan Gratuit
- Enregistrer les **10 défis quotidiens les plus assignés**
- Test avec 2-3 explorateurs
- Validation du concept

#### **Phase 2 : Expansion (Mois 2-4)** - Plan Creator (22$/mois)
- Enregistrer **50-80 défis par mois**
- Prioriser par popularité
- En 3-4 mois → 100% des défis ont l'audio

#### **OU : Enregistrement Massif** - Plan Pro (1 mois)
- Tout enregistrer en 1 mois
- Puis downgrade au plan Starter pour les nouveaux contenus

---

## 🛠️ Workflow d'Enregistrement

### **Étape 1 : Extraction des Textes**
Un script extrait tous les textes de la DB Supabase dans un fichier CSV :

```csv
id,type,voice_type,language,text,filename
1,title,young,fr,"Aide une mamie","defi_1_title_fr.mp3"
1,instructions,young,fr,"Trouve une personne âgée...","defi_1_instructions_fr.mp3"
1,title,young,en,"Help a grandma","defi_1_title_en.mp3"
m1,briefing,mentor,fr,"Bienvenue dans...","module_1_briefing_fr.mp3"
```

**Colonne `voice_type`** : `young` ou `mentor` (si 2 voix)

---

### **Étape 2 : Génération Audio avec ElevenLabs**

#### **Option A : Interface Web (Manuel)** ⭐ RECOMMANDÉ pour débuter
1. Ouvrir [elevenlabs.io](https://elevenlabs.io)
2. Choisir la voix (ex: "Alice")
3. Copier-coller le texte du CSV
4. Générer → Télécharger
5. Renommer selon le CSV : `defi_1_title_fr.mp3`

**Temps** : ~2 min par audio  
**Avantages** : Contrôle qualité, facile

---

#### **Option B : Script Automatique (API)** - Plus tard
Un script automatise :
1. Lit le CSV
2. Appelle l'API ElevenLabs pour chaque ligne
3. Télécharge et renomme les MP3 automatiquement

**Temps** : Quelques heures pour 800 audios  
**Coût** : Selon le plan ElevenLabs  
**Avantages** : Rapide, reproductible

---

### **Étape 3 : Upload dans Supabase Storage**

#### **Structure des dossiers** :
```
apex-audio/
  ├── defis/
  │   ├── defi_1_title_fr.mp3
  │   ├── defi_1_title_en.mp3
  │   ├── defi_1_instructions_fr.mp3
  │   ├── defi_1_instructions_en.mp3
  │   └── ...
  ├── modules/
  │   ├── module_1_briefing_fr.mp3
  │   ├── module_1_briefing_en.mp3
  │   └── ...
  └── daily_challenges/
      ├── question_what_did_fr.mp3
      ├── question_how_went_fr.mp3
      └── ...
```

#### **Méthodes d'upload** :

**Option A : Interface Web Supabase** (Simple)
1. Créer le bucket `apex-audio` (public)
2. Uploader les fichiers manuellement par dossier

**Option B : Script d'Upload** (Automatique)
Un script :
1. Lit le dossier local avec les MP3
2. Upload automatiquement dans Supabase Storage
3. Récupère les URLs publiques

---

### **Étape 4 : Mise à Jour de la Base de Données**

#### **Migration SQL** : Ajouter colonnes `audio_url`

```sql
-- Défis quotidiens / modules
ALTER TABLE defis 
ADD COLUMN IF NOT EXISTS audio_title_url_fr TEXT,
ADD COLUMN IF NOT EXISTS audio_title_url_en TEXT,
ADD COLUMN IF NOT EXISTS audio_instructions_url_fr TEXT,
ADD COLUMN IF NOT EXISTS audio_instructions_url_en TEXT;

-- Modules
ALTER TABLE modules 
ADD COLUMN IF NOT EXISTS audio_briefing_url_fr TEXT,
ADD COLUMN IF NOT EXISTS audio_briefing_url_en TEXT;

-- Daily challenges (questions statiques)
CREATE TABLE IF NOT EXISTS daily_challenge_audio (
    id SERIAL PRIMARY KEY,
    question_key TEXT NOT NULL, -- 'what_did', 'how_went', 'what_learned'
    audio_url_fr TEXT,
    audio_url_en TEXT
);
```

#### **Peuplement de la DB**

**Option A : SQL Manuel**
```sql
UPDATE defis 
SET audio_title_url_fr = 'https://xyz.supabase.co/storage/v1/object/public/apex-audio/defis/defi_1_title_fr.mp3',
    audio_title_url_en = 'https://xyz.supabase.co/storage/v1/object/public/apex-audio/defis/defi_1_title_en.mp3'
WHERE id = 1;
```

**Option B : Script Automatique**
Un script lit le dossier uploadé et met à jour la DB avec toutes les URLs.

---

## 📱 Intégration dans l'App

### **Composant `AudioPlayer`**

Un composant React Native réutilisable :

```typescript
interface AudioPlayerProps {
    audioUrl: string | null;
    text: string; // Texte affiché (fallback si pas d'audio)
}

// Usage:
<AudioPlayer 
    audioUrl={defi.audio_title_url_fr}
    text={defi.titre}
/>
```

**Comportement** :
- Si `audioUrl` existe → Affiche le texte + bouton 🔊
- Au clic → Joue l'audio
- Si pas d'audio → Affiche juste le texte

---

### **Écrans Concernés**

1. **`DailyChallengeScreen`** : Titre + instructions du défi
2. **`DailyReportScreen`** : Questions ("Qu'est-ce que tu as fait ?")
3. **`DefiScreen`** : Titre + instructions des défis de module
4. **`ModuleScreen`** : Briefing du module
5. **`StrategicLessonModal`** : Leçons stratégiques

---

## 🎨 UX Proposée

### **Exemple : Écran Défi Quotidien**

```
┌─────────────────────────────────────────┐
│  📝 Défi Quotidien                      │
│                                         │
│  🎤 Aide une mamie           [🔊]       │
│  ─────────────────────────────────      │
│                                         │
│  📋 Instructions              [🔊]      │
│  Trouve une personne âgée dans ton      │
│  quartier et propose-lui ton aide...    │
│                                         │
│  [Commencer le Défi]                    │
└─────────────────────────────────────────┘
```

**Interactions** :
1. L'explorateur voit le texte + bouton 🔊
2. Il clique sur 🔊 → L'audio se joue
3. Pendant la lecture → Bouton devient 🔇 (pause)
4. Peut lire le texte en même temps (ou sans audio)

---

## 🚀 Plan d'Action

### **Phase 0 : Décision** 🤔
- [ ] Choisir : **1 voix** ou **2 voix** ?
- [ ] Tester 3-5 voix ElevenLabs et choisir

### **Phase 1 : Backend (Dev)** 💻
- [ ] Créer migration SQL (colonnes `audio_url`)
- [ ] Créer bucket Supabase Storage `apex-audio`
- [ ] Générer CSV avec tous les textes à enregistrer

### **Phase 2 : Enregistrement Test** 🎤
- [ ] Enregistrer 10 défis populaires avec ElevenLabs (Plan Gratuit)
- [ ] Upload dans Supabase
- [ ] Mettre à jour la DB avec les URLs

### **Phase 3 : Frontend (Dev)** 📱
- [ ] Créer composant `AudioPlayer`
- [ ] Intégrer dans `DailyChallengeScreen`
- [ ] Intégrer dans `DefiScreen`
- [ ] Intégrer dans `ModuleScreen`

### **Phase 4 : Test Utilisateur** 👶
- [ ] Tester avec 2-3 explorateurs
- [ ] Collecter feedback
- [ ] Ajuster si nécessaire

### **Phase 5 : Production Massive** 🏭
- [ ] Souscrire au plan Creator/Pro
- [ ] Enregistrer tous les défis (800 audios)
- [ ] Upload et mise à jour DB
- [ ] Déploiement final

---

## 📋 Livrables Attendus

### **1. Script d'Extraction CSV**
Génère le fichier CSV avec tous les textes à enregistrer.

### **2. Migration SQL**
Ajoute les colonnes `audio_url` dans les tables.

### **3. Composant AudioPlayer**
Composant React Native réutilisable.

### **4. Script d'Upload (Optionnel)**
Automatise l'upload des MP3 dans Supabase.

### **5. Script de Mise à Jour DB (Optionnel)**
Automatise l'insertion des URLs dans la DB.

---

## ❓ Questions à Résoudre

1. **Nombre de voix** : 1 (fille 11 ans) ou 2 (fille + mentor) ?
2. **Priorité d'enregistrement** : Quels 10-20 défis en premier ?
3. **Workflow** : Manuel (interface web) ou automatisé (API) ?
4. **Budget** : Quel plan ElevenLabs ?

---

## 📞 Support

- **ElevenLabs Docs** : https://elevenlabs.io/docs
- **Supabase Storage** : https://supabase.com/docs/guides/storage
- **React Native Sound** : https://github.com/zmxv/react-native-sound (pour jouer l'audio)

---

## ✅ Prêt à Commencer !

**Prochaine étape** : Décider du nombre de voix et choisir les voix ElevenLabs à tester ! 🎤



