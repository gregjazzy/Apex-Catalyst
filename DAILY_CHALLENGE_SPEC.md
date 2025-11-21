# 🎮 SYSTÈME DE DÉFI QUOTIDIEN - Spécifications

## 📋 Concept

**1 défi par jour par explorateur**
- Assigné automatiquement chaque matin (ou à la première connexion)
- Lié aux modules qu'il étudie
- Mise en pratique dans la vraie vie
- Rapport obligatoire le soir
- Récompenses selon la qualité

---

## 🎯 Flow utilisateur

```
┌─────────────────────────────────────────────┐
│  MATIN (ou 1ère connexion du jour)          │
│  → Notification : "Ton défi du jour !"      │
│  → Écran avec le défi + explication         │
│  → Bouton "C'est parti !"                   │
└─────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────┐
│  JOURNÉE                                    │
│  → Badge "Défi en cours" visible            │
│  → Rappel si pas encore fait (18h)          │
└─────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────┐
│  SOIR (après 17h ou quand l'enfant veut)    │
│  → Écran "Rapport du jour"                  │
│  → Questions guidées                        │
│  → Auto-évaluation (étoiles)                │
│  → Validation → Récompenses !               │
└─────────────────────────────────────────────┘
```

---

## 📊 Base de données

### Table : `daily_challenges`

```sql
CREATE TABLE daily_challenges (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  explorer_id UUID REFERENCES users(id) NOT NULL,
  challenge_date DATE NOT NULL,
  
  -- Défi
  module_id TEXT, -- 'm1', 'm2', etc. (pour lier au contenu)
  challenge_title TEXT NOT NULL,
  challenge_description TEXT NOT NULL,
  challenge_goal TEXT, -- "Objectif : comprendre..."
  challenge_tips TEXT[], -- ["Conseil 1", "Conseil 2"]
  
  -- Statut
  status TEXT DEFAULT 'assigned', -- 'assigned', 'in_progress', 'completed', 'validated'
  started_at TIMESTAMP,
  
  -- Rapport de l'enfant
  report_submitted_at TIMESTAMP,
  what_i_did TEXT, -- "Qu'as-tu fait ?"
  how_it_went TEXT, -- "Comment ça s'est passé ?"
  what_i_learned TEXT, -- "Qu'as-tu appris ?"
  self_rating INTEGER, -- 1-5 étoiles
  
  -- Validation mentor (optionnelle mais bonus XP)
  mentor_validated_at TIMESTAMP,
  mentor_feedback TEXT,
  mentor_rating INTEGER, -- 1-5
  
  -- Récompenses
  xp_earned INTEGER DEFAULT 0,
  bonus_xp INTEGER DEFAULT 0, -- Si mentor valide
  special_badge_earned TEXT, -- ID du badge spécial
  
  created_at TIMESTAMP DEFAULT NOW(),
  
  UNIQUE(explorer_id, challenge_date) -- 1 défi par jour max
);

-- Index pour performance
CREATE INDEX idx_daily_challenges_explorer ON daily_challenges(explorer_id);
CREATE INDEX idx_daily_challenges_date ON daily_challenges(challenge_date);
CREATE INDEX idx_daily_challenges_status ON daily_challenges(status);
```

---

## 🎨 Exemples de défis par module

### Module 1 - Communication
```json
{
  "title": "3 Questions Pourquoi",
  "description": "Aujourd'hui, pose 3 questions 'Pourquoi' à des adultes sur des sujets différents.",
  "goal": "Apprendre à creuser les idées et comprendre en profondeur",
  "tips": [
    "Choisis des sujets qui t'intéressent vraiment",
    "Écoute bien les réponses avant de poser le 'Pourquoi' suivant",
    "Note ce que tu apprends dans ton rapport"
  ],
  "xp_base": 50
}
```

### Module 2 - Art de Communiquer
```json
{
  "title": "Le Miroir Social",
  "description": "Observe 3 personnes pendant 5 minutes chacune. Note leur langage corporel et ce que ça dit.",
  "goal": "Comprendre la communication non-verbale",
  "tips": [
    "Regarde les gestes, la posture, les expressions",
    "Ne fixe pas, sois discret",
    "Compare ce que tu vois avec ce qu'ils disent"
  ],
  "xp_base": 50
}
```

