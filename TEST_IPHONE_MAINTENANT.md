# 📱 Test APEX EXECUTIVE sur iPhone - GUIDE VISUEL

**Status** : Serveur Expo lancé ✅  
**QR Code** : Visible dans votre terminal  
**Prêt à scanner** : OUI 🎯

---

## 🔍 **REGARDEZ VOTRE TERMINAL**

Vous devriez voir quelque chose comme ça :

```
Starting Metro Bundler
████████████████████████████████
████████████████████████████████
████████████████████████████████  ← QR CODE
████████████████████████████████
████████████████████████████████

› Metro waiting on exp://192.168.x.x:8081
› Scan the QR code above with Expo Go (Android) or the Camera app (iOS)

› Press a │ open Android
› Press i │ open iOS simulator
› Press w │ open web

› Press r │ reload app
› Press m │ toggle menu
› Press o │ open Expo Go
```

---

## 📱 **SUR VOTRE IPHONE**

### **Étape 1 : Ouvrir Expo Go**
- Icône : Fond blanc avec triangle violet/rose
- Si pas installé : App Store → "Expo Go"

### **Étape 2 : Scanner le QR Code**

#### **Option A : Depuis Expo Go** ⭐ **RECOMMANDÉ**
1. Ouvrir l'app **Expo Go**
2. Appuyer sur **"Scan QR code"** (gros bouton)
3. Pointer la caméra vers le QR Code du terminal
4. L'app charge automatiquement ! 🚀

#### **Option B : Depuis l'app Appareil Photo**
1. Ouvrir l'app **Appareil Photo** iOS
2. Pointer vers le QR Code du terminal
3. Une notification apparaît en haut
4. Appuyer sur la notification
5. Expo Go s'ouvre et charge l'app

---

## ⏱️ **Temps de chargement**

```
Scan QR Code
    ↓
[■■■□□□□□□□] 10%  "Connecting to Metro..."
    ↓
[■■■■■■■□□□] 70%  "Building JavaScript bundle..."
    ↓
[■■■■■■■■■■] 100% "Opening app..."
    ↓
✅ APEX EXECUTIVE apparaît !
```

**Durée totale** : 15-30 secondes (1ère fois)  
**Rechargements suivants** : 2-5 secondes

---

## ✅ **CE QUE VOUS DEVEZ VOIR SUR IPHONE**

### **Écran 1 : Authentification** (Écran d'accueil)

```
╔═══════════════════════════════════╗
║                                   ║
║         🔵 (Gradient bleu)        ║
║                                   ║
║            APEX                   ║
║          EXECUTIVE                ║
║                                   ║
║   Transformez vos leaders,        ║
║    mesurez l'impact               ║
║                                   ║
╠═══════════════════════════════════╣
║                                   ║
║  ┌──────────┬──────────┐          ║
║  │Connexion │Créer cpte│          ║
║  └──────────┴──────────┘          ║
║                                   ║
║  Email professionnel              ║
║  [john@acmecorp.com  ]            ║
║                                   ║
║  Mot de passe                     ║
║  [••••••••••        ]             ║
║                                   ║
║  Mot de passe oublié ?            ║
║                                   ║
║  ┌─────────────────────┐          ║
║  │   Se connecter      │          ║
║  └─────────────────────┘          ║
║                                   ║
║  💼 Solution B2B pour entreprises ║
║  Démo disponible • Essai gratuit  ║
║                                   ║
╚═══════════════════════════════════╝
```

### **Vérifications visuelles** ✅

