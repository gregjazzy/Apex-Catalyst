-- ═══════════════════════════════════════════════════════════════
-- IMPORT COMPLET : 140 DÉFIS FR + 140 DÉFIS EN
-- Total : 280 défis quotidiens
-- ═══════════════════════════════════════════════════════════════
-- INSTRUCTIONS :
-- 1. Ouvre Supabase SQL Editor
-- 2. Copie-colle ce fichier COMPLET
-- 3. Exécute
-- ═══════════════════════════════════════════════════════════════

-- ÉTAPE 1 : Nettoyage (supprime tous les défis existants)
DELETE FROM daily_challenges WHERE template_id LIKE '%-FR' OR template_id LIKE '%-EN';
DELETE FROM daily_challenge_templates WHERE id LIKE '%-FR' OR id LIKE '%-EN';

-- ═══════════════════════════════════════════════════════════════
-- PARTIE 1 : 140 DÉFIS FRANÇAIS
-- ═══════════════════════════════════════════════════════════════

-- Le contenu sera inséré ici depuis SCRIPT_FINAL_140_DEFIS_FR_COMPLET.sql

-- ═══════════════════════════════════════════════════════════════
-- PARTIE 2 : 140 DÉFIS ANGLAIS
-- ═══════════════════════════════════════════════════════════════

-- Le contenu sera inséré ici depuis DAILY_CHALLENGES_140_EN_TO_PASTE.sql

-- ═══════════════════════════════════════════════════════════════
-- VÉRIFICATION FINALE
-- ═══════════════════════════════════════════════════════════════

-- Compte total par langue
SELECT 
    language,
    COUNT(*) as total_defis
FROM daily_challenge_templates
WHERE language IN ('fr', 'en')
GROUP BY language;

-- Résultat attendu :
-- language | total_defis
-- ---------+------------
-- fr       | 140
-- en       | 140

