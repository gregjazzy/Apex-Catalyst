ALTER TABLE explorers 
ADD COLUMN IF NOT EXISTS ai_validation_enabled BOOLEAN DEFAULT true;

ALTER TABLE explorer_progress 
ADD COLUMN IF NOT EXISTS ai_feedback TEXT;

ALTER TABLE explorer_progress 
ADD COLUMN IF NOT EXISTS feedback_source TEXT DEFAULT 'manual';

CREATE INDEX IF NOT EXISTS idx_explorers_ai_validation 
ON explorers(ai_validation_enabled);




