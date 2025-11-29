ALTER TABLE daily_challenge_templates 
ADD COLUMN IF NOT EXISTS age_level TEXT DEFAULT 'all' 
CHECK (age_level IN ('explorer', 'challenger', 'leader', 'all'));

CREATE INDEX IF NOT EXISTS idx_daily_challenge_templates_age_level 
ON daily_challenge_templates(age_level);

ALTER TABLE explorers 
ADD COLUMN IF NOT EXISTS birth_date DATE;

ALTER TABLE explorers 
ADD COLUMN IF NOT EXISTS age_level TEXT DEFAULT 'explorer'
CHECK (age_level IN ('explorer', 'challenger', 'leader'));

CREATE OR REPLACE FUNCTION calculate_age_level(birth_date DATE)
RETURNS TEXT AS $$
DECLARE
    age_years INTEGER;
BEGIN
    IF birth_date IS NULL THEN
        RETURN 'explorer';
    END IF;
    
    age_years := EXTRACT(YEAR FROM AGE(CURRENT_DATE, birth_date));
    
    IF age_years >= 16 THEN
        RETURN 'leader';
    ELSIF age_years >= 13 THEN
        RETURN 'challenger';
    ELSE
        RETURN 'explorer';
    END IF;
END;
$$ LANGUAGE plpgsql IMMUTABLE;

CREATE OR REPLACE FUNCTION update_explorer_age_level()
RETURNS TRIGGER AS $$
BEGIN
    NEW.age_level := calculate_age_level(NEW.birth_date);
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trigger_update_age_level ON explorers;

CREATE TRIGGER trigger_update_age_level
    BEFORE INSERT OR UPDATE OF birth_date ON explorers
    FOR EACH ROW
    EXECUTE FUNCTION update_explorer_age_level();

UPDATE daily_challenge_templates 
SET age_level = 'all' 
WHERE age_level IS NULL;

