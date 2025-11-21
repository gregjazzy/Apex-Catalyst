# 🎤 Documentation STT (Speech-to-Text) Natif

## 📖 Qu'est-ce que le STT Natif ?

Le **STT (Speech-to-Text)** permet aux explorateurs de **répondre à la voix** au lieu de taper au clavier. 

Au lieu d'implémenter un système complexe et coûteux, **nous utilisons le micro natif intégré au clavier** des appareils iOS et Android.

---

## ✅ Avantages de Cette Solution

### 🆓 Gratuit
- **0€** de coût (pas d'API externe)
- Aucun quota ni limite

### 🚀 Simple
- **Aucun code backend** nécessaire
- Fonctionne immédiatement sans configuration

### 🎯 Familier aux Utilisateurs
- Les enfants connaissent déjà ce bouton (ils l'utilisent dans WhatsApp, SMS, etc.)
- Pas besoin d'apprendre une nouvelle interface

### 🔊 Haute Qualité
- **iOS** : Utilise Apple Dictation (très performant)
- **Android** : Utilise Google Speech Recognition (meilleur du marché)
- **Web** : Utilise Web Speech API (intégré au navigateur)

### 🌐 Multilingue
- Le STT s'adapte automatiquement à la langue du clavier
- Supporte français, anglais, et toutes les langues système

### 🔒 Sécurisé
- Pas de données envoyées à un serveur externe
- Respecte la vie privée de l'enfant

---

## 🎨 Implémentation dans l'App

### 1️⃣ Écrans Concernés

Le STT natif est disponible dans tous les champs de texte longs où l'explorateur doit écrire des réponses :

- **Défis Quotidiens** (`DailyReportScreen.tsx`)
  - "Qu'est-ce que tu as fait ?"
  - "Comment ça s'est passé ?"
  - "Qu'est-ce que tu as appris ?"

- **Challenges de Modules** (`DefiScreen.tsx`)
  - Réponses aux défis texte (non-QCM)

---

### 2️⃣ Interface Utilisateur

**Indice visuel** sous chaque champ de texte :

```
💡 Astuce : Utilise le micro 🎤 de ton clavier pour répondre à la voix
```

**Traductions** :
- **Français** : `"💡 Astuce : Utilise le micro 🎤 de ton clavier pour répondre à la voix"`
- **Anglais** : `"💡 Tip: Use the microphone 🎤 on your keyboard to answer with your voice"`

---

### 3️⃣ Code Exemple

#### **DailyReportScreen.tsx**

```typescript
<View style={styles.questionCard}>
    <Text style={styles.questionTitle}>1️⃣ {t('daily_challenge.what_did')}</Text>
    <TextInput
        style={styles.textInput}
        placeholder={t('daily_challenge.what_did_placeholder')}
        multiline
        numberOfLines={4}
        value={whatDid}
        onChangeText={setWhatDid}
    />
    {/* 👇 Indice STT */}
    <Text style={styles.voiceHint}>{t('daily_challenge.voice_hint')}</Text>
</View>
```

#### **DefiScreen.tsx**

```typescript
<View style={rendererStyles.textInputContainer}>
    <TextInput
        style={rendererStyles.simpleInput}
        placeholder={t('defi.write_here')}
        multiline
        numberOfLines={6}
        value={responseText}
        onChangeText={setResponseText}
    />
    {/* 👇 Indice STT */}
    <Text style={rendererStyles.voiceHint}>{t('defi.voice_hint')}</Text>
</View>
```

---

### 4️⃣ Styles CSS

```typescript
voiceHint: {
    fontSize: 12,
    color: '#6B7280',      // Gris discret
    marginTop: 8,
    fontStyle: 'italic',
},
```

---

## 📱 Comment l'Explorateur Utilise le STT

### Sur iOS

1. L'explorateur ouvre le champ de texte → Le clavier apparaît
2. Il tape sur le **bouton micro 🎤** (à côté de la barre d'espace)
3. Il **parle** : "J'ai construit une cabane avec mon frère..."
4. Le texte s'affiche automatiquement dans le champ
5. Il peut **éditer** le texte si nécessaire
6. Il soumet sa réponse normalement

### Sur Android

1. L'explorateur ouvre le champ de texte → Le clavier apparaît
2. Il tape sur le **bouton micro 🎤** (en haut à droite du clavier)
3. Il **parle** : "J'ai aidé ma mamie à ranger..."
4. Le texte s'affiche automatiquement
5. Il peut **éditer** et **soumettre**

### Sur Web (Desktop/Laptop)

1. L'explorateur ouvre le champ de texte
2. **Selon le navigateur** :
   - **Chrome/Edge** : Clic droit → "Commencer la dictée vocale"
   - **Safari** : Touche `Fn` (2x) pour activer la dictée
   - **Firefox** : Pas de support natif (il doit taper au clavier)

---

## 🔧 Configuration Technique

### Permissions

**Aucune permission spéciale n'est requise** car c'est le **système d'exploitation** qui gère l'accès au micro, pas notre app.

- iOS : Gestion automatique par Apple Dictation
- Android : Gestion automatique par Google Speech Recognition

### Offline vs Online

- **iOS** : Fonctionne **offline** si la dictée hors ligne est activée dans les réglages
- **Android** : Nécessite généralement une **connexion internet** (selon le modèle)

---

## 🚀 Évolutions Futures (Optionnelles)

Si tu veux plus de contrôle sur l'UX à l'avenir, tu pourrais ajouter :

### Option 1 : Bouton Micro Custom avec `expo-speech-recognition`

- Un gros bouton 🎤 visible dans l'app
- Plus guidant pour les enfants
- **Toujours gratuit** (utilise le STT natif en arrière-plan)

**Librairie** : [`expo-speech-recognition`](https://docs.expo.dev/versions/latest/sdk/speech-recognition/)

### Option 2 : Enregistrement Audio + Transcription Backend

- L'explorateur enregistre sa voix
- L'audio est envoyé à un service (Google/OpenAI Whisper)
- Le service transcrit et retourne le texte

**Coût** : ~10-20€/mois selon le volume

---

## 📊 Statistiques d'Utilisation

**Pour savoir combien d'explorateurs utilisent le STT**, tu pourrais ajouter un tracker :

```typescript
const [usedVoiceInput, setUsedVoiceInput] = useState(false);

const handleTextChange = (text: string) => {
    setResponseText(text);
    
    // Détecter si l'utilisateur a probablement utilisé la voix
    // (texte long ajouté d'un coup)
    if (!usedVoiceInput && text.length > 20) {
        console.log('📊 Voice input likely used');
        setUsedVoiceInput(true);
        // Optionnel : envoyer analytics
    }
};
```

---

## ❓ FAQ

### **Q : Puis-je forcer l'ouverture du micro au lieu du clavier ?**
**R** : Non, le système d'exploitation contrôle ça. Mais tu peux ajouter un bouton micro custom (voir Évolutions Futures).

### **Q : Ça fonctionne sur tous les appareils ?**
**R** : Oui sur iOS et Android récents. Sur ordinateur, ça dépend du navigateur (Chrome = oui, Firefox = non).

### **Q : L'explorateur peut-il utiliser plusieurs langues ?**
**R** : Oui ! Le STT utilise la langue du clavier. Si l'explorateur change son clavier en anglais, le STT transcrit en anglais.

### **Q : Ça consomme de la batterie ?**
**R** : Très peu, car c'est le système d'exploitation qui gère (optimisé par Apple/Google).

---

## 📞 Support

Si un explorateur ne voit pas le bouton micro :

1. **iOS** : Vérifier que Siri est activé dans **Réglages → Siri et Recherche**
2. **Android** : Vérifier que Google Assistant est activé
3. **Web** : Utiliser Chrome ou Edge (Firefox ne supporte pas)

---

## ✅ Conclusion

**Le STT natif via le clavier est la meilleure solution** pour ton app :

- ✅ Gratuit
- ✅ Simple
- ✅ Familier
- ✅ Haute qualité
- ✅ Multilingue
- ✅ Sécurisé

**Implémentation actuelle** :
- ✅ Défis Quotidiens (3 champs)
- ✅ Challenges de Modules (1 champ texte)
- ✅ Indices visuels en français et anglais

**Pas de backend nécessaire** – Tout fonctionne nativement ! 🎉



