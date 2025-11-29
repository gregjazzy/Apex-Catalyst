-- Migration: Système des 3 niveaux d'âge (Explorer/Challenger/Leader)
-- Date: 2025-11-29

-- =============================================
-- 1. AJOUTER LE NIVEAU D'ÂGE AUX TEMPLATES DE DÉFIS
-- =============================================

-- Ajouter la colonne age_level aux templates de défis quotidiens
ALTER TABLE daily_challenge_templates 
ADD COLUMN IF NOT EXISTS age_level TEXT DEFAULT 'all' 
CHECK (age_level IN ('explorer', 'challenger', 'leader', 'all'));

-- Commentaire pour documentation
COMMENT ON COLUMN daily_challenge_templates.age_level IS 
'Niveau d''âge cible: explorer (10-12), challenger (13-15), leader (16-18), all (tous)';

-- Index pour filtrer par niveau
CREATE INDEX IF NOT EXISTS idx_daily_challenge_templates_age_level 
ON daily_challenge_templates(age_level);

-- =============================================
-- 2. AJOUTER LA DATE DE NAISSANCE AUX EXPLORATEURS
-- =============================================

-- Ajouter la colonne birth_date aux explorateurs
ALTER TABLE explorers 
ADD COLUMN IF NOT EXISTS birth_date DATE;

-- Ajouter une colonne calculée pour le niveau (optionnel, pour faciliter les requêtes)
ALTER TABLE explorers 
ADD COLUMN IF NOT EXISTS age_level TEXT DEFAULT 'explorer'
CHECK (age_level IN ('explorer', 'challenger', 'leader'));

-- Commentaire pour documentation
COMMENT ON COLUMN explorers.birth_date IS 'Date de naissance de l''explorateur';
COMMENT ON COLUMN explorers.age_level IS 'Niveau d''âge calculé: explorer (10-12), challenger (13-15), leader (16-18)';

-- =============================================
-- 3. FONCTION POUR CALCULER LE NIVEAU D'ÂGE
-- =============================================

CREATE OR REPLACE FUNCTION calculate_age_level(birth_date DATE)
RETURNS TEXT AS $$
DECLARE
    age_years INTEGER;
BEGIN
    IF birth_date IS NULL THEN
        RETURN 'explorer'; -- Par défaut
    END IF;
    
    age_years := EXTRACT(YEAR FROM AGE(CURRENT_DATE, birth_date));
    
    IF age_years >= 16 THEN
        RETURN 'leader';
    ELSIF age_years >= 13 THEN
        RETURN 'challenger';
    ELSE
        RETURN 'explorer';
    END IF;
END;
$$ LANGUAGE plpgsql IMMUTABLE;

-- =============================================
-- 4. TRIGGER POUR METTRE À JOUR LE NIVEAU AUTOMATIQUEMENT
-- =============================================

CREATE OR REPLACE FUNCTION update_explorer_age_level()
RETURNS TRIGGER AS $$
BEGIN
    NEW.age_level := calculate_age_level(NEW.birth_date);
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Supprimer le trigger s'il existe
DROP TRIGGER IF EXISTS trigger_update_age_level ON explorers;

-- Créer le trigger
CREATE TRIGGER trigger_update_age_level
    BEFORE INSERT OR UPDATE OF birth_date ON explorers
    FOR EACH ROW
    EXECUTE FUNCTION update_explorer_age_level();

-- =============================================
-- 5. METTRE À JOUR LES TEMPLATES EXISTANTS
-- =============================================

-- Par défaut, tous les défis existants sont accessibles à tous (all)
-- On pourra les catégoriser plus tard
UPDATE daily_challenge_templates 
SET age_level = 'all' 
WHERE age_level IS NULL;

