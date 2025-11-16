-- ════════════════════════════════════════════════════════════════════════════
-- 🎯 DAILY CHALLENGES - SCRIPT D'INITIALISATION COMPLÈTE
-- ════════════════════════════════════════════════════════════════════════════
-- Ce script initialise tout le système de défis quotidiens:
-- 1. Tables (templates + challenges)
-- 2. Insertion des 140 templates
-- 3. Policies RLS
-- ════════════════════════════════════════════════════════════════════════════

\echo '📦 Chargement du schéma...'
\i daily_challenges_schema.sql

\echo '📚 Insertion des 140 templates...'
\i daily_challenges_templates_140.sql

\echo '✅ Installation complète terminée!'
\echo '📊 Vérification...'

SELECT 
    (SELECT COUNT(*) FROM daily_challenge_templates) as templates_count,
    (SELECT COUNT(*) FROM daily_challenges) as challenges_count;

\echo '🎯 Le système de défis quotidiens est prêt!'

