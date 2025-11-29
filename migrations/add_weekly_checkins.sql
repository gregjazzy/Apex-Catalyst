-- Migration: Ajouter le système de check-in quotidien pour les défis hebdomadaires
-- Date: 2025-11-29

-- Ajouter la colonne daily_checkins à la table explorer_daily_challenges
-- Format JSONB: ["2025-11-25", "2025-11-26", "2025-11-28"]
ALTER TABLE explorer_daily_challenges 
ADD COLUMN IF NOT EXISTS daily_checkins JSONB DEFAULT '[]'::jsonb;

-- Ajouter un index pour améliorer les performances des requêtes sur les check-ins
CREATE INDEX IF NOT EXISTS idx_explorer_daily_challenges_checkins 
ON explorer_daily_challenges USING GIN (daily_checkins);

-- Commentaire pour documentation
COMMENT ON COLUMN explorer_daily_challenges.daily_checkins IS 
'Array JSON des dates où l''explorateur a coché son défi quotidien. Ex: ["2025-11-25", "2025-11-26"]';

-- Fonction pour ajouter un check-in pour aujourd'hui
CREATE OR REPLACE FUNCTION add_daily_checkin(challenge_id UUID)
RETURNS JSONB AS $$
DECLARE
    today_date TEXT;
    current_checkins JSONB;
    updated_checkins JSONB;
BEGIN
    today_date := TO_CHAR(CURRENT_DATE, 'YYYY-MM-DD');
    
    -- Récupérer les check-ins actuels
    SELECT daily_checkins INTO current_checkins
    FROM explorer_daily_challenges
    WHERE id = challenge_id;
    
    -- Vérifier si aujourd'hui n'est pas déjà dans la liste
    IF NOT (current_checkins ? today_date) THEN
        -- Ajouter la date d'aujourd'hui
        updated_checkins := current_checkins || to_jsonb(today_date);
        
        -- Mettre à jour la table
        UPDATE explorer_daily_challenges
        SET daily_checkins = updated_checkins,
            updated_at = NOW()
        WHERE id = challenge_id;
        
        RETURN updated_checkins;
    END IF;
    
    RETURN current_checkins;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Fonction pour vérifier si l'explorateur a coché aujourd'hui
CREATE OR REPLACE FUNCTION has_checked_today(challenge_id UUID)
RETURNS BOOLEAN AS $$
DECLARE
    today_date TEXT;
    current_checkins JSONB;
BEGIN
    today_date := TO_CHAR(CURRENT_DATE, 'YYYY-MM-DD');
    
    SELECT daily_checkins INTO current_checkins
    FROM explorer_daily_challenges
    WHERE id = challenge_id;
    
    RETURN current_checkins ? today_date;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Fonction pour obtenir le nombre de jours cochés cette semaine
CREATE OR REPLACE FUNCTION get_weekly_checkin_count(challenge_id UUID)
RETURNS INTEGER AS $$
DECLARE
    current_checkins JSONB;
    week_start DATE;
    count INTEGER := 0;
    checkin_date TEXT;
BEGIN
    -- Trouver le début de la semaine (dimanche)
    week_start := DATE_TRUNC('week', CURRENT_DATE)::DATE;
    
    SELECT daily_checkins INTO current_checkins
    FROM explorer_daily_challenges
    WHERE id = challenge_id;
    
    -- Compter les check-ins de cette semaine
    FOR checkin_date IN SELECT jsonb_array_elements_text(current_checkins)
    LOOP
        IF checkin_date::DATE >= week_start THEN
            count := count + 1;
        END IF;
    END LOOP;
    
    RETURN count;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

