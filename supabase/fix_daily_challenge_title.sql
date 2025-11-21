-- Correction du titre du template "Mon Problème du Jour" → "Mon Défi du Jour"

UPDATE daily_challenge_templates
SET title = 'Mon Défi du Jour'
WHERE title = 'Mon Problème du Jour';





