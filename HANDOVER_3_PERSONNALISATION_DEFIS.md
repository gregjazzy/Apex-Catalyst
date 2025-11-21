# HANDOVER 3 - Personnalisation des Défis Quotidiens

**Date**: 16 novembre 2025  
**Statut**: EN COURS - Problème de personnalisation à résoudre

---

## 🎯 OBJECTIF PRINCIPAL

Implémenter un système de défis quotidiens personnalisés qui:
1. Utilise les données du questionnaire parent (table `child_profiles`)
2. Remplace dynamiquement les variables dans les défis (ex: `{best_friend}` → "Juan")
3. Affiche le contenu pédagogique complet (`lecon_strategique`, `conseil_continuite`, `impact_long_terme`)

---

## ✅ CE QUI EST TERMINÉ

### 1. **Base de données**
- ✅ Table `child_profiles` créée et fonctionnelle
- ✅ Table `daily_challenge_templates` avec 140 défis (FR + EN)
- ✅ Table `daily_challenges` avec colonnes pédagogiques ajoutées
- ✅ Policies RLS configurées et fonctionnelles
- ✅ Fonction `generate_daily_challenge_for_explorer` créée

### 2. **Questionnaire Parent**
- ✅ Component `ParentQuestionnaireModal.tsx` créé et fonctionnel
- ✅ 10 questions collectées (meilleur ami, addiction, forces, défis, objectifs)
- ✅ Badge "Personnaliser l'expérience" sur dashboard mentor
- ✅ Sauvegarde et modification des données OK
- ✅ Traductions FR/EN complètes

