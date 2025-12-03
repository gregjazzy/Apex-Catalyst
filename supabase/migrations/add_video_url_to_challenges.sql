-- Migration : Ajouter video_url pour les défis prioritaires du Défi Show
-- Cette colonne permet d'associer une vidéo YouTube de présentation au défi hebdomadaire

-- Ajouter la colonne video_url
ALTER TABLE daily_challenge_templates
ADD COLUMN IF NOT EXISTS video_url TEXT;

-- Commentaire pour documentation
COMMENT ON COLUMN daily_challenge_templates.video_url IS 'URL de la vidéo YouTube de présentation du Défi Show';

-- Fonction pour activer un défi prioritaire avec vidéo
CREATE OR REPLACE FUNCTION set_priority_challenge_with_video(
    p_template_id TEXT,
    p_start_date TIMESTAMP WITH TIME ZONE,
    p_end_date TIMESTAMP WITH TIME ZONE,
    p_show_episode TEXT DEFAULT NULL,
    p_video_url TEXT DEFAULT NULL
)
RETURNS VOID AS $$
BEGIN
    -- Désactiver tous les autres défis prioritaires
    UPDATE daily_challenge_templates
    SET is_priority = false
    WHERE is_priority = true;
    
    -- Activer le nouveau défi prioritaire avec vidéo
    UPDATE daily_challenge_templates
    SET 
        is_priority = true,
        priority_start_date = p_start_date,
        priority_end_date = p_end_date,
        show_episode = p_show_episode,
        video_url = p_video_url,
        should_blink = true,
        blink_duration_seconds = 4
    WHERE id = p_template_id;
    
    RAISE NOTICE 'Défi prioritaire activé: % (Episode: %, Video: %)', p_template_id, p_show_episode, p_video_url;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Fonction pour obtenir le défi prioritaire actif avec sa vidéo
CREATE OR REPLACE FUNCTION get_active_priority_with_video(p_language TEXT DEFAULT 'fr')
RETURNS TABLE (
    id TEXT,
    titre TEXT,
    instruction TEXT,
    show_episode TEXT,
    video_url TEXT,
    priority_start_date TIMESTAMP WITH TIME ZONE,
    priority_end_date TIMESTAMP WITH TIME ZONE
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        t.id,
        t.titre,
        t.instruction,
        t.show_episode,
        t.video_url,
        t.priority_start_date,
        t.priority_end_date
    FROM daily_challenge_templates t
    WHERE t.is_priority = true
    AND t.language = p_language
    AND NOW() BETWEEN t.priority_start_date AND t.priority_end_date
    LIMIT 1;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

