SELECT 
    dc.id,
    dc.explorer_id AS explorer_qui_a_recu,
    dc.template_id,
    SUBSTRING(dc.template_id FROM 8 FOR 36) AS explorer_cible,
    dc.challenge_date,
    dc.title,
    dc.status
FROM daily_challenges dc
WHERE dc.template_id LIKE 'custom_%'
  AND dc.explorer_id != SUBSTRING(dc.template_id FROM 8 FOR 36)
ORDER BY dc.challenge_date DESC;

