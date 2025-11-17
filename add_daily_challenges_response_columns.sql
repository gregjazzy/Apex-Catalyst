-- Script SQL pour ajouter les colonnes de réponse et feedback aux défis quotidiens
-- À exécuter dans Supabase SQL Editor

-- 1. Ajouter la colonne pour la réponse de l'explorateur
ALTER TABLE daily_challenges 
ADD COLUMN IF NOT EXISTS explorer_response TEXT;

-- 2. Ajouter la colonne pour le feedback du parent/mentor
ALTER TABLE daily_challenges 
ADD COLUMN IF NOT EXISTS parent_feedback TEXT;

-- 3. Ajouter un index pour améliorer les performances de recherche
CREATE INDEX IF NOT EXISTS idx_daily_challenges_explorer_id_date 
ON daily_challenges(explorer_id, challenge_date DESC);

-- 4. Commenter les nouvelles colonnes pour documentation
COMMENT ON COLUMN daily_challenges.explorer_response IS 
'Réponse écrite par l''explorateur pour ce défi quotidien';

COMMENT ON COLUMN daily_challenges.parent_feedback IS 
'Feedback ou commentaire du parent/mentor sur la réponse de l''explorateur';

-- 5. Vérification : afficher la structure de la table
SELECT column_name, data_type, is_nullable, column_default
FROM information_schema.columns
WHERE table_name = 'daily_challenges'
ORDER BY ordinal_position;