### Module 3 - Créativité
```json
{
  "title": "5 Idées Folles",
  "description": "Trouve 5 solutions créatives à un petit problème de ta vie quotidienne.",
  "goal": "Développer ta pensée créative sans censure",
  "tips": [
    "Choisis un vrai problème que tu vis",
    "Ne rejette AUCUNE idée, même bizarre",
    "Plus c'est fou, mieux c'est"
  ],
  "xp_base": 50
}
```

### Module 4 - Empathie
```json
{
  "title": "3 Actes de Gentillesse",
  "description": "Fais 3 choses gentilles pour des gens sans qu'ils te le demandent.",
  "goal": "Développer ton empathie par l'action",
  "tips": [
    "Observe les besoins autour de toi",
    "Agis sans attendre de remerciements",
    "Note comment les gens réagissent"
  ],
  "xp_base": 50
}
```

---

## 🎁 Système de récompenses

### XP de base : **50 XP**
- Défi complété + rapport = 50 XP automatique

### Bonus auto-évaluation :
- ⭐ (1) = 0 XP bonus
- ⭐⭐ (2) = +10 XP
- ⭐⭐⭐ (3) = +20 XP
- ⭐⭐⭐⭐ (4) = +30 XP
- ⭐⭐⭐⭐⭐ (5) = +50 XP

### Bonus mentor (si le mentor valide) :
- Feedback mentor = +25 XP
- 5⭐ du mentor = +50 XP supplémentaires

### Streaks (séries) :
- 3 jours consécutifs = Badge "🔥 Lancé" + 100 XP
- 7 jours consécutifs = Badge "🔥🔥 En feu" + 250 XP
- 14 jours consécutifs = Badge "🔥🔥🔥 Inarrêtable" + 500 XP
- 30 jours consécutifs = Badge "👑 Légende" + 1000 XP

### Badges spéciaux :
- "🎯 Premier Défi" (1er défi complété)
- "💯 Perfectionniste" (10 défis avec 5⭐ auto-évaluation)
- "🌟 Favori du Mentor" (5 défis avec 5⭐ du mentor)
- "📚 Polyvalent" (1 défi complété dans chaque module)

---

## 📱 Interface - Écrans principaux

### 1. **DailyChallengeScreen** (Défi du jour)
```
┌────────────────────────────────────┐
│  🌅 Défi du Jour                   │
│  Jeudi 15 Novembre 2025            │
├────────────────────────────────────┤
│                                    │
│     [Badge circulaire coloré]      │
│            🗣️                      │
│                                    │
│  3 Questions Pourquoi              │
│                                    │
│  Aujourd'hui, pose 3 questions     │
│  "Pourquoi" à des adultes sur      │
│  des sujets différents.            │
│                                    │
│  🎯 Objectif :                     │
│  Apprendre à creuser les idées     │
│  et comprendre en profondeur       │
│                                    │
│  💡 Conseils :                     │
│  • Choisis des sujets qui          │
│    t'intéressent vraiment          │
│  • Écoute bien les réponses        │
│  • Note ce que tu apprends         │
│                                    │
│  💰 Récompense : 50 XP + bonus     │
│                                    │
│  [    🚀 C'est parti !    ]        │
└────────────────────────────────────┘
```

### 2. **DailyReportScreen** (Rapport du soir)
```
┌────────────────────────────────────┐
│  📝 Rapport du Jour                │
│  Comment s'est passé ton défi ?    │
├────────────────────────────────────┤
│                                    │
│  Ton défi : 3 Questions Pourquoi   │
│                                    │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│                                    │
│  🎯 Qu'as-tu fait exactement ?     │
│  ┌──────────────────────────────┐ │
│  │ [Texte libre]                │ │
│  │                              │ │
│  └──────────────────────────────┘ │
│                                    │
│  💭 Comment ça s'est passé ?       │
│  ┌──────────────────────────────┐ │
│  │ [Texte libre]                │ │
│  │                              │ │
│  └──────────────────────────────┘ │
│                                    │
│  📚 Qu'as-tu appris ?              │
│  ┌──────────────────────────────┐ │
│  │ [Texte libre]                │ │
│  │                              │ │
│  └──────────────────────────────┘ │
│                                    │
│  ⭐ Note-toi (sois honnête !)      │
│                                    │
│     ☆  ☆  ☆  ☆  ☆                │
│                                    │
│  [   ✅ Envoyer mon rapport   ]    │
└────────────────────────────────────┘
```

