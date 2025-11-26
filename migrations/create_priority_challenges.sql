-- Création de la table pour les défis prioritaires (Live Show)
CREATE TABLE IF NOT EXISTS priority_challenges (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    
    -- Contenu du défi
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    lecon_strategique TEXT,
    conseil_continuite TEXT,
    impact_long_terme TEXT[],
    
    -- Période d'activation
    start_date TIMESTAMP WITH TIME ZONE NOT NULL,
    end_date TIMESTAMP WITH TIME ZONE NOT NULL,
    
    -- Langues disponibles
    language TEXT NOT NULL CHECK (language IN ('fr', 'en')),
    
    -- Métadonnées
    xp_reward INTEGER DEFAULT 50, -- Plus de XP pour un défi spécial
    theme TEXT,
    show_episode TEXT, -- Ex: "Episode 12 - Special Noël"
    
    -- Animation
    should_blink BOOLEAN DEFAULT true,
    blink_duration_seconds INTEGER DEFAULT 4,
    
    -- Statut
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    created_by UUID REFERENCES mentors(id)
);

-- Index pour performance
CREATE INDEX idx_priority_challenges_dates ON priority_challenges(start_date, end_date) WHERE is_active = true;
CREATE INDEX idx_priority_challenges_language ON priority_challenges(language) WHERE is_active = true;

-- RLS (Row Level Security)
ALTER TABLE priority_challenges ENABLE ROW LEVEL SECURITY;

-- Les explorateurs peuvent voir les défis actifs dans leur langue
CREATE POLICY "Explorers can view active priority challenges"
    ON priority_challenges FOR SELECT
    TO authenticated
    USING (
        is_active = true 
        AND NOW() BETWEEN start_date AND end_date
    );

-- Seuls les mentors/admins peuvent créer/modifier
CREATE POLICY "Mentors can manage priority challenges"
    ON priority_challenges FOR ALL
    TO authenticated
    USING (
        auth.uid() IN (SELECT id FROM mentors WHERE role IN ('mentor', 'admin'))
    );

COMMENT ON TABLE priority_challenges IS 'Défis prioritaires hebdomadaires du Live Show qui remplacent temporairement le défi quotidien normal';

