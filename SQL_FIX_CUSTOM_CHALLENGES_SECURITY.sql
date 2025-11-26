-- ============================================
-- FIX: Empêcher les défis custom d'être assignés à d'autres explorateurs
-- ============================================
-- 
-- PROBLÈME IDENTIFIÉ:
-- Les défis custom créés pour un explorateur spécifique peuvent être
-- assignés aléatoirement à d'autres explorateurs.
--
-- SOLUTION:
-- Filtrer les templates custom qui ne correspondent pas à l'explorer_id
-- Format des IDs custom: custom_{explorer_id}_{timestamp}
-- ============================================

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
    -- Vérifier si un défi existe déjà aujourd'hui
    SELECT id INTO v_challenge_id
    FROM daily_challenges
    WHERE explorer_id = p_explorer_id AND challenge_date = v_today;
    
    IF v_challenge_id IS NOT NULL THEN
        RETURN v_challenge_id;
    END IF;
    
    -- Récupérer le profil de l'explorateur
    SELECT * INTO v_profile FROM child_profiles WHERE explorer_id = p_explorer_id;
    
    -- Récupérer les templates récents
    SELECT ARRAY_AGG(template_id) INTO v_recent_template_ids
    FROM daily_challenges
    WHERE explorer_id = p_explorer_id
      AND challenge_date >= v_today - INTERVAL '30 days'
      AND status = 'completed';
    
    -- PREMIÈRE TENTATIVE: Sélectionner un template personnalisé
    -- ⚠️ SÉCURITÉ: Filtrer les défis custom qui n'appartiennent pas à cet explorateur
    SELECT * INTO v_template
    FROM daily_challenge_templates
    WHERE is_active = true
      AND language = p_language
      AND (v_recent_template_ids IS NULL OR id != ALL(v_recent_template_ids))
      -- ✅ NOUVEAU: Exclure les défis custom des autres explorateurs
      AND (
          -- Soit c'est un défi standard (ne commence pas par 'custom_')
          id NOT LIKE 'custom_%'
          -- Soit c'est un défi custom pour CET explorateur spécifiquement
          OR id LIKE 'custom_' || p_explorer_id || '_%'
      )
      AND (
          v_profile.main_challenge_1 = ANY(target_challenges)
          OR v_profile.main_challenge_2 = ANY(target_challenges)
          OR v_profile.parent_goal_1 = ANY(target_goals)
          OR v_profile.parent_goal_2 = ANY(target_goals)
      )
    ORDER BY RANDOM()
    LIMIT 1;
    
    -- DEUXIÈME TENTATIVE: Si aucun template trouvé, chercher sans ciblage
    IF v_template IS NULL THEN
        SELECT * INTO v_template
        FROM daily_challenge_templates
        WHERE is_active = true
          AND language = p_language
          AND (v_recent_template_ids IS NULL OR id != ALL(v_recent_template_ids))
          -- ✅ NOUVEAU: Exclure les défis custom des autres explorateurs
          AND (
              -- Soit c'est un défi standard (ne commence pas par 'custom_')
              id NOT LIKE 'custom_%'
              -- Soit c'est un défi custom pour CET explorateur spécifiquement
              OR id LIKE 'custom_' || p_explorer_id || '_%'
          )
        ORDER BY RANDOM()
        LIMIT 1;
    END IF;
    
    -- Si toujours rien, erreur
    IF v_template IS NULL THEN
        RAISE EXCEPTION 'Aucun template disponible pour l''explorateur %', p_explorer_id;
    END IF;
    
    -- Personnalisation du titre et des instructions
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
    END IF;
    
    -- Créer le défi quotidien
    INSERT INTO daily_challenges (
        explorer_id, template_id, challenge_date, title, description, goal, tips, status
    ) VALUES (
        p_explorer_id, v_template.id, v_today, v_personalized_title, v_personalized_instruction,
        'Gagner ' || v_template.xp || ' XP', ARRAY[v_template.conseil_continuite], 'pending'
    )
    RETURNING id INTO v_challenge_id;
    
    RETURN v_challenge_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ============================================
-- VÉRIFICATION: Compter les défis custom par explorateur
-- ============================================

-- Cette requête montre combien de défis custom existent pour chaque explorateur
SELECT 
    SUBSTRING(id FROM 8 FOR 36) AS explorer_id_from_template,
    COUNT(*) AS nombre_defis_custom,
    ARRAY_AGG(id) AS template_ids
FROM daily_challenge_templates
WHERE id LIKE 'custom_%'
GROUP BY SUBSTRING(id FROM 8 FOR 36)
ORDER BY nombre_defis_custom DESC;

-- ============================================
-- COMMENTAIRES ET DOCUMENTATION
-- ============================================

COMMENT ON FUNCTION generate_daily_challenge_for_explorer IS 
'Génère un défi quotidien pour un explorateur.
SÉCURITÉ: Les défis custom (ID commençant par "custom_") ne sont assignés 
qu''à l''explorateur pour lequel ils ont été créés.
Format ID custom: custom_{explorer_id}_{timestamp}';

