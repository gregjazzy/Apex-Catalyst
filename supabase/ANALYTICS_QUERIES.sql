-- =====================================================
-- 📊 REQUÊTES ANALYTICS - À copier dans Supabase SQL Editor
-- =====================================================

-- ═══════════════════════════════════════════════════
-- 👥 UTILISATEURS
-- ═══════════════════════════════════════════════════

-- Total mentors
SELECT COUNT(*) as total_mentors FROM auth.users;

-- Total explorateurs
SELECT COUNT(*) as total_explorateurs FROM public.explorers;

-- Nouveaux mentors aujourd'hui
SELECT COUNT(*) as nouveaux_mentors_aujourdhui 
FROM auth.users 
WHERE created_at >= CURRENT_DATE;

-- Nouveaux mentors cette semaine
SELECT COUNT(*) as nouveaux_mentors_semaine 
FROM auth.users 
WHERE created_at >= CURRENT_DATE - INTERVAL '7 days';

-- Nouveaux mentors ce mois
SELECT COUNT(*) as nouveaux_mentors_mois 
FROM auth.users 
WHERE created_at >= CURRENT_DATE - INTERVAL '30 days';

-- Nouveaux explorateurs cette semaine
SELECT COUNT(*) as nouveaux_explorateurs_semaine 
FROM public.explorers 
WHERE created_at >= CURRENT_DATE - INTERVAL '7 days';

-- Liste des nouveaux utilisateurs (7 derniers jours)
SELECT 
    raw_user_meta_data->>'name' as nom,
    email,
    created_at as date_inscription
FROM auth.users 
WHERE created_at >= CURRENT_DATE - INTERVAL '7 days'
ORDER BY created_at DESC;

-- ═══════════════════════════════════════════════════
-- 💎 ABONNEMENTS
-- ═══════════════════════════════════════════════════

-- Répartition des abonnements
SELECT 
    COALESCE(subscription_status, 'free') as statut,
    COUNT(*) as nombre
FROM public.explorers 
GROUP BY subscription_status
ORDER BY nombre DESC;

-- Utilisateurs Premium
SELECT 
    e.name as explorateur,
    u.email as email_mentor,
    e.subscription_status,
    e.created_at as date_creation
FROM public.explorers e
LEFT JOIN auth.users u ON e.mentor_id = u.id
WHERE e.subscription_status = 'premium'
ORDER BY e.created_at DESC;

-- Utilisateurs en Trial
SELECT 
    e.name as explorateur,
    e.subscription_status,
    e.subscription_expires_at as expiration_trial,
    e.created_at as date_creation
FROM public.explorers e
WHERE e.subscription_status = 'trial'
ORDER BY e.subscription_expires_at;

-- Taux de conversion (free → premium)
SELECT 
    ROUND(
        (SELECT COUNT(*)::numeric FROM public.explorers WHERE subscription_status = 'premium') /
        NULLIF((SELECT COUNT(*)::numeric FROM public.explorers), 0) * 100,
        1
    ) as taux_conversion_percent;

-- ═══════════════════════════════════════════════════
-- 🎯 ACTIVITÉ
-- ═══════════════════════════════════════════════════

-- Défis complétés cette semaine
SELECT COUNT(*) as defis_completes_semaine
FROM public.explorer_progress 
WHERE completed_at >= CURRENT_DATE - INTERVAL '7 days';

-- Défis complétés par jour (7 derniers jours)
SELECT 
    DATE(completed_at) as jour,
    COUNT(*) as defis_completes
FROM public.explorer_progress 
WHERE completed_at >= CURRENT_DATE - INTERVAL '7 days'
GROUP BY DATE(completed_at)
ORDER BY jour DESC;

-- Connexions récentes (basé sur last_sign_in_at)
SELECT COUNT(*) as connexions_24h
FROM auth.users 
WHERE last_sign_in_at >= NOW() - INTERVAL '24 hours';

-- Utilisateurs actifs cette semaine
SELECT COUNT(DISTINCT explorer_uuid) as utilisateurs_actifs_semaine
FROM public.explorer_progress 
WHERE completed_at >= CURRENT_DATE - INTERVAL '7 days';

-- ═══════════════════════════════════════════════════
-- 📈 DASHBOARD COMPLET (tout en une requête)
-- ═══════════════════════════════════════════════════

SELECT 
    -- Utilisateurs
    (SELECT COUNT(*) FROM auth.users) as total_mentors,
    (SELECT COUNT(*) FROM public.explorers) as total_explorateurs,
    (SELECT COUNT(*) FROM auth.users WHERE created_at >= CURRENT_DATE - INTERVAL '7 days') as nouveaux_mentors_7j,
    (SELECT COUNT(*) FROM public.explorers WHERE created_at >= CURRENT_DATE - INTERVAL '7 days') as nouveaux_explorateurs_7j,
    
    -- Abonnements
    (SELECT COUNT(*) FROM public.explorers WHERE subscription_status = 'premium') as premium,
    (SELECT COUNT(*) FROM public.explorers WHERE subscription_status = 'trial') as trial,
    
    -- Activité
    (SELECT COUNT(*) FROM public.explorer_progress WHERE completed_at >= CURRENT_DATE - INTERVAL '7 days') as defis_7j,
    (SELECT COUNT(*) FROM auth.users WHERE last_sign_in_at >= NOW() - INTERVAL '24 hours') as connexions_24h;

-- ═══════════════════════════════════════════════════
-- 📊 APRÈS AVOIR CRÉÉ LA TABLE analytics_events
-- ═══════════════════════════════════════════════════

-- Voir tous les événements récents
-- SELECT * FROM public.analytics_events ORDER BY created_at DESC LIMIT 50;

-- Nouveaux premium cette semaine (après tracking)
-- SELECT COUNT(*) FROM public.analytics_events 
-- WHERE event_type = 'premium_activated' 
-- AND created_at >= CURRENT_DATE - INTERVAL '7 days';


