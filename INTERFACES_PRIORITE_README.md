# ✅ INTERFACES UTILISATEUR - SYSTÈME DE PRIORITÉS

## 🎯 RÉCAPITULATIF DES MODIFICATIONS

### **1. Interface Parent (Mentors)** ⭐
**Fichier :** `screens/CreateDailyChallengeScreen.tsx`

**Modification :** Ajout d'une checkbox "Marquer comme prioritaire"

**Position :** Entre les champs du formulaire et la section pédagogique

**Fonctionnalité :**
- ☑️ Checkbox avec label "⭐ Marquer comme prioritaire"
- Description : "Ce défi remplacera même le défi Live Show"
- Warning box (si coché) : Alerte que le défi deviendra prioritaire

**Visuel :**
```
┌─────────────────────────────────────┐
│ ☑️ ⭐ Marquer comme prioritaire     │
│ Ce défi remplacera même le défi...  │
│                                     │
│ ⚠️ Ce défi deviendra le défi...    │
└─────────────────────────────────────┘
```

---

### **2. Interface Explorateur (Enfants)** 🎬
**Fichier :** `screens/DailyChallengeScreen.tsx`

**Modification :** Ajout d'un toggle "Live Show" sur la carte du défi quotidien

**Position :** Entre le header et la carte du défi

**Fonctionnalité :**
- Toggle switch pour activer/désactiver les défis Live Show
- État affiché dynamiquement :
  - ✅ ON : "Tu reçois les défis Live Show"
  - ❌ OFF : "Défis Live Show désactivés"
- Rechargement automatique du défi après changement

**Visuel :**
```
┌─────────────────────────────────────┐
│ 🎬  Live Show              [ON/OFF] │
│     Tu reçois les défis Live Show   │
└─────────────────────────────────────┘
```

---

## 📋 HIÉRARCHIE DES DÉFIS

```
1️⃣ DÉFI PARENT PRIORITAIRE
   ↓ Si aucun
2️⃣ DÉFI LIVE SHOW (si toggle activé)
   ↓ Si aucun ou toggle désactivé
3️⃣ DÉFI HEBDOMADAIRE NORMAL (dimanche)
```

---

## 🧪 TESTS À EFFECTUER

### **Test 1 : Création de défi prioritaire par le parent**
1. Aller dans `CreateDailyChallengeScreen`
2. Remplir le formulaire
3. ☑️ Cocher "Marquer comme prioritaire"
4. Sauvegarder
5. ✅ Vérifier que l'explorateur voit ce défi (avec badge ⭐)

### **Test 2 : Toggle Live Show (explorateur)**
1. Aller dans `DailyChallengeScreen`
2. Voir le toggle "Live Show"
3. Désactiver le toggle
4. ✅ Vérifier que le défi change (si un Live Show était actif)
5. Réactiver le toggle
6. ✅ Vérifier que le défi Live Show réapparaît

### **Test 3 : Priorité parent > Live Show**
1. Activer un défi Live Show (SQL)
2. Créer un défi parent prioritaire
3. ✅ Vérifier que l'explorateur voit le défi parent (même avec Live Show actif)

### **Test 4 : Désactivation Live Show**
1. Activer un défi Live Show (SQL)
2. Désactiver le toggle Live Show (explorateur)
3. ✅ Vérifier que l'explorateur voit un défi normal (pas le Live Show)

---

## 🗄️ BASE DE DONNÉES

### **Nouvelles colonnes**

**`explorers`**
- `participate_in_live_show` (BOOLEAN, default: `true`)

**`daily_challenges`**
- `is_parent_priority` (BOOLEAN, default: `false`)

**`daily_challenge_templates`**
- `is_priority` (BOOLEAN)
- `priority_start_date` (TIMESTAMP)
- `priority_end_date` (TIMESTAMP)
- `show_episode` (TEXT)
- `should_blink` (BOOLEAN)
- `blink_duration_seconds` (INTEGER)

---

## 🚀 PROCHAINES ÉTAPES

1. ✅ Exécuter la migration SQL (`SQL_PRIORITY_SYSTEM_COMPLETE.sql`)
2. ✅ Tester les deux interfaces (parent + explorateur)
3. ✅ Tester les 3 niveaux de priorité
4. ⚠️ Ajouter traductions FR/EN pour les nouveaux textes
5. ⚠️ Documenter pour l'équipe

---

## 📝 TRADUCTIONS À AJOUTER

### **Français**
```json
{
  "mentor.mark_as_priority": "Marquer comme prioritaire",
  "mentor.mark_as_priority_helper": "Ce défi remplacera même le défi Live Show",
  "mentor.priority_warning": "Ce défi deviendra le défi prioritaire de votre enfant et remplacera tous les autres défis pendant la semaine.",
  "settings.live_show_title": "Live Show",
  "settings.live_show_active": "Tu reçois les défis Live Show",
  "settings.live_show_inactive": "Défis Live Show désactivés"
}
```

### **Anglais**
```json
{
  "mentor.mark_as_priority": "Mark as priority",
  "mentor.mark_as_priority_helper": "This challenge will replace even the Live Show challenge",
  "mentor.priority_warning": "This challenge will become your child's priority challenge and will replace all other challenges for the week.",
  "settings.live_show_title": "Live Show",
  "settings.live_show_active": "You receive Live Show challenges",
  "settings.live_show_inactive": "Live Show challenges disabled"
}
```

---

## 💡 NOTES IMPORTANTES

- **Simplicité** : Pas d'écran dédié pour les paramètres, tout est intégré où c'est logique
- **UX** : Le toggle est directement sur la carte du défi quotidien (contexte immédiat)
- **Performance** : Rechargement automatique du défi après changement du toggle
- **Sécurité** : Les défis parents prioritaires sont isolés par `explorer_uuid`

