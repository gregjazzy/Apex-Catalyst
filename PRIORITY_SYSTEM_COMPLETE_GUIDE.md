# 🎯 SYSTÈME DE PRIORITÉS DES DÉFIS - DOCUMENTATION COMPLÈTE

## 📋 VUE D'ENSEMBLE

Le système de défis hebdomadaires utilise **3 niveaux de priorité** pour déterminer quel défi afficher à l'explorateur.

### **Fréquence : 1x/semaine (Dimanche)**
- Nouveau défi chaque dimanche matin
- Remplace l'ancien système (2x/semaine Dimanche + Mercredi)

## 🎯 LES 3 NIVEAUX DE PRIORITÉ

```
┌─────────────────────────────────────────────────┐
│ 1️⃣ DÉFI PERSONNALISÉ DU PARENT (PRIORITAIRE)   │
│    ⭐ Remplace TOUT (même le Live Show)         │
└─────────────────────────────────────────────────┘
                    ↓ Si non disponible
┌─────────────────────────────────────────────────┐
│ 2️⃣ DÉFI LIVE SHOW (si explorateur participe)   │
│    🎬 Badge épisode + Animation                  │
└─────────────────────────────────────────────────┘
                    ↓ Si non disponible
┌─────────────────────────────────────────────────┐
│ 3️⃣ DÉFI QUOTIDIEN NORMAL                        │
│    📅 Rotation standard parmi les 140 défis     │
└─────────────────────────────────────────────────┘
```

## 🔧 CONFIGURATION

### **1. Participation au Live Show (Explorateur)**

**Table : `explorers`**
- Colonne : `participate_in_live_show` (BOOLEAN, default: `true`)

```sql
-- Activer la participation
UPDATE explorers 
SET participate_in_live_show = true 
WHERE id = 'explorer_uuid';

-- Désactiver la participation
UPDATE explorers 
SET participate_in_live_show = false 
WHERE id = 'explorer_uuid';
```

### **2. Définir le Défi Live Show (Admin)**

**Table : `daily_challenge_templates`**

```sql
-- Activer un défi comme Live Show pour la semaine
SELECT set_priority_challenge(
    'CONC-01-FR',  -- Template ID
    '2025-12-01 00:00:00+00',  -- Date début (dimanche)
    '2025-12-07 23:59:59+00',  -- Date fin (samedi)
    'Episode 15 - Concentration'  -- Nom de l'épisode
);

-- Désactiver
SELECT clear_priority_challenge('CONC-01-FR');
```

### **3. Créer un Défi Personnalisé Prioritaire (Parent)**

**Via l'application :**

```typescript
import { createCustomDailyChallenge } from './services/dataService';

await createCustomDailyChallenge({
    explorerId: 'explorer_uuid',
    title: 'Range ta chambre',
    description: 'Nettoie et organise ta chambre complètement...',
    theme: 'autonomie',
    leconStrategique: 'L\'organisation...',
    conseilContinuite: 'Continue...',
    impactLongTerme: ['Meilleures habitudes...'],
    isParentPriority: true  // ⭐ MARQUER COMME PRIORITAIRE
});
```

**Ou via SQL :**

```sql
-- Marquer un défi custom existant comme prioritaire
UPDATE daily_challenges
SET is_parent_priority = true
WHERE id = 'challenge_uuid';
```

## 🎬 EXEMPLES DE SCÉNARIOS

### **Scénario 1 : Parent crée un défi prioritaire**

```
État :
- Parent crée "Range ta chambre" (prioritaire ✓)
- Live Show actif : "Défi Concentration"
- Explorateur participe au Live Show : OUI

Résultat :
→ Explorateur voit : "Range ta chambre" ⭐
```

### **Scénario 2 : Parent ne crée rien, explorateur participe**

```
État :
- Aucun défi parent prioritaire
- Live Show actif : "Défi Concentration"
- Explorateur participe au Live Show : OUI

Résultat :
→ Explorateur voit : "Défi Concentration" 🎬
```

### **Scénario 3 : Parent ne crée rien, explorateur ne participe PAS**

```
État :
- Aucun défi parent prioritaire
- Live Show actif : "Défi Concentration"
- Explorateur participe au Live Show : NON

Résultat :
→ Explorateur voit : Défi quotidien normal 📅
```

