-- Table pour les templates de défis quotidiens
CREATE TABLE IF NOT EXISTS daily_challenge_templates (
    id TEXT PRIMARY KEY,
    titre TEXT NOT NULL,
    instruction TEXT NOT NULL,
    theme TEXT NOT NULL,
    target_challenges TEXT[], -- Défis comportementaux ciblés
    target_goals TEXT[], -- Objectifs parentaux ciblés
    xp INTEGER DEFAULT 30,
    lecon_strategique TEXT NOT NULL, -- Leçon affichée après complétion
    conseil_continuite TEXT NOT NULL, -- Encouragement à continuer 7 jours
    impact_long_terme TEXT[] NOT NULL, -- Impacts si l'enfant continue
    variables TEXT[], -- Variables de personnalisation optionnelles
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Table pour les défis quotidiens assignés aux explorateurs
CREATE TABLE IF NOT EXISTS daily_challenges (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    explorer_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    template_id TEXT NOT NULL REFERENCES daily_challenge_templates(id),
    challenge_date DATE NOT NULL,
    title TEXT NOT NULL, -- Titre personnalisé si applicable
    description TEXT NOT NULL, -- Instruction personnalisée
    goal TEXT, -- Objectif du défi
    tips TEXT[], -- Conseils
    
    -- Réponses de l'explorateur
    report_what_did TEXT, -- Ce que l'enfant a fait
    report_how_went TEXT, -- Comment ça s'est passé
    report_what_learned TEXT, -- Ce qu'il a appris
    self_rating INTEGER CHECK (self_rating >= 1 AND self_rating <= 5), -- Auto-évaluation 1-5
    
    -- Statuts
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'skipped')),
    completed_at TIMESTAMPTZ,
    xp_earned INTEGER DEFAULT 0,
    mentor_validated BOOLEAN DEFAULT FALSE,
    
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    
    UNIQUE(explorer_id, challenge_date)
);

-- Index pour performances
CREATE INDEX IF NOT EXISTS idx_daily_challenges_explorer ON daily_challenges(explorer_id);
CREATE INDEX IF NOT EXISTS idx_daily_challenges_status ON daily_challenges(status);
CREATE INDEX IF NOT EXISTS idx_daily_challenges_date ON daily_challenges(challenge_date);
CREATE INDEX IF NOT EXISTS idx_daily_challenge_templates_theme ON daily_challenge_templates(theme);

-- RLS Policies
ALTER TABLE daily_challenge_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE daily_challenges ENABLE ROW LEVEL SECURITY;

-- Templates lisibles par tous les utilisateurs authentifiés
CREATE POLICY "Templates readable by authenticated users" ON daily_challenge_templates
    FOR SELECT TO authenticated USING (true);

-- Défis quotidiens : lecture/écriture seulement pour l'explorateur concerné
CREATE POLICY "Users can view own daily challenges" ON daily_challenges
    FOR SELECT TO authenticated USING (auth.uid() = explorer_id);

CREATE POLICY "Users can insert own daily challenges" ON daily_challenges
    FOR INSERT TO authenticated WITH CHECK (auth.uid() = explorer_id);

CREATE POLICY "Users can update own daily challenges" ON daily_challenges
    FOR UPDATE TO authenticated USING (auth.uid() = explorer_id);

-- Trigger pour updated_at
CREATE OR REPLACE FUNCTION update_daily_challenges_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER daily_challenges_updated_at
    BEFORE UPDATE ON daily_challenges
    FOR EACH ROW
    EXECUTE FUNCTION update_daily_challenges_updated_at();