### 3. **Contenu Pédagogique**
- ✅ 140 défis quotidiens créés (80 initiaux + 60 supplémentaires)
- ✅ Structure pédagogique complète pour chaque défi:
  - `lecon_strategique` (pourquoi c'est important - AVANT)
  - `conseil_continuite` (encouragement - APRÈS)
  - `impact_long_terme` (bénéfices à long terme)
- ✅ 50 défis avec variables de personnalisation intégrées
- ✅ Traductions FR + EN dans Supabase

### 4. **UI/UX**
- ✅ Card "Défi Quotidien" sur dashboard explorateur
- ✅ Navigation vers `DailyChallengeScreen`
- ✅ Bouton retour sur `SpeedDrillScreen` corrigé
- ✅ Design responsive desktop/mobile

---

## ❌ PROBLÈME ACTUEL

### **Symptôme**
Les défis quotidiens ne se personnalisent pas correctement:
- Variables non remplacées: `{best_friend}` reste au lieu de "Juan"
- OU variables remplacées par défaut: "ton ami" au lieu de "Juan"

### **Données Vérifiées**
1. ✅ **Table `child_profiles`**: Données correctes pour Benoit
   ```sql
   explorer_id: "2a6b56dc-81d3-4c97-a8a9-ce8d621cf8c2"
   best_friend: "Juan"
   favorite_activity: "Foot"
   -- etc.
   ```

2. ✅ **Authentification**: User connecté avec le bon `explorer_id`

3. ❓ **Table `daily_challenges`**: 
   - `description` est parfois vide ou NULL
   - Variables non remplacées dans certains cas

### **Cause Identifiée**
La fonction SQL `generate_daily_challenge_for_explorer` a des problèmes:

1. **Problème de récupération du profil**: `SELECT * INTO v_profile` ne fonctionne pas correctement
2. **Problème RLS**: `SECURITY DEFINER` vs `SECURITY INVOKER` - conflit de permissions
3. **Problème de mapping**: Les champs ne sont pas tous correctement insérés dans `daily_challenges`

### **Dernière Version de la Fonction**
Fichier: `SQL_FIX_VRAIMENT_FINAL.sql`
- Utilise des variables explicites pour chaque champ du profil
- `SECURITY INVOKER` au lieu de `SECURITY DEFINER`
- Logique de remplacement des variables améliorée

---

## 🔧 PROCHAINES ÉTAPES

### **Étape 1: Vérification SQL**
```sql
-- 1. Vérifier que les colonnes existent dans daily_challenges
SELECT column_name 
FROM information_schema.columns 
WHERE table_name = 'daily_challenges' 
AND column_name IN ('lecon_strategique', 'conseil_continuite', 'impact_long_terme');

-- 2. Tester la récupération du profil
SELECT best_friend, favorite_activity, favorite_game
FROM child_profiles 
WHERE explorer_id = '2a6b56dc-81d3-4c97-a8a9-ce8d621cf8c2';

-- 3. Vérifier les templates avec variables
SELECT id, titre, instruction 
FROM daily_challenge_templates 
WHERE instruction LIKE '%{best_friend}%' 
AND language = 'fr' 
AND is_active = true;
```

### **Étape 2: Appliquer le Fix**
1. Copier le contenu de `SQL_FIX_VRAIMENT_FINAL.sql`
2. L'exécuter dans l'éditeur SQL Supabase
3. Supprimer les défis existants: `DELETE FROM daily_challenges WHERE challenge_date = CURRENT_DATE;`
4. Tester la génération: `SELECT generate_daily_challenge_for_explorer('2a6b56dc-81d3-4c97-a8a9-ce8d621cf8c2', 'fr');`

### **Étape 3: Vérification dans l'App**
1. Relancer l'app (`npx expo start`)
2. Se connecter avec Benoit
3. Aller sur le dashboard
4. Cliquer sur "Défi Quotidien"
5. **VÉRIFIER**:
   - Le défi s'affiche correctement
   - Les champs pédagogiques sont présents
   - Si le défi contient `{best_friend}`, il doit afficher "Juan"

### **Étape 4: Debug Avancé (si ça ne marche toujours pas)**
```sql
-- Créer une fonction de test pour voir les étapes
CREATE OR REPLACE FUNCTION test_personalization_debug(p_explorer_id TEXT)
RETURNS TABLE (
    step TEXT,
    value TEXT
) AS $$
DECLARE
    v_best_friend TEXT;
    v_template RECORD;
BEGIN
    -- Étape 1: Récupérer le profil
    SELECT best_friend INTO v_best_friend 
    FROM child_profiles 
    WHERE explorer_id = p_explorer_id;
    
    RETURN QUERY SELECT 'profile_best_friend'::TEXT, COALESCE(v_best_friend, 'NULL')::TEXT;
    
    -- Étape 2: Récupérer un template avec variable
    SELECT * INTO v_template 
    FROM daily_challenge_templates 
    WHERE instruction LIKE '%{best_friend}%' 
    AND language = 'fr' 
    AND is_active = true 
    LIMIT 1;
    
    RETURN QUERY SELECT 'template_id'::TEXT, COALESCE(v_template.id, 'NULL')::TEXT;
    RETURN QUERY SELECT 'template_instruction_original'::TEXT, COALESCE(v_template.instruction, 'NULL')::TEXT;
    
    -- Étape 3: Tester le remplacement
    RETURN QUERY SELECT 'template_instruction_replaced'::TEXT, 
        REPLACE(v_template.instruction, '{best_friend}', COALESCE(v_best_friend, 'ton ami'))::TEXT;
END;
$$ LANGUAGE plpgsql SECURITY INVOKER;

-- Exécuter le test
SELECT * FROM test_personalization_debug('2a6b56dc-81d3-4c97-a8a9-ce8d621cf8c2');
```

---

## 📁 FICHIERS CLÉS

### **SQL**
- `SQL_FIX_VRAIMENT_FINAL.sql` - Dernière version de la fonction (À APPLIQUER)
- `SQL_ADD_COLUMNS_DAILY_CHALLENGES.sql` - Ajout colonnes pédagogiques
- `supabase/child_profiles_schema.sql` - Schéma du profil enfant
- `supabase/daily_challenges_schema_FIXED.sql` - Schéma complet

### **Services TypeScript**
- `services/dailyChallengeService.ts` - Logique métier défis quotidiens
- `services/dataService.ts` - CRUD child_profiles

### **Screens**
- `screens/DailyChallengeScreen.tsx` - Affichage du défi (mobile)
- `screens/DailyChallengeScreenDesktop.tsx` - Affichage du défi (desktop)
- `screens/MentorDashboardScreen.tsx` - Badge personnalisation

### **Components**
- `components/ParentQuestionnaireModal.tsx` - Questionnaire parent

### **Traductions**
- `translations/fr.json` - Section `questionnaire.*`
- `translations/en.json` - Section `questionnaire.*`

---

## 🔍 VARIABLES DE PERSONNALISATION DISPONIBLES

Les variables suivantes peuvent être utilisées dans les défis:

| Variable | Exemple de valeur | Fallback |
|----------|-------------------|----------|
| `{best_friend}` | Juan | ton ami |
| `{favorite_activity}` | Foot | ton activité préférée |
| `{favorite_game}` | Fortnite | ton jeu préféré |
| `{addiction_type}` | jeux vidéo | écrans |
| `{addiction_detail}` | Fortnite | jeux |
| `{sibling_name}` | Marie | ton frère/ta sœur |

---

## 🐛 PROBLÈMES RÉSOLUS RÉCEMMENT

1. ✅ **RLS sur `child_profiles`**: Résolu en utilisant `AsyncStorage` pour la session Supabase
2. ✅ **Badge non mis à jour**: Résolu en rechargeant les explorateurs après questionnaire
3. ✅ **Colonnes manquantes**: Ajout de `lecon_strategique`, `conseil_continuite`, `impact_long_terme`
4. ✅ **Traductions questionnaire**: Toutes les chaînes utilisent `t()`
5. ✅ **Support multilingue**: Paramètre `p_language` dans la fonction SQL

---

## 💡 NOTES IMPORTANTES

1. **NE PAS utiliser `SECURITY DEFINER`**: Utiliser `SECURITY INVOKER` pour que la fonction s'exécute avec les permissions de l'utilisateur connecté
2. **Variables explicites**: Ne pas utiliser `SELECT * INTO v_profile` mais déclarer chaque variable (`v_best_friend`, etc.)
3. **Test avec le bon défi**: Tous les défis n'ont pas de variables - vérifier que le défi testé contient bien `{best_friend}` ou autre
4. **Supprimer le cache**: `DELETE FROM daily_challenges WHERE challenge_date = CURRENT_DATE;` avant chaque test

---

## 🎯 CRITÈRES DE SUCCÈS

Le système sera considéré comme fonctionnel quand:
1. ✅ Le questionnaire parent sauvegarde les données
2. ✅ Les défis quotidiens s'affichent avec le contenu pédagogique complet
3. ❌ **Les variables sont remplacées par les vraies valeurs** (ex: "Juan" au lieu de "ton ami")
4. ✅ Le système fonctionne en FR et EN
5. ✅ Pas d'erreur de permission ou RLS

---

**FICHIER DE FIX PRINCIPAL**: `SQL_FIX_VRAIMENT_FINAL.sql` (92 lignes)  
**ACTION IMMÉDIATE**: Appliquer ce SQL dans Supabase et tester




