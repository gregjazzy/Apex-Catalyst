ALTER TABLE explorers 
ADD COLUMN IF NOT EXISTS preferred_language TEXT DEFAULT 'fr';

CREATE INDEX IF NOT EXISTS idx_explorers_language 
ON explorers(preferred_language);

la 