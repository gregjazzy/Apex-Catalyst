CREATE OR REPLACE FUNCTION generate_daily_challenge_for_explorer(p_explorer_id TEXT, p_language TEXT DEFAULT 'fr')
RETURNS UUID AS $$
DECLARE
    v_challenge_id UUID;
    v_template RECORD;
    v_today DATE := CURRENT_DATE;
    v_day_of_week INTEGER;
    v_challenge_date DATE;
    v_recent_template_ids TEXT[];
    v_personalized_title TEXT;
    v_personalized_instruction TEXT;
    v_best_friend TEXT;
    v_favorite_activity TEXT;
    v_favorite_game TEXT;
    v_addiction_type TEXT;
    v_addiction_detail TEXT;
    v_main_strength TEXT;
    v_main_challenge_1 TEXT;
    v_main_challenge_2 TEXT;
    v_parent_goal_1 TEXT;
    v_parent_goal_2 TEXT;
    v_sibling_name TEXT;
    v_sibling_age TEXT;
    v_parent_notes TEXT;
BEGIN
    v_day_of_week := EXTRACT(DOW FROM v_today);
    
    IF v_day_of_week = 0 THEN
        v_challenge_date := v_today;
    ELSIF v_day_of_week >= 1 AND v_day_of_week <= 2 THEN
        v_challenge_date := v_today - (v_day_of_week || ' days')::INTERVAL;
    ELSIF v_day_of_week = 3 THEN
        v_challenge_date := v_today;
    ELSE
        v_challenge_date := v_today - ((v_day_of_week - 3) || ' days')::INTERVAL;
    END IF;
    
    SELECT id INTO v_challenge_id
    FROM daily_challenges
    WHERE explorer_id = p_explorer_id AND challenge_date = v_challenge_date;
    
    IF v_challenge_id IS NOT NULL THEN
        RETURN v_challenge_id;
    END IF;
    
    IF (SELECT COUNT(*) FROM daily_challenges 
        WHERE explorer_id = p_explorer_id AND status = 'pending') >= 3 THEN
        DELETE FROM daily_challenges
        WHERE id = (
            SELECT id 
            FROM daily_challenges 
            WHERE explorer_id = p_explorer_id AND status = 'pending'
            ORDER BY challenge_date ASC
            LIMIT 1
        );
    END IF;
    
    SELECT 
        best_friend, 
        favorite_activity, 
        favorite_game, 
        addiction_type, 
        addiction_detail, 
        main_strength,
        main_challenge_1,
        main_challenge_2,
        parent_goal_1,
        parent_goal_2,
        sibling_name,
        sibling_age::TEXT,
        parent_notes
    INTO 
        v_best_friend, 
        v_favorite_activity, 
        v_favorite_game, 
        v_addiction_type, 
        v_addiction_detail, 
        v_main_strength,
        v_main_challenge_1,
        v_main_challenge_2,
        v_parent_goal_1,
        v_parent_goal_2,
        v_sibling_name,
        v_sibling_age,
        v_parent_notes
    FROM child_profiles 
    WHERE explorer_id = p_explorer_id;
    
    SELECT ARRAY_AGG(template_id) INTO v_recent_template_ids
    FROM daily_challenges
    WHERE explorer_id = p_explorer_id
      AND challenge_date >= v_today - INTERVAL '60 days'
      AND status = 'completed';
    
    SELECT * INTO v_template
    FROM daily_challenge_templates
    WHERE is_active = true
      AND language = p_language
      AND (v_recent_template_ids IS NULL OR id != ALL(v_recent_template_ids))
    ORDER BY RANDOM()
    LIMIT 1;
    
    IF v_template IS NULL THEN
        RAISE EXCEPTION 'Aucun template disponible';
    END IF;
    
    v_personalized_title := v_template.titre;
    v_personalized_instruction := v_template.instruction;
    
    v_personalized_title := REPLACE(v_personalized_title, '{best_friend}', COALESCE(v_best_friend, 'ton ami'));
    v_personalized_instruction := REPLACE(v_personalized_instruction, '{best_friend}', COALESCE(v_best_friend, 'ton ami'));
    v_personalized_instruction := REPLACE(v_personalized_instruction, '{favorite_activity}', COALESCE(v_favorite_activity, 'ton activité préférée'));
    v_personalized_instruction := REPLACE(v_personalized_instruction, '{favorite_game}', COALESCE(v_favorite_game, 'ton jeu préféré'));
    v_personalized_instruction := REPLACE(v_personalized_instruction, '{addiction_type}', COALESCE(v_addiction_type, 'les écrans'));
    v_personalized_instruction := REPLACE(v_personalized_instruction, '{addiction_detail}', COALESCE(v_addiction_detail, 'cette habitude'));
    v_personalized_instruction := REPLACE(v_personalized_instruction, '{main_strength}', COALESCE(v_main_strength, 'ta force principale'));
    v_personalized_instruction := REPLACE(v_personalized_instruction, '{main_challenge_1}', COALESCE(v_main_challenge_1, 'ce défi'));
    v_personalized_instruction := REPLACE(v_personalized_instruction, '{main_challenge_2}', COALESCE(v_main_challenge_2, 'cet autre défi'));
    v_personalized_instruction := REPLACE(v_personalized_instruction, '{parent_goal_1}', COALESCE(v_parent_goal_1, 'cet objectif'));
    v_personalized_instruction := REPLACE(v_personalized_instruction, '{parent_goal_2}', COALESCE(v_parent_goal_2, 'cet autre objectif'));
    v_personalized_instruction := REPLACE(v_personalized_instruction, '{sibling_name}', COALESCE(v_sibling_name, 'ton frère/ta sœur'));
    v_personalized_instruction := REPLACE(v_personalized_instruction, '{sibling_age}', COALESCE(v_sibling_age, '8'));
    v_personalized_instruction := REPLACE(v_personalized_instruction, '{parent_notes}', COALESCE(v_parent_notes, ''));
    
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
        v_challenge_date,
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
