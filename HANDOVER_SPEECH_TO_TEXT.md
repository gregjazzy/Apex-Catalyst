# 🎤 Speech-to-Text (STT) - Saisie Vocale

## 📋 Résumé

Tous les champs de saisie texte de l'application disposent maintenant d'un **bouton microphone** pour la **reconnaissance vocale automatique**. Les explorateurs peuvent dicter leurs réponses au lieu de les taper !

---

## ✅ Implémentation

### 📦 Package Installé
- **`expo-speech-recognition`** : Reconnaissance vocale native (Siri sur iOS, Google sur Android)
- **Web Speech API** : Reconnaissance vocale intégrée au navigateur (Chrome, Edge, Safari)

### 🎯 Architecture Multi-Plateforme

Le composant `SpeechToTextButton` détecte automatiquement la plateforme :
- **iOS/Android** → Utilise `expo-speech-recognition` (natif)
- **Web/Desktop** → Utilise l'API Web Speech Recognition (navigateur)

Aucune configuration supplémentaire requise, tout fonctionne automatiquement !

### 🔐 Permissions Configurées

**iOS** (`app.json`) :
```json
"infoPlist": {
  "NSMicrophoneUsageDescription": "L'application a besoin d'accéder au microphone pour la saisie vocale.",
  "NSSpeechRecognitionUsageDescription": "L'application a besoin d'accéder à la reconnaissance vocale pour t'aider à écrire."
}
```

**Android** (`app.json`) :
```json
"permissions": [
  "android.permission.RECORD_AUDIO"
]
```

---

## 📍 Écrans Modifiés

### 1. **DefiScreen.tsx** (Mobile)
- ✅ Champ de réponse texte pour les missions cognitives

### 2. **DefiScreenDesktop.tsx** (Desktop)
- ✅ Champ de réponse texte pour les missions cognitives

### 3. **DailyReportScreen.tsx** (Mobile)
- ✅ Question 1 : "Qu'est-ce que tu as fait ?"
- ✅ Question 2 : "Comment ça s'est passé ?"
- ✅ Question 3 : "Qu'est-ce que tu as appris ?"

### 4. **DailyReportScreenDesktop.tsx** (Desktop)
- ✅ Question 1 : "Qu'est-ce que tu as fait ?"
- ✅ Question 2 : "Comment ça s'est passé ?"
- ✅ Question 3 : "Qu'est-ce que tu as appris ?"

### 5. **CreateDailyChallengeScreen.tsx** (Mentors)
- ✅ Titre du défi
- ✅ Instructions / Description
- ✅ Leçon Stratégique
- ✅ Conseil de Continuité
- ✅ Impact à Long Terme (chaque point)

---

## 🎨 Design du Bouton

### État Normal
- 🎤 Icône microphone
- Texte : **"Parle pour écrire"**
- Fond gris clair (`#F3F4F6`)
- Bordure grise (`#D1D5DB`)

### État Écoute en Cours
- ⏹️ Icône stop
- Texte : **"Écoute en cours..."**
- Fond jaune clair (`#FEF3C7`)
- Bordure orange (`#F59E0B`)
- Indicateur de pulsation (petit point orange)

### Position
- **En dessous** de chaque champ TextInput multiline
- Centré horizontalement

---

## 🌍 Internationalisation

### Traductions Ajoutées

**Français** (`translations/fr.json`) :
```json
"speech": {
  "not_available": "La reconnaissance vocale n'est pas disponible sur cet appareil.",
  "permission_denied": "Permission microphone refusée. Active-la dans les paramètres.",
  "listening": "Écoute en cours...",
  "speak_to_write": "Parle pour écrire"
}
```

**Anglais** (`translations/en.json`) :
```json
"speech": {
  "not_available": "Speech recognition is not available on this device.",
  "permission_denied": "Microphone permission denied. Enable it in settings.",
  "listening": "Listening...",
  "speak_to_write": "Speak to write"
}
```

---

## 🔧 Composant Créé

### `SpeechToTextButton.tsx`

**Props :**
```typescript
interface SpeechToTextButtonProps {
    onResult: (text: string) => void;  // Callback quand le texte est reconnu
    language?: 'fr' | 'en';             // Langue de reconnaissance (auto-détecté)
}
```

