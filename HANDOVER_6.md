# HANDOVER 6 - Prochaine étape : TTS/STT + AI Validator

**Date**: 17 novembre 2025  
**Statut**: PRÊT pour implémentation TTS/STT + AI Validator

---

## 🎯 CONTEXTE ACTUEL

L'application Apex est fonctionnelle avec :
- ✅ Mentor Dashboard (mobile + desktop) entièrement traduit FR/EN
- ✅ Système de défis quotidiens (2 par semaine : dimanche + mercredi)
- ✅ Système de modules (M1 à M19)
- ✅ Questionnaire parent pour personnalisation des défis
- ✅ Création de défis personnalisés par le mentor (avec thèmes)
- ✅ Filtrage intelligent du "Recent Progress" (SOUMIS, RÉVISION, 3 derniers VALIDÉS)
- ✅ Bouton "✨ Personnaliser" pour accéder aux réglages avancés

---

## 🚀 PROCHAINE ÉTAPE : TTS/STT + AI VALIDATOR

### **Décisions techniques prises :**

#### **1. Stack technologique**
- **Gemini 1.5 Flash** : Validation IA + feedbacks personnalisés (~1€/mois pour 10k feedbacks)
- **Google Cloud TTS (WaveNet)** : Vocalisation des contenus (~8-30€/mois)
- **Google Cloud STT** : Réponses vocales de l'enfant

**💰 Budget estimé : 50-100€/mois**

#### **2. Périmètre TTS**
- ✅ Contenus **statiques** de l'app (instructions, leçons, défis)
- ✅ Feedbacks **IA vocalisés** (haute qualité WaveNet)
- ✅ Option pour l'enfant d'écouter au lieu de lire

#### **3. Périmètre STT**
- ✅ L'enfant peut **répondre vocalement** aux défis
- ✅ Transcription automatique → sauvegarde en texte dans la DB

---

## 📋 QUESTIONS EN SUSPENS

### **1. Défis quotidiens et modules**
**Question posée** : Les défis doivent-ils être adaptés aux modules vus ou rester diversifiés ?

**Options discutées :**
- **A)** Indépendants à 100% (diversité max)
- **B)** Adaptés au module actif (cohérence max)
- **C)** Mix 80/20 (80% diversifiés + 20% adaptés)
- **D)** Laisser l'IA faire les liens dans ses feedbacks (sans changer les défis)

**Statut** : ⏸️ **DÉCISION EN ATTENTE**

---

## 🗂️ ARCHITECTURE ACTUELLE

### **Tables Supabase principales**

#### `child_profiles`
Stocke les données du questionnaire parent pour personnalisation :
```sql
- best_friend
- favorite_activity
- favorite_game
- addiction_type
- addiction_detail
- main_strength
- main_challenge_1
- main_challenge_2
- parent_goal_1
- parent_goal_2
- sibling_name
- sibling_age
- parent_notes
```

#### `daily_challenges`
Stocke les défis quotidiens assignés aux explorateurs :
```sql
- id (UUID)
- explorer_id (TEXT)
- template_id (TEXT)
- challenge_date (DATE)
- status (TEXT) -- 'pending', 'completed'
- title (TEXT) -- personnalisé
- description (TEXT) -- personnalisé
- lecon_strategique (TEXT)
- conseil_continuite (TEXT)
- impact_long_terme (TEXT[])
- report_what_did (TEXT) -- réponse explorateur
- report_how_went (TEXT) -- réponse explorateur
- report_what_learned (TEXT) -- réponse explorateur
- self_rating (INTEGER) -- 1-5
- mentor_comment (TEXT) -- feedback mentor
- completed_at (TIMESTAMPTZ)
```

#### `module_challenges`
Stocke les défis de modules (M1-M19) :
```sql
- id (UUID)
- explorer_id (TEXT)
- module_id (TEXT)
- challenge_id (TEXT)
- status (TEXT) -- 'locked', 'unlocked', 'in_progress', 'completed'
- completion_type (TEXT) -- 'COMPLETION_IMMEDIATE', 'REVISION_DEMANDEE'
- response_text (TEXT) -- réponse explorateur
- parent_feedback (TEXT) -- feedback mentor
- unlocked_at (TIMESTAMPTZ)
- completed_at (TIMESTAMPTZ)
```

