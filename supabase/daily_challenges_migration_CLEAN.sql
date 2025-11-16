DROP TABLE IF EXISTS daily_challenges CASCADE;
DROP TABLE IF EXISTS daily_challenge_templates CASCADE;
DROP VIEW IF EXISTS daily_challenge_stats CASCADE;
DROP FUNCTION IF EXISTS generate_daily_challenge_for_explorer(TEXT) CASCADE;
DROP FUNCTION IF EXISTS update_daily_challenges_updated_at() CASCADE;

CREATE TABLE daily_challenge_templates (
    id TEXT PRIMARY KEY,
    titre TEXT NOT NULL,
    instruction TEXT NOT NULL,
    theme TEXT NOT NULL,
    target_challenges TEXT[],
    target_goals TEXT[],
    xp INTEGER DEFAULT 30,
    lecon_strategique TEXT NOT NULL,
    conseil_continuite TEXT NOT NULL,
    impact_long_terme TEXT[] NOT NULL,
    variables TEXT[],
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_daily_challenge_templates_theme ON daily_challenge_templates(theme);
CREATE INDEX idx_daily_challenge_templates_active ON daily_challenge_templates(is_active);

CREATE TABLE daily_challenges (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    explorer_id TEXT NOT NULL,
    template_id TEXT NOT NULL REFERENCES daily_challenge_templates(id),
    challenge_date DATE NOT NULL,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    goal TEXT,
    tips TEXT[],
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'skipped')),
    started_at TIMESTAMPTZ,
    completed_at TIMESTAMPTZ,
    report_what_did TEXT,
    report_how_went TEXT,
    report_what_learned TEXT,
    self_rating INTEGER CHECK (self_rating >= 1 AND self_rating <= 5),
    xp_earned INTEGER DEFAULT 0,
    mentor_validated BOOLEAN DEFAULT FALSE,
    mentor_comment TEXT,
    mentor_viewed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(explorer_id, challenge_date)
);

CREATE INDEX idx_daily_challenges_explorer ON daily_challenges(explorer_id);
CREATE INDEX idx_daily_challenges_date ON daily_challenges(challenge_date);
CREATE INDEX idx_daily_challenges_status ON daily_challenges(status);
CREATE INDEX idx_daily_challenges_explorer_date ON daily_challenges(explorer_id, challenge_date);
CREATE INDEX idx_daily_challenges_template ON daily_challenges(template_id);

CREATE FUNCTION update_daily_challenges_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_daily_challenges_updated_at
    BEFORE UPDATE ON daily_challenges
    FOR EACH ROW
    EXECUTE FUNCTION update_daily_challenges_updated_at();

ALTER TABLE daily_challenge_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE daily_challenges ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Templates readable by authenticated users" 
    ON daily_challenge_templates FOR SELECT USING (is_active = true);

CREATE POLICY "Explorers can view own daily challenges" 
    ON daily_challenges FOR SELECT 
    USING (explorer_id IN (SELECT explorer_uuid::TEXT FROM explorers WHERE is_active = true));

CREATE POLICY "Explorers can insert own daily challenges" 
    ON daily_challenges FOR INSERT 
    WITH CHECK (explorer_id IN (SELECT explorer_uuid::TEXT FROM explorers WHERE is_active = true));

CREATE POLICY "Explorers can update own daily challenges" 
    ON daily_challenges FOR UPDATE 
    USING (explorer_id IN (SELECT explorer_uuid::TEXT FROM explorers WHERE is_active = true));

CREATE POLICY "Mentors can view explorer daily challenges" 
    ON daily_challenges FOR SELECT 
    USING (explorer_id IN (SELECT explorer_uuid::TEXT FROM explorers WHERE mentor_id = auth.uid()));

CREATE POLICY "Mentors can update explorer daily challenges" 
    ON daily_challenges FOR UPDATE 
    USING (explorer_id IN (SELECT explorer_uuid::TEXT FROM explorers WHERE mentor_id = auth.uid()));

CREATE FUNCTION generate_daily_challenge_for_explorer(p_explorer_id TEXT)
RETURNS UUID AS $$
DECLARE
    v_challenge_id UUID;
    v_template RECORD;
    v_today DATE := CURRENT_DATE;
    v_recent_template_ids TEXT[];
BEGIN
    SELECT id INTO v_challenge_id
    FROM daily_challenges
    WHERE explorer_id = p_explorer_id AND challenge_date = v_today;
    
    IF v_challenge_id IS NOT NULL THEN
        RETURN v_challenge_id;
    END IF;
    
    SELECT ARRAY_AGG(template_id) INTO v_recent_template_ids
    FROM daily_challenges
    WHERE explorer_id = p_explorer_id
      AND challenge_date >= v_today - INTERVAL '30 days'
      AND status = 'completed';
    
    SELECT * INTO v_template
    FROM daily_challenge_templates
    WHERE is_active = true
      AND (v_recent_template_ids IS NULL OR id != ALL(v_recent_template_ids))
    ORDER BY RANDOM()
    LIMIT 1;
    
    IF v_template IS NULL THEN
        SELECT * INTO v_template
        FROM daily_challenge_templates
        WHERE is_active = true
        ORDER BY RANDOM()
        LIMIT 1;
    END IF;
    
    IF v_template IS NULL THEN
        RAISE EXCEPTION 'Aucun template de défi quotidien disponible';
    END IF;
    
    INSERT INTO daily_challenges (
        explorer_id, template_id, challenge_date, title, description, goal, tips, status
    ) VALUES (
        p_explorer_id, v_template.id, v_today, v_template.titre, v_template.instruction,
        'Gagner ' || v_template.xp || ' XP', ARRAY[v_template.conseil_continuite], 'pending'
    )
    RETURNING id INTO v_challenge_id;
    
    RETURN v_challenge_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE VIEW daily_challenge_stats AS
SELECT 
    explorer_id,
    COUNT(*) as total_challenges,
    COUNT(*) FILTER (WHERE status = 'completed') as completed_challenges,
    COUNT(*) FILTER (WHERE status = 'pending') as pending_challenges,
    COUNT(*) FILTER (WHERE status = 'skipped') as skipped_challenges,
    ROUND(COUNT(*) FILTER (WHERE status = 'completed')::NUMERIC / NULLIF(COUNT(*), 0) * 100, 2) as completion_rate,
    SUM(xp_earned) as total_xp_earned,
    AVG(self_rating) FILTER (WHERE self_rating IS NOT NULL) as avg_self_rating,
    MAX(challenge_date) as last_challenge_date
FROM daily_challenges
GROUP BY explorer_id;