| Élément                    | Attendu                          |
|----------------------------|----------------------------------|
| **Fond**                   | Noir (#111827)                   |
| **Header**                 | Gradient bleu (#1E40AF → #3B82F6) |
| **Logo "APEX"**            | Blanc, grande taille (40px)      |
| **Card**                   | Centrée, 90% largeur écran       |
| **Tabs**                   | 2 onglets clairs                 |
| **Formulaire**             | 2 champs (email + password)      |
| **Bouton principal**       | Gradient bleu, pleine largeur    |
| **Footer**                 | Texte gris en bas                |

---

## 🧪 **TEST : Voir le Dashboard**

### **Méthode 1 : Workaround temporaire** (Dashboard avec mock data)

Pour l'instant, l'authentification n'est pas connectée à Supabase Executive.

**Pour voir le Dashboard maintenant** :

1. **Dans le code** (`App.tsx`), commentez temporairement la vérification auth :

```typescript
// Ligne ~140 dans App.tsx
{!user ? (  // ← Changez en {false ? (
  <Stack.Screen name="Auth" component={AuthScreenExecutive} />
) : userRole === 'executive' ? (
  <Stack.Screen name="ExecutiveDashboard" component={ExecutiveDashboardScreen} />
```

2. **Rechargez l'app** : Secouez l'iPhone → "Reload"

3. **Le Dashboard s'affiche directement** avec les données mock !

### **Méthode 2 : Connecter Supabase** (prochaine étape)

Une fois Supabase connecté, le login fonctionnera normalement.

---

## 📊 **Écran Dashboard** (Ce que vous verrez)

```
╔═══════════════════════════════════╗
║  Dashboard Executive              ║
╠═══════════════════════════════════╣
║                                   ║
║  ┌─────────────────────┐          ║
║  │  📈  Adoption       │          ║
║  │     83%             │          ║
║  │  35/42 actifs       │          ║
║  └─────────────────────┘          ║
║                                   ║
║  ┌─────────────────────┐          ║
║  │  📚  Formation      │          ║
║  │     76%             │          ║
║  │  Modules complétés  │          ║
║  └─────────────────────┘          ║
║                                   ║
║  ┌─────────────────────┐          ║
║  │  🎯  XP Total       │          ║
║  │    7,600            │          ║
║  │  🔥 14 jours        │          ║
║  └─────────────────────┘          ║
║                                   ║
║  [📊][📈][🎯] ← Scroll horizontal  ║
║                                   ║
║  ┌─────────────────────┐          ║
║  │                     │          ║
║  │   📊 Chart          │          ║
║  │   (Bar/Line/Pie)    │          ║
║  │                     │          ║
║  └─────────────────────┘          ║
║                                   ║
║  ┌─────────────────────┐          ║
║  │  📄 Exporter CSV    │          ║
║  └─────────────────────┘          ║
║                                   ║
║  ┌─────────────────────┐          ║
║  │  👥 Voir détails    │          ║
║  └─────────────────────┘          ║
║                                   ║
╚═══════════════════════════════════╝
```

### **Interactions disponibles** 🎮

- ✅ **Tap sur KPI Cards** → Animation spring + haptic feedback
- ✅ **Scroll horizontal tabs** → Changer de chart (Modules/XP/Skills)
- ✅ **Tap sur tabs** → Sélection avec feedback
- ✅ **Tap sur boutons** → Animation + haptic
- ✅ **Scroll vertical** → Voir tout le dashboard

---

## 🎨 **Checklist Visuelle Mobile**

### **Layout**
- [ ] Toutes les KPI Cards sont **empilées verticalement** (pas côte à côte)
- [ ] Aucun débordement horizontal (tout visible sans scroll horizontal)
- [ ] Les charts tiennent dans la largeur d'écran
- [ ] Les boutons sont **empilés verticalement**

### **Tailles**
- [ ] Textes lisibles (pas trop petits)
- [ ] Logo plus petit que sur desktop (40px vs 48px)
- [ ] Charts adaptés (hauteur ~220px)
- [ ] Touch targets > 44px (facile à taper)

### **Animations**
- [ ] Tap sur card → Animation spring
- [ ] Switch tab → Haptic feedback (vibration légère)
- [ ] Scroll fluide (60 FPS)

### **Design**
- [ ] Dark mode (#111827 background)
- [ ] Gradients bleus (#1E40AF → #3B82F6)
- [ ] Liquid Glass effects sur cards
- [ ] StatusBar claire (texte blanc)

---

## 🐛 **Problèmes Fréquents**

### **"Le QR Code ne scanne pas"**

**Solutions** :
1. **Agrandir le terminal** pour voir tout le QR Code
2. **Rapprocher l'iPhone** du QR Code (10-20 cm)
3. **Vérifier la luminosité** de l'écran Mac (augmenter)
4. **Essayer mode tunnel** : Dans terminal, taper `s` → "Switch to Tunnel"

### **"Connection timeout" ou "Can't connect to Metro"**

**Solutions** :
1. **Vérifier WiFi** : Mac et iPhone sur **même réseau**
2. **Firewall Mac** : Autoriser les connexions entrantes
3. **Mode Tunnel** : Appuyer `s` dans terminal → "Switch to Tunnel"

### **"App crashes au démarrage"**

**Solutions** :
1. **Vider cache Expo Go** : Secouer iPhone → "Clear cache" → Reload
2. **Redémarrer serveur** : `Ctrl+C` dans terminal → `npx expo start`
3. **Réinstaller Expo Go** sur iPhone

### **"Je vois pas le Dashboard, que l'écran Auth"**

**Normal !** L'auth n'est pas encore connectée à Supabase.

**Workaround** : Voir section "TEST : Voir le Dashboard" ci-dessus

---

## 🎯 **Raccourcis Expo Go**

### **Sur iPhone (dans l'app)** :
- **Secouer l'iPhone** → Menu Expo (Debug, Reload, etc.)
- **Reload** → Recharger l'app (après changement code)
- **Go back** → Retour à Expo Go home

### **Dans le terminal Mac** :
- `r` → Reload app
- `m` → Toggle menu
- `s` → Switch connection (LAN ↔ Tunnel)
- `Ctrl+C` → Arrêter le serveur

---

## ✅ **Test Réussi Si...**

- [ ] App charge sans erreur
- [ ] Design corporate visible (dark + bleu)
- [ ] Layout mobile correct (cards empilées)
- [ ] Touch gestures fonctionnent
- [ ] Haptic feedback ressenti (vibrations)
- [ ] Animations fluides (pas de lag)
- [ ] Pas de débordement horizontal

---

## 🎉 **Bravo !**

Si vous voyez l'app APEX EXECUTIVE sur votre iPhone :

✅ **La version mobile fonctionne !**  
✅ **Le responsive est OK !**  
✅ **Prêt pour démo client !**

---

## 📞 **Prochaine Étape**

Voulez-vous :

**A.** Connecter le Dashboard aux **vraies données Supabase** ?  
**B.** Tester aussi sur **Android** (si vous avez un device Android) ?  
**C.** Créer des **comptes de démo** pour la présentation client ?  
**D.** Voir le Dashboard **immédiatement** (bypass auth temporairement) ?

---

**Dernière mise à jour** : 20 novembre 2025 - 23h35  
**Serveur** : `npx expo start` (en cours)  
**QR Code** : Visible dans votre terminal ⬆️