### **Fonction SQL clé**
`generate_daily_challenge_for_explorer(p_explorer_id TEXT, p_language TEXT)`
- Récupère les données du questionnaire parent
- Sélectionne un template aléatoire (non utilisé depuis 60 jours)
- Remplace les variables `{best_friend}`, `{favorite_activity}`, etc.
- Insère le défi personnalisé dans `daily_challenges`

---

## 🎨 ÉCRANS PRINCIPAUX

### **1. Mentor Dashboard** (`MentorDashboardScreen.tsx`)
- Liste des explorateurs avec XP, PIN, statut
- "Recent Progress" : défis en attente (SOUMIS, RÉVISION) + 3 derniers validés
- "Recent Challenges" : défis quotidiens récents
- Badge "Il y a X jours" pour les défis urgents
- Bouton "✨ Personnaliser" → `AdvancedSettingsScreen`

### **2. Advanced Settings** (`AdvancedSettingsScreen.tsx`)
Deux options :
- 📝 **Modifier/Compléter le questionnaire** → `ParentQuestionnaireScreen`
- 📅 **Proposer un défi quotidien** → `CreateDailyChallengeScreen`

### **3. Create Daily Challenge** (`CreateDailyChallengeScreen.tsx`)
- Titre + Instructions (obligatoires)
- Sélecteur de thème (8 thèmes : Communication, Autonomie, Créativité, etc.)
- Section pédagogique (optionnelle) :
  - Leçon stratégique (pour l'enfant)
  - Conseil de continuité
  - Impact à long terme (max 3)
- **Logique** : Le défi remplace le prochain défi automatique (3 jours après le dernier)

### **4. Daily Challenge View** (`DailyChallengeViewModal.tsx`)
Modal affichant :
- Titre + Description du défi
- Leçon stratégique (avant)
- Conseil de continuité (après)
- Impact à long terme
- Réponses de l'explorateur (`report_what_did`, `report_how_went`, `report_what_learned`, `self_rating`)
- Feedback du mentor (`mentor_comment`)

---

## 🔧 SERVICES PRINCIPAUX

### `dataService.ts`
Fonctions clés à connaître pour TTS/STT :

```typescript
// Défis quotidiens
fetchExplorerRecentChallenges(explorerId: string): Promise<ExplorerDailyChallenge[]>
createCustomDailyChallenge(data: CustomDailyChallengeData): Promise<{success, error?, challengeId?}>

// Profil enfant
getChildProfile(explorerId: string): Promise<ChildProfile | null>
saveParentQuestionnaire(explorerId: string, data: Partial<ChildProfile>): Promise<boolean>

// Modules
fetchModuleChallenges(explorerId: string): Promise<ModuleChallenge[]>
submitModuleChallengeResponse(challengeId: string, responseText: string): Promise<boolean>
```

---

## 🎯 TÂCHES POUR LE PROCHAIN CHAT (TTS/STT)

### **Phase 1 : Configuration Google Cloud**
1. Activer **Google Cloud TTS API** (WaveNet voices)
2. Activer **Google Cloud STT API**
3. Créer un service account + JSON key
4. Ajouter les credentials dans les variables d'environnement

### **Phase 2 : Backend TTS**
1. Créer un endpoint `/api/tts` qui :
   - Reçoit du texte
   - Appelle Google Cloud TTS
   - Retourne l'audio en base64 ou URL
2. Implémenter un système de **cache** pour les contenus statiques (économiser l'API)

### **Phase 3 : Backend STT**
1. Créer un endpoint `/api/stt` qui :
   - Reçoit un fichier audio (blob)
   - Appelle Google Cloud STT
   - Retourne le texte transcrit

### **Phase 4 : Frontend TTS (React Native)**
1. Ajouter un bouton 🔊 sur les écrans de défis/modules
2. Utiliser `expo-av` pour jouer l'audio
3. Afficher un loader pendant la génération TTS
4. Gérer les erreurs réseau

### **Phase 5 : Frontend STT (React Native)**
1. Utiliser `expo-av` pour enregistrer l'audio
2. Ajouter un bouton 🎤 pour enregistrer
3. Envoyer l'audio au backend `/api/stt`
4. Afficher la transcription + permettre la correction manuelle

### **Phase 6 : AI Validator (Gemini)**
1. Créer un endpoint `/api/ai-validator` qui :
   - Reçoit la réponse de l'enfant + contexte du défi
   - Récupère le profil enfant (`child_profiles`)
   - Appelle Gemini 1.5 Flash avec un prompt structuré
   - Retourne un feedback personnalisé + score
2. Option dans le Mentor Dashboard : "Activer l'évaluation automatique"

---

## 📦 DÉPENDANCES À AJOUTER

```bash
# Backend (si Node.js/Express)
npm install @google-cloud/text-to-speech @google-cloud/speech

# Frontend (React Native)
npm install expo-av
```

---

## 💡 OPTIMISATIONS FUTURES

### **Cache TTS intelligent**
- Générer les audios des contenus statiques **une seule fois**
- Stocker dans un bucket (Google Cloud Storage ou Supabase Storage)
- Servir directement sans appeler l'API

### **Personnalisation vocale**
- Adapter la voix selon l'âge de l'enfant (plus grave/aigu)
- Ajouter des variations de ton (enthousiaste, calme, etc.)

### **AI Validator avancé**
- Intégrer les données du questionnaire parent dans le prompt Gemini
- Adapter les feedbacks selon les forces/défis de l'enfant
- Mentionner le frère/soeur ou le meilleur ami dans les encouragements

---

## 🚨 POINTS D'ATTENTION

### **1. Coûts**
- Surveiller les appels API (TTS/STT/Gemini)
- Implémenter des limites par utilisateur si nécessaire

### **2. Latence**
- TTS peut prendre 1-3 secondes → afficher un loader
- STT peut prendre 2-5 secondes → afficher un spinner

### **3. Qualité audio**
- Vérifier la qualité WaveNet sur différents devices
- Tester sur iOS + Android + Web

### **4. Privacy**
- Ne jamais stocker les audios bruts de l'enfant
- Supprimer les fichiers temporaires après transcription

---

## 📊 UTILISATION ACTUELLE DU QUESTIONNAIRE PARENT

**OUI, le questionnaire est utilisé !**

La fonction SQL `generate_daily_challenge_for_explorer` :
1. Récupère les données de `child_profiles`
2. Remplace les variables dans les défis :
   - `{best_friend}` → "Juan"
   - `{favorite_activity}` → "le foot"
   - `{favorite_game}` → "Minecraft"
   - `{addiction_type}` → "les écrans"
   - etc.

**💡 Potentiel d'amélioration avec l'IA :**
- L'AI Validator pourrait adapter ses feedbacks selon :
  - Les forces de l'enfant (`main_strength`)
  - Ses défis (`main_challenge_1`, `main_challenge_2`)
  - Les objectifs du parent (`parent_goal_1`, `parent_goal_2`)
  - Son contexte familial (`sibling_name`, `sibling_age`)

---

## ✅ CHECKLIST AVANT DE COMMENCER TTS/STT

- [x] Application fonctionnelle (Mentor + Explorer)
- [x] Base de données stable
- [x] Traductions FR/EN complètes
- [x] Questionnaire parent implémenté
- [x] Défis personnalisés créables par le mentor
- [ ] Compte Google Cloud actif
- [ ] APIs TTS/STT/Gemini activées
- [ ] Service account créé
- [ ] Variables d'environnement configurées

---

## 🎯 OBJECTIF FINAL

Une application où :
1. L'enfant peut **écouter** tous les contenus (TTS)
2. L'enfant peut **répondre vocalement** (STT)
3. L'IA valide automatiquement les réponses (Gemini)
4. Les feedbacks sont **personnalisés** selon le profil
5. Le mentor peut **corriger** les évaluations IA si besoin

**Budget total estimé : 50-100€/mois pour 500-1000 utilisateurs actifs**

---

**Prêt pour le prochain chat ! 🚀**




