ALTER TABLE explorers
ADD COLUMN IF NOT EXISTS correction_mode TEXT DEFAULT 'manual';

ALTER TABLE explorers
DROP CONSTRAINT IF EXISTS correction_mode_check;

ALTER TABLE explorers
ADD CONSTRAINT correction_mode_check 
CHECK (correction_mode IN ('manual', 'ai_auto'));

CREATE INDEX IF NOT EXISTS idx_explorers_correction_mode
ON explorers(correction_mode);

UPDATE explorers
SET correction_mode = 'manual'
WHERE correction_mode IS NULL;



