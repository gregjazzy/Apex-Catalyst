# 🎬 DÉFIS PRIORITAIRES - LIVE SHOW

## 📋 CONCEPT

Les **défis prioritaires** permettent au mentor de **sélectionner un défi existant** et de le mettre en avant pendant la semaine du Live Show. Ce défi **remplace temporairement** le défi quotidien normal.

## 🎯 FONCTIONNEMENT

### **1. Comportement Normal (sans défi prioritaire)**
```
Explorateur ouvre l'app 
  → Défi quotidien normal s'affiche
  → Rotation Dimanche/Mercredi comme d'habitude
```

### **2. Comportement avec Défi Prioritaire Actif**
```
Explorateur ouvre l'app
  → Vérification : défi prioritaire actif ?
  → SI OUI : Affiche le défi prioritaire
     • Badge "🎬 Episode X"
     • Couleurs spéciales (orange/rouge)
     • Animation de clignotement (4 secondes)
     • Label "⭐ DÉFI LIVE SHOW ⭐"
  → SI NON : Défi quotidien normal
```

## 🛠️ MISE EN PLACE

### **Étape 1 : Exécuter la migration SQL**

```bash
# Dans votre projet
psql -d votre_db < migrations/add_priority_to_daily_challenges.sql
```

Ou via Supabase Dashboard :
1. Aller dans SQL Editor
2. Copier le contenu de `migrations/add_priority_to_daily_challenges.sql`
3. Exécuter

### **Étape 2 : Activer un défi prioritaire**

#### **Option A : Via SQL directement**

```sql
-- Activer le défi CONC-01-FR pour la semaine
SELECT set_priority_challenge(
    'CONC-01-FR',  -- ID du template
    '2025-11-25 00:00:00+00',  -- Date début
    '2025-12-01 23:59:59+00',  -- Date fin
    'Episode 12 - Special Concentration'  -- Nom de l'épisode
);
```

#### **Option B : Via l'application (recommandé)**

Dans le code TypeScript :

```typescript
import { setPriorityChallenge } from '../services/priorityChallengeService';

// Activer un défi prioritaire
const result = await setPriorityChallenge(
    'CONC-01-FR',  // Template ID
    new Date('2025-11-25'),  // Date début
    new Date('2025-12-01'),  // Date fin
    'Episode 12 - Special Concentration'  // Épisode
);

if (result.success) {
    console.log('✅ Défi prioritaire activé !');
}
```

### **Étape 3 : Désactiver le défi prioritaire**

```typescript
import { clearPriorityChallenge } from '../services/priorityChallengeService';

await clearPriorityChallenge('CONC-01-FR');
```

## 📊 WORKFLOW HEBDOMADAIRE

```
LUNDI (Avant le Live Show)
  → Choisir un défi parmi les 140 existants
  → L'activer comme prioritaire (dimanche → mercredi)
  
DIMANCHE (Live Show)
  → Les explorateurs voient le défi prioritaire
  → Animation de clignotement
  → Badge "Live Show"
  
MERCREDI (Fin de période)
  → Le défi prioritaire reste actif jusqu'à minuit
  → Jeudi : retour au défi quotidien normal
```

## 🎨 APPARENCE VISUELLE

### **Défi Normal**
- Couleur : Bleu/Violet
- Pas d'animation
- Pas de badge

### **Défi Prioritaire**
- Couleur : **Orange/Rouge** (Live Show colors)
- **Animation : Clignotement 4 secondes** (3 fois)
- Badge : **"🎬 Episode X"**
- Label : **"⭐ DÉFI LIVE SHOW ⭐"**
- XP bonus : **50 XP** (au lieu de 30)

## 🔍 VÉRIFICATIONS

### **Tester si un défi prioritaire est actif**

```typescript
import { getActivePriorityChallenge } from '../services/priorityChallengeService';

const priority = await getActivePriorityChallenge('fr');
if (priority) {
    console.log('🎬 Défi actif:', priority.showEpisode);
    console.log('   Template:', priority.templateId);
    console.log('   Clignotement:', priority.shouldBlink ? 'Oui' : 'Non');
}
```

### **Lister les défis disponibles**

```typescript
import { getAvailableChallengesForPriority } from '../services/priorityChallengeService';

const challenges = await getAvailableChallengesForPriority('fr');
console.log(`${challenges.length} défis disponibles pour sélection`);
```

## 📝 NOTES IMPORTANTES

1. **Un seul défi prioritaire à la fois** par langue (FR/EN)
2. **Le défi prioritaire remplace complètement** le défi quotidien pendant sa période
3. **Pas de sauvegarde permanente** : Le défi n'est pas ajouté à `daily_challenges`, il est juste affiché
4. **XP bonus** : Les défis prioritaires donnent plus de XP (configurable)
5. **Bilangue** : Activer séparément FR et EN (2 défis différents possibles)

## 🚀 FUTURE INTERFACE MENTOR

À créer : Une interface dans le dashboard mentor pour :
- Voir tous les 140 défis
- Sélectionner facilement un défi
- Choisir les dates
- Nommer l'épisode
- Prévisualiser l'apparence

```typescript
// Exemple d'interface future
<PriorityChallengeSelector
    language="fr"
    onSelect={(templateId, startDate, endDate, episode) => {
        setPriorityChallenge(templateId, startDate, endDate, episode);
    }}
/>
```

## 📞 SUPPORT

Si problème :
1. Vérifier que la migration SQL est bien passée
2. Vérifier les dates (timezone UTC)
3. Vérifier les logs : `console.log` dans `getTodayDailyChallenge`
4. Tester avec SQL directement pour isoler le problème

