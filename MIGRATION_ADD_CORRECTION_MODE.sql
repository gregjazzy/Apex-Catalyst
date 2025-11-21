-- =====================================================
-- Migration : Ajout du mode de correction par explorateur
-- Date : 2025-11-17
-- Description : Permet au mentor de choisir si l'IA corrige automatiquement ou s'il corrige manuellement
-- =====================================================

-- 1. Ajouter la colonne correction_mode
ALTER TABLE explorers
ADD COLUMN IF NOT EXISTS correction_mode TEXT DEFAULT 'manual';

-- 2. Contrainte : Valeurs acceptées uniquement 'manual' ou 'ai_auto'
ALTER TABLE explorers
DROP CONSTRAINT IF EXISTS correction_mode_check;

ALTER TABLE explorers
ADD CONSTRAINT correction_mode_check 
CHECK (correction_mode IN ('manual', 'ai_auto'));

-- 3. Index pour améliorer les performances des requêtes
CREATE INDEX IF NOT EXISTS idx_explorers_correction_mode
ON explorers(correction_mode);

-- 4. Commentaire pour documentation
COMMENT ON COLUMN explorers.correction_mode IS 
'Mode de correction : manual (mentor corrige) ou ai_auto (IA valide automatiquement). Par défaut: manual';

-- 5. Mettre tous les explorateurs existants en mode 'manual' par défaut
UPDATE explorers
SET correction_mode = 'manual'
WHERE correction_mode IS NULL;

-- =====================================================
-- Vérification
-- =====================================================

-- Afficher les explorateurs avec leur mode de correction
SELECT 
    name,
    pin_code,
    correction_mode,
    is_solo,
    CASE 
        WHEN is_solo = true THEN '🤖 Solo (IA auto)'
        WHEN correction_mode = 'ai_auto' THEN '🤖 IA Auto'
        ELSE '👨‍🏫 Manuel'
    END as mode_affichage
FROM explorers
ORDER BY name;

-- Compter les explorateurs par mode
SELECT 
    correction_mode,
    COUNT(*) as nb_explorateurs
FROM explorers
GROUP BY correction_mode;

-- =====================================================
-- Rollback (en cas de problème)
-- =====================================================

/*
-- Pour annuler cette migration :
ALTER TABLE explorers DROP CONSTRAINT IF EXISTS correction_mode_check;
DROP INDEX IF EXISTS idx_explorers_correction_mode;
ALTER TABLE explorers DROP COLUMN IF EXISTS correction_mode;
*/