### 3. **RewardScreen** (Récompenses)
```
┌────────────────────────────────────┐
│                                    │
│         🎉  BRAVO !  🎉            │
│                                    │
│  Tu as complété ton défi du jour ! │
│                                    │
│     [Animation confetti]           │
│                                    │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│                                    │
│  💰 Récompenses :                  │
│                                    │
│  ✅ Défi complété      +50 XP      │
│  ⭐⭐⭐⭐ (4 étoiles)    +30 XP      │
│  🔥 Streak 3 jours      +0 XP      │
│                                    │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│                                    │
│  TOTAL : +80 XP                    │
│                                    │
│  Ton XP total : 1180 XP            │
│                                    │
│  Plus que 1 jour pour gagner       │
│  le badge "🔥 En feu" !            │
│                                    │
│  [    Continuer    ]               │
└────────────────────────────────────┘
```

---

## 🔔 Notifications / Rappels

### Matin (9h00) :
"🌅 Ton défi du jour est prêt ! Viens le découvrir !"

### Après-midi (si pas démarré, 15h00) :
"🎯 N'oublie pas ton défi quotidien !"

### Soir (si pas fait le rapport, 19h00) :
"📝 Il est temps de faire ton rapport du jour !"

### Streak en danger (23h00) :
"🔥 Attention ! Tu vas perdre ton streak de 5 jours !"

---

## 👨‍🏫 Vue Mentor

### Écran "Défis Quotidiens"
```
┌────────────────────────────────────┐
│  📊 Défis Quotidiens               │
│  Suivi des explorateurs            │
├────────────────────────────────────┤
│                                    │
│  Benoit                            │
│  🔥 Streak : 7 jours               │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│  Défi aujourd'hui :                │
│  "3 Questions Pourquoi"            │
│                                    │
│  Statut : ✅ Complété (19:23)      │
│  Auto-note : ⭐⭐⭐⭐ (4/5)          │
│                                    │
│  📝 Son rapport :                  │
│  "J'ai posé des questions à       │
│   maman sur pourquoi..."           │
│                                    │
│  [ 👍 Valider (bonus XP) ]         │
│  [ 💬 Laisser un feedback ]        │
│                                    │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│                                    │
│  ee                                │
│  🔥 Streak : 0 jour                │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│  Défi aujourd'hui :                │
│  "Le Miroir Social"                │
│                                    │
│  Statut : ⏳ Pas encore fait       │
│                                    │
└────────────────────────────────────┘
```

---

## 🚀 Génération automatique des défis

### Algorithme :
1. Récupérer le module en cours de l'enfant
2. Pool de 5-10 défis par module
3. Rotation pour éviter répétition
4. Vérifier que le défi n'a pas été fait dans les 7 derniers jours
5. Assigner à minuit (ou à la première connexion du jour)

### Exemple de pool (Module 1) :
```typescript
const MODULE_1_CHALLENGES = [
  {
    id: 'm1_c1',
    title: '3 Questions Pourquoi',
    description: '...',
    // ...
  },
  {
    id: 'm1_c2',
    title: 'Écoute Active',
    description: 'Écoute quelqu\'un pendant 10 minutes sans l\'interrompre...',
    // ...
  },
  {
    id: 'm1_c3',
    title: 'Explique-moi',
    description: 'Explique un concept que tu as appris à quelqu\'un qui ne le connaît pas...',
    // ...
  },
  // ... 7 autres
];
```

---

## 📈 Métriques / Stats

### Pour l'explorateur :
- Total défis complétés
- Streak actuel / record
- Taux de complétion (%)
- XP total gagné via défis
- Badges défis débloqués

### Pour le mentor :
- Taux de participation par explorateur
- Défis les plus aimés (notes élevées)
- Progression de l'engagement
- Temps moyen de complétion

---

## 🎯 Prochaines étapes

1. ✅ Créer la table Supabase
2. ✅ Créer les fichiers de services
3. ✅ Créer les écrans UI
4. ✅ Intégrer au dashboard
5. ✅ Tester avec de vrais défis
6. ✅ Ajouter notifications

**Voulez-vous que je commence l'implémentation ?** 🚀





