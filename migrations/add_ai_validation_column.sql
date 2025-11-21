-- Migration : Ajouter la colonne ai_validation_enabled à la table explorers
-- Date : 17 novembre 2025
-- Description : Permet au mentor de désactiver l'IA et reprendre la validation manuelle

-- Ajouter la colonne (par défaut activée)
ALTER TABLE explorers 
ADD COLUMN IF NOT EXISTS ai_validation_enabled BOOLEAN DEFAULT true;

-- Ajouter une colonne pour stocker le feedback IA dans explorer_progress
ALTER TABLE explorer_progress 
ADD COLUMN IF NOT EXISTS ai_feedback TEXT;

-- Ajouter une colonne pour savoir si le feedback vient de l'IA ou du mentor
ALTER TABLE explorer_progress 
ADD COLUMN IF NOT EXISTS feedback_source TEXT DEFAULT 'manual';
-- Valeurs possibles : 'ai', 'mentor', 'ai_edited'

-- Créer un index pour optimiser les requêtes
CREATE INDEX IF NOT EXISTS idx_explorers_ai_validation 
ON explorers(ai_validation_enabled);

-- Commentaires
COMMENT ON COLUMN explorers.ai_validation_enabled IS 'Si true, l''IA valide automatiquement les défis. Si false, validation manuelle par le mentor.';
COMMENT ON COLUMN explorer_progress.ai_feedback IS 'Feedback généré par l''IA (peut être différent du feedback final si le mentor le modifie)';
COMMENT ON COLUMN explorer_progress.feedback_source IS 'Source du feedback : ai (IA seule), mentor (mentor seul), ai_edited (IA modifié par mentor)';




