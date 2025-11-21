# 🤖 Fonctionnalité : Délégation IA par le Mentor

## 📋 Contexte

Actuellement, le système fonctionne ainsi :
- **Mode Solo** (pas de mentor) → L'IA valide automatiquement
- **Mode Mentor** (mentor actif) → Le mentor corrige manuellement (ou utilise l'assistant IA pour l'aider)

**PROBLÈME** : Un mentor peut être débordé et vouloir que **l'IA corrige automatiquement** certains explorateurs, tout en gardant le contrôle sur d'autres.

---

## 🎯 Objectif

Permettre au **mentor de choisir**, pour chaque explorateur, si :
- ✅ **Mode Manuel** : Le mentor corrige lui-même tous les défis/missions
- ✅ **Mode IA Auto** : L'IA valide automatiquement, le mentor supervise uniquement

---

## 🛠️ Solution : Paramètre par Explorateur (Option 1)

### **1. Migration SQL**

Ajouter une colonne `correction_mode` dans la table `explorers` :

```sql
-- Migration : Ajout du mode de correction
ALTER TABLE explorers
ADD COLUMN IF NOT EXISTS correction_mode TEXT DEFAULT 'manual';

-- Valeurs possibles : 'manual' ou 'ai_auto'
ALTER TABLE explorers
ADD CONSTRAINT correction_mode_check 
CHECK (correction_mode IN ('manual', 'ai_auto'));

-- Index pour performance
CREATE INDEX IF NOT EXISTS idx_explorers_correction_mode
ON explorers(correction_mode);

-- Commentaire
COMMENT ON COLUMN explorers.correction_mode IS 
'Mode de correction : manual (mentor corrige) ou ai_auto (IA valide automatiquement)';
```

---

### **2. Interface Mentor : Paramètres de l'Explorateur**

Dans l'écran de détails de l'explorateur, ajouter une section **"Paramètres de Correction"** :

```typescript
// MentorExplorerDetailScreen.tsx

<View style={styles.settingsCard}>
    <Text style={styles.settingsTitle}>⚙️ Paramètres de Correction</Text>
    
    <View style={styles.radioGroup}>
        <TouchableOpacity 
            style={styles.radioOption}
            onPress={() => setCorrectionMode('manual')}
        >
            <View style={[
                styles.radio, 
                correctionMode === 'manual' && styles.radioSelected
            ]} />
            <View>
                <Text style={styles.radioLabel}>Je corrige manuellement</Text>
                <Text style={styles.radioDesc}>
                    Tu recevras toutes les soumissions et devras les corriger
                </Text>
            </View>
        </TouchableOpacity>

        <TouchableOpacity 
            style={styles.radioOption}
            onPress={() => setCorrectionMode('ai_auto')}
        >
            <View style={[
                styles.radio, 
                correctionMode === 'ai_auto' && styles.radioSelected
            ]} />
            <View>
                <Text style={styles.radioLabel}>L'IA corrige automatiquement</Text>
                <Text style={styles.radioDesc}>
                    L'IA validera automatiquement. Tu pourras superviser les résultats
                </Text>
            </View>
        </TouchableOpacity>
    </View>

    <TouchableOpacity 
        style={styles.saveButton}
        onPress={handleSaveCorrectionMode}
    >
        <Text style={styles.saveButtonText}>Enregistrer</Text>
    </TouchableOpacity>
</View>
```

---

### **3. Logique Backend : Modification de `saveDefiProgress`**

Dans `services/dataService.ts`, modifier la logique pour respecter le `correction_mode` :

```typescript
export const saveDefiProgress = async (
    // ... params existants
): Promise<{ success: boolean; aiValidated?: boolean; aiFeedback?: string; aiScore?: number; finalStatus?: string; }> => {
    
    // ... code existant ...

    // 🆕 Vérifier le mode de correction de l'explorateur
    const { data: explorerData } = await supabase
        .from('explorers')
        .select('correction_mode')
        .eq('explorer_uuid', userId)
        .single();

    const correctionMode = explorerData?.correction_mode || 'manual';

    let evaluationStatus: string;
    let shouldCallAI = false;

    // Déterminer le status selon le mode de correction
    if (hasMentor) {
        if (correctionMode === 'ai_auto') {
            // Mode IA : même comportement que le mode solo
            evaluationStatus = 'COMPLETION_IMMEDIATE';
            shouldCallAI = true;
        } else {
            // Mode Manuel : soumission au mentor
            evaluationStatus = 'SOUMIS';
            shouldCallAI = false;
        }
    } else {
        // Pas de mentor : IA par défaut (comportement existant)
        evaluationStatus = 'COMPLETION_IMMEDIATE';
        shouldCallAI = true;
    }

    // ... reste du code (appel IA si shouldCallAI === true) ...
};
```

