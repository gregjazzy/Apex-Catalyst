-- ========================================
-- MIGRATION : AI VALIDATOR
-- Date : 17 novembre 2025
-- Description : Ajoute les colonnes nécessaires pour l'AI Validator
-- ========================================

-- 1. Ajouter la colonne ai_validation_enabled dans la table explorers
-- Par défaut : activée pour tous les explorateurs
ALTER TABLE explorers 
ADD COLUMN IF NOT EXISTS ai_validation_enabled BOOLEAN DEFAULT true;

-- 2. Ajouter les colonnes pour stocker les feedbacks IA dans explorer_progress
ALTER TABLE explorer_progress 
ADD COLUMN IF NOT EXISTS ai_feedback TEXT;

ALTER TABLE explorer_progress 
ADD COLUMN IF NOT EXISTS feedback_source TEXT DEFAULT 'manual';

-- 3. Créer un index pour optimiser les requêtes
CREATE INDEX IF NOT EXISTS idx_explorers_ai_validation 
ON explorers(ai_validation_enabled);

-- 4. Ajouter des commentaires pour la documentation
COMMENT ON COLUMN explorers.ai_validation_enabled IS 
'Si true, l''IA valide automatiquement les défis. Si false, validation manuelle par le mentor.';

COMMENT ON COLUMN explorer_progress.ai_feedback IS 
'Feedback généré par l''IA (peut être différent du feedback final si le mentor le modifie)';

COMMENT ON COLUMN explorer_progress.feedback_source IS 
'Source du feedback : "ai" (IA seule), "mentor" (mentor seul), "ai_edited" (IA modifié par mentor)';

-- 5. Vérification (optionnel - pour debug)
-- SELECT column_name, data_type, column_default 
-- FROM information_schema.columns 
-- WHERE table_name = 'explorers' AND column_name = 'ai_validation_enabled';

-- ========================================
-- FIN DE LA MIGRATION
-- ========================================




