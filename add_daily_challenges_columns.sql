ALTER TABLE daily_challenges 
ADD COLUMN IF NOT EXISTS lecon_strategique TEXT;

ALTER TABLE daily_challenges 
ADD COLUMN IF NOT EXISTS conseil_continuite TEXT;

ALTER TABLE daily_challenges 
ADD COLUMN IF NOT EXISTS impact_long_terme TEXT[];