---

### **4. Logique Backend : Modification de `submitDailyReport`**

Dans `services/dailyChallengeService.ts`, même logique :

```typescript
export async function submitDailyReport(
    challengeId: string,
    report: { /* ... */ },
    language: 'fr' | 'en' = 'fr'
): Promise<{ success: boolean; aiFeedback?: string; aiScore?: number; validated?: boolean }> {

    // ... code existant ...

    // 🆕 Vérifier le mode de correction
    const { data: explorerData } = await supabase
        .from('explorers')
        .select('correction_mode')
        .eq('explorer_uuid', userId)
        .single();

    const correctionMode = explorerData?.correction_mode || 'manual';

    let shouldValidate = false;

    // Déterminer si l'IA doit valider
    if (hasMentor) {
        if (correctionMode === 'ai_auto') {
            // Mode IA : validation automatique
            shouldValidate = true; // L'IA va décider
        } else {
            // Mode Manuel : soumission au mentor
            shouldValidate = false; // Le mentor corrigera
        }
    } else {
        // Pas de mentor : IA par défaut
        shouldValidate = true;
    }

    // ... reste du code (appel IA si shouldValidate) ...
}
```

---

### **5. Notification au Mentor**

Quand le mode est `ai_auto`, le mentor reçoit quand même des **notifications de supervision** :

```typescript
// Après validation IA
if (correctionMode === 'ai_auto' && aiScore !== undefined) {
    // Notifier le mentor du résultat
    await sendNotificationToMentor(mentorId, {
        type: 'ai_validation_complete',
        explorerName: explorerName,
        challengeTitle: challengeTitle,
        aiScore: aiScore,
        validated: finalStatus === 'completed',
        feedback: aiFeedback
    });
}
```

**Notification** :
```
🤖 IA a validé le défi de Antoine
"Aide une mamie" → ✅ Validé (Score: 85/100)

[Voir le détail]
```

Le mentor peut :
- Voir le feedback de l'IA
- **Overrider** la décision si nécessaire
- Changer le mode à tout moment

---

## 📱 UI/UX

### **Écran Mentor : Liste des Explorateurs**

Ajouter un indicateur visuel du mode :

```
┌─────────────────────────────────────────┐
│  Mes Explorateurs                       │
│                                         │
│  👤 Antoine                    [🤖 IA]  │
│  📊 12 défis complétés                  │
│  [Voir Profil]                          │
│                                         │
│  👤 Sophie                     [👨‍🏫 Manuel]│
│  📊 8 défis complétés                   │
│  [Voir Profil]                          │
└─────────────────────────────────────────┘
```

---

### **Écran Mentor : Détails Explorateur**

```
┌─────────────────────────────────────────┐
│  Antoine                                │
│  📊 12 défis complétés                  │
│                                         │
│  ⚙️ Paramètres de Correction            │
│                                         │
│  ○ Je corrige manuellement              │
│     Tu recevras toutes les soumissions  │
│                                         │
│  ● L'IA corrige automatiquement         │
│     L'IA validera automatiquement.      │
│     Tu pourras superviser les résultats │
│                                         │
│  [Enregistrer]                          │
└─────────────────────────────────────────┘
```

---

### **Écran Mentor : Historique IA**

Si mode `ai_auto`, ajouter un onglet **"Validations IA"** :

```
┌─────────────────────────────────────────┐
│  [Soumissions] [Validations IA]         │
│                                         │
│  🤖 Défi Quotidien - 18/11/2025         │
│  "Aide une mamie"                       │
│  ✅ Validé par l'IA (Score: 85/100)     │
│  [Voir le détail]                       │
│                                         │
│  🤖 Mission Module 1 - 17/11/2025       │
│  "Résoudre le problème..."              │
│  ⚠️ Révision demandée (Score: 45/100)   │
│  [Voir le détail]                       │
└─────────────────────────────────────────┘
```

Le mentor peut cliquer pour :
- Voir la réponse de l'explorateur
- Voir le feedback de l'IA
- **Override** : Valider manuellement ou demander une nouvelle soumission

---

## 🎯 Avantages

### **Pour le Mentor** 👨‍🏫
- ✅ **Gagne du temps** sur les défis quotidiens simples
- ✅ **Se concentre** sur les missions complexes
- ✅ **Garde le contrôle** : peut superviser et override
- ✅ **Flexibilité** : peut changer le mode à tout moment

