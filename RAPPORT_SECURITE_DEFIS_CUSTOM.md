# 🔒 RAPPORT DE SÉCURITÉ : DÉFIS CUSTOM

## 📊 Résumé

**Date :** 25 novembre 2025  
**Analysé par :** Assistant IA  
**Statut :** 🚨 **VULNÉRABILITÉ CRITIQUE IDENTIFIÉE**

---

## 🚨 PROBLÈME IDENTIFIÉ

### Description
La fonction PostgreSQL `generate_daily_challenge_for_explorer()` **ne filtre PAS les défis custom** lors de l'assignation aléatoire des défis quotidiens.

### Impact
Un défi créé spécifiquement pour un explorateur (par exemple "Skyppy's Best Friend Today!" pour un enfant spécifique) **peut être assigné aléatoirement à n'importe quel autre explorateur**.

### Exemple concret
- **Explorateur A** : Parent crée un défi custom "Aide mamie Jacqueline" 
- **Explorateur B** : Peut recevoir ce défi alors qu'il ne connaît pas mamie Jacqueline ! 😱

---

## 📋 DÉFIS CUSTOM ACTUELS DANS LA BASE

D'après l'extraction Supabase, il y a **2 défis custom** :

1. **`custom_3349674a-c221-4fa7-949c-b6ccc9b47974_1763372666521`**
   - Thème : CREATIVITE
   - Titre : "aide une mamie"
   - Créé pour : Explorateur `3349674a-c221-4fa7-949c-b6ccc9b47974`

2. **`custom_3349674a-c221-4fa7-949c-b6ccc9b47974_1763592216956`**
   - Thème : EMPATHIE
   - Titre : "Skyppy's Best Friend Today!"
   - Créé pour : Explorateur `3349674a-c221-4fa7-949c-b6ccc9b47974`

---

## ✅ SOLUTION PROPOSÉE

### Modification de la fonction PostgreSQL

J'ai créé un fichier de correction : **`SQL_FIX_CUSTOM_CHALLENGES_SECURITY.sql`**

### Logique de filtrage

```sql
AND (
    -- Soit c'est un défi standard (ne commence pas par 'custom_')
    id NOT LIKE 'custom_%'
    -- Soit c'est un défi custom pour CET explorateur spécifiquement
    OR id LIKE 'custom_' || p_explorer_id || '_%'
)
```

### Comment ça marche

Format des IDs custom : `custom_{explorer_id}_{timestamp}`

**Exemples :**
- ✅ `COMM-01-FR` → Accessible à TOUS (ne commence pas par `custom_`)
- ✅ `custom_ABC123_1234567890` → Accessible UNIQUEMENT à l'explorateur `ABC123`
- ❌ `custom_XYZ789_1234567890` → **REFUSÉ** pour l'explorateur `ABC123`

---

## 🛠️ ACTIONS À EFFECTUER

### 1. Appliquer le correctif SQL

Exécutez le fichier :
```bash
psql -U postgres -d apex_database -f SQL_FIX_CUSTOM_CHALLENGES_SECURITY.sql
```

Ou via Supabase Dashboard :
1. Allez dans **SQL Editor**
2. Copiez-collez le contenu de `SQL_FIX_CUSTOM_CHALLENGES_SECURITY.sql`
3. Cliquez sur **Run**

### 2. Vérifier qu'il n'y a pas eu d'assignations incorrectes

Requête pour vérifier si des défis custom ont été assignés au mauvais explorateur :

```sql
SELECT 
    dc.id,
    dc.explorer_id AS explorer_qui_a_recu,
    dc.template_id,
    SUBSTRING(dc.template_id FROM 8 FOR 36) AS explorer_cible,
    dc.challenge_date,
    dc.title
FROM daily_challenges dc
WHERE dc.template_id LIKE 'custom_%'
  AND dc.explorer_id != SUBSTRING(dc.template_id FROM 8 FOR 36)
ORDER BY dc.challenge_date DESC;
```

Si cette requête retourne des résultats, ces défis ont été **mal assignés** et devraient être supprimés.

### 3. Tester la fonction corrigée

Créez un nouveau défi custom pour un explorateur et vérifiez qu'il n'apparaît pas pour les autres.

---

## 📊 STATISTIQUES

- **Défis standards (pour tous)** : 140
- **Défis custom (réservés)** : 2
- **Total** : 142

---

## 🔐 RECOMMANDATIONS SUPPLÉMENTAIRES

### 1. Ajouter une colonne `created_for_explorer_id` (optionnel)

Pour une sécurité renforcée, ajoutez une colonne explicite dans `daily_challenge_templates` :

```sql
ALTER TABLE daily_challenge_templates 
ADD COLUMN IF NOT EXISTS created_for_explorer_id TEXT DEFAULT NULL;

CREATE INDEX idx_templates_created_for 
ON daily_challenge_templates(created_for_explorer_id) 
WHERE created_for_explorer_id IS NOT NULL;
```

Puis dans `createCustomDailyChallenge()` :
```typescript
created_for_explorer_id: data.explorerId
```

### 2. Ajouter une contrainte de vérification

```sql
ALTER TABLE daily_challenge_templates
ADD CONSTRAINT check_custom_has_owner
CHECK (
    id NOT LIKE 'custom_%' 
    OR created_for_explorer_id IS NOT NULL
);
```

### 3. Policy RLS (Row Level Security)

Si vous utilisez RLS dans Supabase :

```sql
CREATE POLICY "Custom templates only for creator"
ON daily_challenge_templates FOR SELECT
USING (
    id NOT LIKE 'custom_%'
    OR created_for_explorer_id = auth.uid()::TEXT
);
```

---

## ✅ CHECKLIST DE VÉRIFICATION

- [ ] Fichier SQL créé : `SQL_FIX_CUSTOM_CHALLENGES_SECURITY.sql`
- [ ] Fonction PostgreSQL corrigée
- [ ] Vérification des assignations incorrectes (requête ci-dessus)
- [ ] Test avec un nouveau défi custom
- [ ] Documentation mise à jour

---

## 📝 NOTES

Cette vulnérabilité était **silencieuse** : elle ne causait pas d'erreur, mais créait une mauvaise expérience utilisateur où un enfant pouvait recevoir un défi personnalisé pour un autre enfant.

**Impact business :**
- Confusion des parents
- Perte de confiance
- Défis non pertinents pour l'enfant

**Priorité :** 🔴 **CRITIQUE** - À corriger immédiatement avant production.

---

**Rapport généré le :** 25 novembre 2025  
**Fichiers créés :**
- `SQL_FIX_CUSTOM_CHALLENGES_SECURITY.sql` (correctif)
- `RAPPORT_SECURITE_DEFIS_CUSTOM.md` (ce document)

