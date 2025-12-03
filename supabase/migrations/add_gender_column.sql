-- Migration: Ajouter la colonne gender aux tables explorers et mentors
-- Date: 2024-12-02

-- Ajouter la colonne gender à la table explorers
ALTER TABLE explorers 
ADD COLUMN IF NOT EXISTS gender TEXT DEFAULT 'male' 
CHECK (gender IN ('male', 'female'));

-- Ajouter la colonne gender à la table mentors (si elle existe)
-- ALTER TABLE mentors 
-- ADD COLUMN IF NOT EXISTS gender TEXT DEFAULT 'male' 
-- CHECK (gender IN ('male', 'female'));

-- Commentaire
COMMENT ON COLUMN explorers.gender IS 'Genre de l''explorateur pour l''avatar (male/female)';

