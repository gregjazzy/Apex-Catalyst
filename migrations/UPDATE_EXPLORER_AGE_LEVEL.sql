UPDATE daily_challenge_templates 
SET age_level = 'explorer' 
WHERE age_level IS NULL 
   OR age_level NOT IN ('challenger', 'leader');