### **Pour l'Explorateur** 👶
- ✅ **Feedback rapide** : pas besoin d'attendre le mentor
- ✅ **Motivation** : validation immédiate
- ✅ **Cohérence** : même expérience que le mode solo

### **Pour le Système** 🚀
- ✅ **Scalabilité** : un mentor peut gérer plus d'explorateurs
- ✅ **Qualité** : l'IA est cohérente dans ses évaluations
- ✅ **Traçabilité** : tout est logué pour supervision

---

## 📊 Cas d'Usage

### **Cas 1 : Mentor Débordé**
*Un mentor a 10 explorateurs et manque de temps*

**Solution** :
- Mode `ai_auto` pour les défis quotidiens simples
- Le mentor se concentre sur les missions modules importantes
- Il supervise les validations IA 1x par semaine

---

### **Cas 2 : Mentor Pédagogue**
*Un mentor veut corriger personnellement chaque soumission*

**Solution** :
- Mode `manual` pour tous les explorateurs
- Le mentor utilise l'assistant IA pour l'aider à rédiger
- Contrôle total sur le feedback

---

### **Cas 3 : Mentor Hybride**
*Un mentor a 2 explorateurs : un autonome, un qui a besoin de soutien*

**Solution** :
- Mode `ai_auto` pour l'explorateur autonome
- Mode `manual` pour l'explorateur qui a besoin de soutien personnalisé
- Optimise son temps selon les besoins

---

## 🚀 Plan d'Implémentation

### **Phase 1 : Backend** (1-2h)
1. ✅ Migration SQL : Ajouter colonne `correction_mode`
2. ✅ Modifier `saveDefiProgress` pour respecter le mode
3. ✅ Modifier `submitDailyReport` pour respecter le mode
4. ✅ Ajouter notifications de supervision

### **Phase 2 : Frontend** (2-3h)
1. ✅ Écran paramètres explorateur (radio buttons)
2. ✅ Indicateur de mode dans la liste des explorateurs
3. ✅ Onglet "Validations IA" pour supervision
4. ✅ Fonction override pour le mentor

### **Phase 3 : Test** (1h)
1. ✅ Tester mode `manual` → soumissions au mentor
2. ✅ Tester mode `ai_auto` → validation IA automatique
3. ✅ Tester changement de mode en cours de route
4. ✅ Tester notifications

### **Phase 4 : Documentation** (30min)
1. ✅ Mettre à jour la doc utilisateur
2. ✅ Ajouter tutoriel pour les mentors

---

## 📝 Translations

### **Français**

```json
"mentor": {
  "correction_mode_title": "Paramètres de Correction",
  "correction_mode_manual": "Je corrige manuellement",
  "correction_mode_manual_desc": "Tu recevras toutes les soumissions et devras les corriger",
  "correction_mode_ai": "L'IA corrige automatiquement",
  "correction_mode_ai_desc": "L'IA validera automatiquement. Tu pourras superviser les résultats",
  "ai_validations_tab": "Validations IA",
  "ai_validated": "Validé par l'IA",
  "ai_revision_requested": "Révision demandée par l'IA",
  "override_validation": "Modifier la validation",
  "mode_indicator_ai": "IA",
  "mode_indicator_manual": "Manuel"
}
```

### **Anglais**

```json
"mentor": {
  "correction_mode_title": "Correction Settings",
  "correction_mode_manual": "I correct manually",
  "correction_mode_manual_desc": "You will receive all submissions and need to correct them",
  "correction_mode_ai": "AI corrects automatically",
  "correction_mode_ai_desc": "AI will validate automatically. You can supervise the results",
  "ai_validations_tab": "AI Validations",
  "ai_validated": "Validated by AI",
  "ai_revision_requested": "Revision requested by AI",
  "override_validation": "Override validation",
  "mode_indicator_ai": "AI",
  "mode_indicator_manual": "Manual"
}
```

---

## ✅ Statut

**NON IMPLÉMENTÉ** - À faire dans un prochain sprint

---

## 📞 Questions / Décisions

- [ ] Doit-on permettre au mentor de changer le mode **rétroactivement** (affecter les soumissions en attente) ?
- [ ] Doit-on ajouter un mode **"hybride"** (IA pour défis quotidiens, manuel pour missions) ?
- [ ] Doit-on limiter le nombre de changements de mode (pour éviter les abus) ?

---

**Prêt à implémenter quand tu veux !** 🚀