### **Scénario 4 : Parent crée un défi NON prioritaire**

```
État :
- Parent crée "Lis 20 min" (prioritaire ✗)
- Live Show actif : "Défi Concentration"
- Explorateur participe au Live Show : OUI

Résultat :
→ Explorateur voit : "Défi Concentration" 🎬
→ "Lis 20 min" accessible dans la liste des défis
```

## 🎨 APPARENCE VISUELLE

### **Défi Personnalisé Prioritaire**
- Badge : ⭐ "DÉFI DE VOTRE PARENT"
- Couleur : Vert émeraude
- Animation : Clignotement 4 secondes
- XP : 30 (standard)

### **Défi Live Show**
- Badge : 🎬 "LIVE SHOW - Episode X"
- Couleur : Orange/Rouge
- Animation : Clignotement 4 secondes
- XP : 50 (bonus)

### **Défi Quotidien Normal**
- Badge : Aucun
- Couleur : Bleu/Violet (standard)
- Animation : Aucune
- XP : 30 (standard)

## 📊 TABLES MODIFIÉES

### **`explorers`**
```sql
+ participate_in_live_show BOOLEAN DEFAULT true
```

### **`daily_challenges`**
```sql
+ is_parent_priority BOOLEAN DEFAULT false
```

### **`daily_challenge_templates`**
```sql
+ is_priority BOOLEAN DEFAULT false
+ priority_start_date TIMESTAMP WITH TIME ZONE
+ priority_end_date TIMESTAMP WITH TIME ZONE
+ show_episode TEXT
+ should_blink BOOLEAN DEFAULT true
+ blink_duration_seconds INTEGER DEFAULT 4
```

## 🔍 FONCTIONS SQL UTILES

### **Vérifier quel défi un explorateur devrait voir**

```sql
-- 1. A-t-il un défi parent prioritaire ?
SELECT * FROM daily_challenges
WHERE explorer_id = 'explorer_uuid'
AND is_parent_priority = true
AND status = 'pending';

-- 2. Participe-t-il au Live Show ?
SELECT participate_in_live_show 
FROM explorers 
WHERE id = 'explorer_uuid';

-- 3. Y a-t-il un Live Show actif ?
SELECT * FROM get_active_priority_challenge('fr');

-- 4. Défi normal de la semaine
SELECT * FROM daily_challenges
WHERE explorer_id = 'explorer_uuid'
AND challenge_date >= date_trunc('week', CURRENT_DATE)::DATE
ORDER BY challenge_date DESC
LIMIT 1;
```

## 🚀 MIGRATION

**Fichier SQL à exécuter :**
`SQL_PRIORITY_SYSTEM_COMPLETE.sql`

```bash
# Dans Supabase Dashboard → SQL Editor
# Copier-coller le contenu et Run
```

## 💡 NOTES IMPORTANTES

1. **Fréquence hebdomadaire** : Les défis sont maintenant 1x/semaine (dimanche) au lieu de 2x/semaine
2. **Un seul défi Live Show** à la fois par langue (FR/EN)
3. **Défis parents illimités** : Un parent peut créer plusieurs défis, mais un seul peut être prioritaire
4. **Opt-out possible** : L'explorateur peut refuser les Live Shows sans affecter les défis normaux
5. **Hiérarchie stricte** : Parent > Live Show > Normal (pas de mélange)

## 🐛 DEBUGGING

### **Logs à vérifier**

```typescript
console.log('🎯 getTodayDailyChallenge - Vérification des 3 niveaux');
// → Niveau 1 : Défi personnalisé prioritaire
// → Niveau 2 : Défi Live Show
// → Niveau 3 : Défi quotidien normal
```

### **Tester en local**

```typescript
import { getTodayDailyChallenge } from './services/dailyChallengeService';

const challenge = await getTodayDailyChallenge('explorer_uuid', 'fr');
console.log('Défi affiché:', challenge);
console.log('Niveau de priorité:', (challenge as any).priorityLevel);
console.log('Type:', (challenge as any).priorityType);
```

## 📞 SUPPORT

En cas de problème :
1. Vérifier que la migration SQL est bien passée
2. Vérifier les colonnes ajoutées dans les tables
3. Vérifier les logs côté serveur
4. Tester avec SQL directement pour isoler le problème

