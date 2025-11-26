ALTER TABLE daily_challenge_templates
ADD COLUMN IF NOT EXISTS is_priority BOOLEAN DEFAULT false,
ADD COLUMN IF NOT EXISTS priority_start_date TIMESTAMP WITH TIME ZONE,
ADD COLUMN IF NOT EXISTS priority_end_date TIMESTAMP WITH TIME ZONE,
ADD COLUMN IF NOT EXISTS show_episode TEXT,
ADD COLUMN IF NOT EXISTS should_blink BOOLEAN DEFAULT true,
ADD COLUMN IF NOT EXISTS blink_duration_seconds INTEGER DEFAULT 4;

CREATE INDEX IF NOT EXISTS idx_daily_challenge_templates_priority 
ON daily_challenge_templates(is_priority, priority_start_date, priority_end_date) 
WHERE is_priority = true;

CREATE OR REPLACE FUNCTION set_priority_challenge(
    p_template_id TEXT,
    p_start_date TIMESTAMP WITH TIME ZONE,
    p_end_date TIMESTAMP WITH TIME ZONE,
    p_show_episode TEXT DEFAULT NULL
)
RETURNS VOID AS $$
BEGIN
    UPDATE daily_challenge_templates
    SET is_priority = false
    WHERE is_priority = true
    AND language = (SELECT language FROM daily_challenge_templates WHERE id = p_template_id);
    
    UPDATE daily_challenge_templates
    SET 
        is_priority = true,
        priority_start_date = p_start_date,
        priority_end_date = p_end_date,
        show_episode = p_show_episode,
        should_blink = true,
        blink_duration_seconds = 4
    WHERE id = p_template_id;
    
    RAISE NOTICE 'Défi prioritaire activé: % (Episode: %)', p_template_id, p_show_episode;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE FUNCTION clear_priority_challenge(p_template_id TEXT)
RETURNS VOID AS $$
BEGIN
    UPDATE daily_challenge_templates
    SET 
        is_priority = false,
        priority_start_date = NULL,
        priority_end_date = NULL,
        show_episode = NULL
    WHERE id = p_template_id;
    
    RAISE NOTICE 'Défi prioritaire désactivé: %', p_template_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE FUNCTION get_active_priority_challenge(p_language TEXT DEFAULT 'fr')
RETURNS TABLE (
    id TEXT,
    titre TEXT,
    instruction TEXT,
    lecon_strategique TEXT,
    conseil_continuite TEXT,
    impact_long_terme TEXT[],
    show_episode TEXT,
    should_blink BOOLEAN,
    blink_duration_seconds INTEGER
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        dct.id,
        dct.titre,
        dct.instruction,
        dct.lecon_strategique,
        dct.conseil_continuite,
        dct.impact_long_terme,
        dct.show_episode,
        dct.should_blink,
        dct.blink_duration_seconds
    FROM daily_challenge_templates dct
    WHERE dct.is_priority = true
    AND dct.language = p_language
    AND NOW() BETWEEN dct.priority_start_date AND dct.priority_end_date
    ORDER BY dct.priority_start_date DESC
    LIMIT 1;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

