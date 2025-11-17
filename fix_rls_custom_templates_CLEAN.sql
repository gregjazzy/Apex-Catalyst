DROP POLICY IF EXISTS "Mentors can create custom templates" ON daily_challenge_templates;
CREATE POLICY "Mentors can create custom templates" 
    ON daily_challenge_templates FOR INSERT 
    WITH CHECK (
        id LIKE 'custom_%' 
        AND auth.role() = 'authenticated'
    );

DROP POLICY IF EXISTS "Mentors can read templates" ON daily_challenge_templates;
CREATE POLICY "Mentors can read templates" 
    ON daily_challenge_templates FOR SELECT 
    USING (
        is_active = true 
        OR id LIKE 'custom_%'
    );