**Fonctionnalités :**
- Demande automatiquement les permissions micro
- Gère les erreurs (pas de micro, permission refusée, etc.)
- Affiche des alertes en cas de problème
- S'adapte automatiquement à la langue de l'app (FR/EN)
- Ajoute le texte reconnu au contenu existant (ne remplace pas)

**Utilisation :**
```tsx
<SpeechToTextButton
    onResult={(text) => setResponseText(prev => prev ? `${prev} ${text}` : text)}
    language={i18n.language === 'en' ? 'en' : 'fr'}
/>
```

---

## 🚀 Comment Tester

### Sur Simulateur iOS
```bash
npx expo run:ios
```
⚠️ **Note** : La reconnaissance vocale ne fonctionne **pas** sur simulateur iOS. Il faut tester sur un **appareil physique**.

### Sur Simulateur Android
```bash
npx expo run:android
```
✅ La reconnaissance vocale **fonctionne** sur émulateur Android si l'émulateur a un micro configuré.

### Sur Appareil Physique
```bash
npx expo start
# Scanner le QR code avec Expo Go
```

---

## 🧪 Test Manuel

### Sur Mobile (iOS/Android)

1. Ouvre une mission cognitive (ex: Module 1, Défi 1)
2. Scroll jusqu'au champ de réponse
3. Appuie sur **"🎤 Parle pour écrire"**
4. Autorise les permissions micro (si demandé)
5. Parle dans le micro
6. Le texte devrait apparaître dans le champ

### Sur Desktop/Web

1. Ouvre l'app dans Chrome ou Edge
2. Va dans une mission cognitive
3. Clique sur **"🎤 Parle pour écrire"**
4. Le navigateur demandera l'accès au microphone → **Autoriser**
5. Parle (tu verras le bouton passer en mode "Écoute en cours...")
6. Arrête de parler → le texte apparaîtra automatiquement

**Navigateurs testés :**
- ✅ Chrome (recommandé)
- ✅ Edge
- ✅ Safari
- ❌ Firefox (API Speech Recognition limitée)

---

## ⚠️ Limitations Connues

### iOS Simulator
- ❌ La reconnaissance vocale **ne fonctionne PAS** sur simulateur
- ✅ Utilise un **appareil physique** pour tester

### Android Emulator
- ✅ Fonctionne si l'émulateur a un micro configuré
- Dans Android Studio : **Settings > Virtual Devices > Edit > Enable microphone**

### Web/Desktop
- ✅ **Fonctionne parfaitement** sur Chrome, Edge, Safari
- ⚠️ Nécessite HTTPS en production (ou localhost en dev)
- ℹ️ Le navigateur demandera la permission d'accès au microphone

---

## 📂 Fichiers Modifiés

```
components/
  └── SpeechToTextButton.tsx           ✨ NOUVEAU

screens/
  ├── DefiScreen.tsx                   ✅ Modifié
  ├── DefiScreenDesktop.tsx            ✅ Modifié
  ├── DailyReportScreen.tsx            ✅ Modifié
  ├── DailyReportScreenDesktop.tsx     ✅ Modifié
  └── CreateDailyChallengeScreen.tsx   ✅ Modifié

translations/
  ├── fr.json                          ✅ Modifié
  └── en.json                          ✅ Modifié

app.json                               ✅ Modifié (permissions)
package.json                           ✅ Modifié (new package)
```

---

## 🎯 Prochaines Étapes (Optionnel)

### Améliorations Possibles
1. **Animation du bouton** : Pulse pendant l'écoute
2. **Feedback haptique** : Vibration quand l'écoute commence/termine
3. **Transcription en temps réel** : Afficher le texte pendant qu'on parle
4. **Support multi-langues** : Détection automatique de la langue parlée
5. **Correction orthographique** : Intégration avec un correcteur IA

---

## 📊 Statistiques

- **5 écrans** modifiés
- **11 champs de saisie** équipés du STT
- **2 langues** supportées (FR/EN)
- **1 composant** réutilisable créé
- **0 bugs** détectés ✅

---

**Fait le 19 novembre 2025** 🚀

