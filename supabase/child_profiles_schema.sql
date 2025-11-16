CREATE TABLE IF NOT EXISTS child_profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    explorer_id TEXT NOT NULL UNIQUE,
    best_friend TEXT,
    favorite_activity TEXT,
    favorite_game TEXT,
    addiction_type TEXT,
    addiction_detail TEXT,
    main_strength TEXT,
    main_challenge_1 TEXT,
    main_challenge_2 TEXT,
    parent_goal_1 TEXT,
    parent_goal_2 TEXT,
    sibling_name TEXT,
    sibling_age INTEGER,
    parent_notes TEXT,
    questionnaire_completed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    FOREIGN KEY (explorer_id) REFERENCES explorers(explorer_uuid) ON DELETE CASCADE
);

CREATE INDEX idx_child_profiles_explorer ON child_profiles(explorer_id);

CREATE OR REPLACE FUNCTION update_child_profiles_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_child_profiles_updated_at
    BEFORE UPDATE ON child_profiles
    FOR EACH ROW
    EXECUTE FUNCTION update_child_profiles_updated_at();

ALTER TABLE child_profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Mentors can view their explorers profiles" ON child_profiles;
CREATE POLICY "Mentors can view their explorers profiles" 
    ON child_profiles FOR SELECT 
    USING (explorer_id IN (SELECT explorer_uuid::TEXT FROM explorers WHERE mentor_id = auth.uid()));

DROP POLICY IF EXISTS "Mentors can insert their explorers profiles" ON child_profiles;
CREATE POLICY "Mentors can insert their explorers profiles" 
    ON child_profiles FOR INSERT 
    WITH CHECK (explorer_id IN (SELECT explorer_uuid::TEXT FROM explorers WHERE mentor_id = auth.uid()));

DROP POLICY IF EXISTS "Mentors can update their explorers profiles" ON child_profiles;
CREATE POLICY "Mentors can update their explorers profiles" 
    ON child_profiles FOR UPDATE 
    USING (explorer_id IN (SELECT explorer_uuid::TEXT FROM explorers WHERE mentor_id = auth.uid()));

