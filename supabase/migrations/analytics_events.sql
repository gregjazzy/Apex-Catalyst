CREATE TABLE IF NOT EXISTS public.analytics_events (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    event_type TEXT NOT NULL,
    user_id TEXT,
    user_type TEXT CHECK (user_type IN ('mentor', 'explorer')),
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_analytics_events_type ON public.analytics_events(event_type);
CREATE INDEX IF NOT EXISTS idx_analytics_events_created_at ON public.analytics_events(created_at);
CREATE INDEX IF NOT EXISTS idx_analytics_events_user_id ON public.analytics_events(user_id);

ALTER TABLE public.analytics_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert analytics" ON public.analytics_events
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Authenticated users can read analytics" ON public.analytics_events
    FOR SELECT USING (auth.role() = 'authenticated');

CREATE OR REPLACE VIEW public.analytics_dashboard AS
SELECT
    (SELECT COUNT(*) FROM auth.users) as total_mentors,
    (SELECT COUNT(*) FROM public.explorers) as total_explorers,
    (SELECT COUNT(*) FROM auth.users WHERE created_at >= CURRENT_DATE - INTERVAL '7 days') as new_mentors_week,
    (SELECT COUNT(*) FROM public.explorers WHERE created_at >= CURRENT_DATE - INTERVAL '7 days') as new_explorers_week,
    (SELECT COUNT(*) FROM auth.users WHERE created_at >= CURRENT_DATE - INTERVAL '30 days') as new_mentors_month,
    (SELECT COUNT(*) FROM public.explorers WHERE created_at >= CURRENT_DATE - INTERVAL '30 days') as new_explorers_month,
    (SELECT COUNT(*) FROM public.explorers WHERE subscription_status = 'premium') as premium_count,
    (SELECT COUNT(*) FROM public.explorers WHERE subscription_status = 'trial') as trial_count,
    (SELECT COUNT(*) FROM public.explorers WHERE subscription_status = 'free' OR subscription_status IS NULL) as free_count,
    (SELECT COUNT(*) FROM public.explorer_progress WHERE completed_at >= CURRENT_DATE - INTERVAL '7 days') as challenges_completed_week,
    (SELECT COUNT(*) FROM public.daily_challenges WHERE created_at >= CURRENT_DATE - INTERVAL '7 days') as daily_challenges_week;

GRANT SELECT ON public.analytics_dashboard TO authenticated;

CREATE OR REPLACE FUNCTION public.get_mentor_count()
RETURNS INTEGER AS $$
BEGIN
    RETURN (SELECT COUNT(DISTINCT mentor_id) FROM public.explorers WHERE mentor_id IS NOT NULL);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE FUNCTION public.get_analytics_stats()
RETURNS JSON AS $$
DECLARE
    result JSON;
BEGIN
    SELECT json_build_object(
        'total_explorers', (SELECT COUNT(*) FROM public.explorers),
        'total_mentors', (SELECT COUNT(DISTINCT mentor_id) FROM public.explorers WHERE mentor_id IS NOT NULL),
        'new_explorers_week', (SELECT COUNT(*) FROM public.explorers WHERE created_at >= CURRENT_DATE - INTERVAL '7 days'),
        'new_explorers_month', (SELECT COUNT(*) FROM public.explorers WHERE created_at >= CURRENT_DATE - INTERVAL '30 days'),
        'premium_count', (SELECT COUNT(*) FROM public.explorers WHERE subscription_status = 'premium'),
        'trial_count', (SELECT COUNT(*) FROM public.explorers WHERE subscription_status = 'trial'),
        'challenges_week', (SELECT COUNT(*) FROM public.explorer_progress WHERE completed_at >= CURRENT_DATE - INTERVAL '7 days')
    ) INTO result;
    
    RETURN result;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

GRANT EXECUTE ON FUNCTION public.get_mentor_count() TO authenticated;
GRANT EXECUTE ON FUNCTION public.get_analytics_stats() TO authenticated;
