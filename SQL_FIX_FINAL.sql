CREATE OR REPLACE FUNCTION generate_daily_challenge_for_explorer(p_explorer_id TEXT, p_language TEXT DEFAULT 'fr')
RETURNS UUID AS $$
DECLARE
    v_challenge_id UUID;
    v_template RECORD;
    v_profile RECORD;
    v_today DATE := CURRENT_DATE;
    v_recent_template_ids TEXT[];
    v_personalized_title TEXT;
    v_personalized_instruction TEXT;
BEGIN
    SELECT id INTO v_challenge_id
    FROM daily_challenges
    WHERE explorer_id = p_explorer_id AND challenge_date = v_today;
    
    IF v_challenge_id IS NOT NULL THEN
        RETURN v_challenge_id;
    END IF;
    
    SELECT * INTO v_profile FROM child_profiles WHERE explorer_id = p_explorer_id;
    
    SELECT ARRAY_AGG(template_id) INTO v_recent_template_ids
    FROM daily_challenges
    WHERE explorer_id = p_explorer_id
      AND challenge_date >= v_today - INTERVAL '30 days'
      AND status = 'completed';
    
    SELECT * INTO v_template
    FROM daily_challenge_templates
    WHERE is_active = true
      AND language = p_language
      AND (v_recent_template_ids IS NULL OR id != ALL(v_recent_template_ids))
      AND (
          v_profile.main_challenge_1 = ANY(target_challenges)
          OR v_profile.main_challenge_2 = ANY(target_challenges)
          OR v_profile.parent_goal_1 = ANY(target_goals)
          OR v_profile.parent_goal_2 = ANY(target_goals)
      )
    ORDER BY RANDOM()
    LIMIT 1;
    
    IF v_template IS NULL THEN
        SELECT * INTO v_template
        FROM daily_challenge_templates
        WHERE is_active = true
          AND language = p_language
          AND (v_recent_template_ids IS NULL OR id != ALL(v_recent_template_ids))
        ORDER BY RANDOM()
        LIMIT 1;
    END IF;
    
    IF v_template IS NULL THEN
        RAISE EXCEPTION 'Aucun template disponible';
    END IF;
    
    v_personalized_title := v_template.titre;
    v_personalized_instruction := v_template.instruction;
    
    IF v_profile IS NOT NULL THEN
        v_personalized_title := REPLACE(v_personalized_title, '{best_friend}', COALESCE(v_profile.best_friend, 'ton ami'));
        v_personalized_instruction := REPLACE(v_personalized_instruction, '{best_friend}', COALESCE(v_profile.best_friend, 'ton ami'));
        v_personalized_instruction := REPLACE(v_personalized_instruction, '{favorite_activity}', COALESCE(v_profile.favorite_activity, 'ton activité préférée'));
        v_personalized_instruction := REPLACE(v_personalized_instruction, '{favorite_game}', COALESCE(v_profile.favorite_game, 'ton jeu préféré'));
        v_personalized_instruction := REPLACE(v_personalized_instruction, '{addiction_type}', COALESCE(v_profile.addiction_type, 'écrans'));
        v_personalized_instruction := REPLACE(v_personalized_instruction, '{addiction_detail}', COALESCE(v_profile.addiction_detail, 'jeux'));
        v_personalized_instruction := REPLACE(v_personalized_instruction, '{sibling_name}', COALESCE(v_profile.sibling_name, 'ton frère/ta sœur'));
    ELSE
        v_personalized_instruction := REPLACE(v_personalized_instruction, '{best_friend}', 'ton ami');
        v_personalized_instruction := REPLACE(v_personalized_instruction, '{favorite_activity}', 'ton activité préférée');
        v_personalized_instruction := REPLACE(v_personalized_instruction, '{favorite_game}', 'ton jeu préféré');
        v_personalized_instruction := REPLACE(v_personalized_instruction, '{addiction_type}', 'écrans');
        v_personalized_instruction := REPLACE(v_personalized_instruction, '{addiction_detail}', 'jeux');
        v_personalized_instruction := REPLACE(v_personalized_instruction, '{sibling_name}', 'ton frère/ta sœur');
    END IF;
    
    INSERT INTO daily_challenges (
        explorer_id, 
        template_id, 
        challenge_date, 
        title, 
        description, 
        goal, 
        tips, 
        status,
        lecon_strategique,
        conseil_continuite,
        impact_long_terme,
        xp_earned
    ) VALUES (
        p_explorer_id, 
        v_template.id, 
        v_today, 
        v_personalized_title, 
        v_personalized_instruction,
        v_template.lecon_strategique,
        ARRAY[v_template.conseil_continuite],
        'pending',
        v_template.lecon_strategique,
        v_template.conseil_continuite,
        v_template.impact_long_terme,
        v_template.xp
    )
    RETURNING id INTO v_challenge_id;
    
    RETURN v_challenge_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DELETE FROM daily_challenges WHERE challenge_date = CURRENT_DATE;




