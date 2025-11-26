SELECT 
    id,
    titre,
    theme,
    language,
    is_active,
    created_at
FROM daily_challenge_templates
WHERE id LIKE 'custom_%'
ORDER BY created_at DESC;

