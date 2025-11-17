-- Policy RLS pour permettre aux mentors de créer des templates personnalisés

-- 1. Permettre aux mentors d'insérer leurs propres templates
DROP POLICY IF EXISTS "Mentors can create custom templates" ON daily_challenge_templates;
CREATE POLICY "Mentors can create custom templates" 
    ON daily_challenge_templates FOR INSERT 
    WITH CHECK (
        id LIKE 'custom_%' 
        AND auth.role() = 'authenticated'
    );

-- 2. Permettre aux mentors de lire les templates (incluant leurs custom)
DROP POLICY IF EXISTS "Mentors can read templates" ON daily_challenge_templates;
CREATE POLICY "Mentors can read templates" 
    ON daily_challenge_templates FOR SELECT 
    USING (
        is_active = true 
        OR id LIKE 'custom_%'
    );

-- 3. Vérifier les policies existantes
SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual 
FROM pg_policies 
WHERE tablename = 'daily_challenge_templates';

