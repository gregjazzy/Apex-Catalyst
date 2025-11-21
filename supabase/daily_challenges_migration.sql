-- ============================================
-- APEX JUNIOR EXPLORER - DAILY CHALLENGES
-- Table pour le système de défis quotidiens
-- ============================================

-- 1. Table principale des défis quotidiens
CREATE TABLE IF NOT EXISTS daily_challenges (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  explorer_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  challenge_date DATE NOT NULL,
  
  -- Défi assigné
  module_id TEXT NOT NULL, -- 'm1', 'm2', etc.
  challenge_id TEXT NOT NULL, -- 'm1_c1', 'm1_c2', etc.
  challenge_title TEXT NOT NULL,
  challenge_description TEXT NOT NULL,
  challenge_goal TEXT,
  challenge_tips TEXT[], -- Conseils pour réussir
  
  -- Statut
  status TEXT DEFAULT 'assigned' CHECK (status IN ('assigned', 'in_progress', 'completed', 'validated')),
  started_at TIMESTAMPTZ,
  
  -- Rapport de l'enfant
  report_submitted_at TIMESTAMPTZ,
  what_i_did TEXT, -- "Qu'as-tu fait ?"
  how_it_went TEXT, -- "Comment ça s'est passé ?"
  what_i_learned TEXT, -- "Qu'as-tu appris ?"
  self_rating INTEGER CHECK (self_rating >= 1 AND self_rating <= 5),
  
  -- Validation mentor (optionnelle mais donne bonus XP)
  mentor_validated_at TIMESTAMPTZ,
  mentor_feedback TEXT,
  mentor_rating INTEGER CHECK (mentor_rating >= 1 AND mentor_rating <= 5),
  
  -- Récompenses
  xp_earned INTEGER DEFAULT 0,
  bonus_xp INTEGER DEFAULT 0, -- Bonus auto-évaluation + mentor
  special_badge_earned TEXT, -- ID du badge spécial si gagné
  
  -- Timestamps
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  
  -- Contrainte : 1 seul défi par jour par explorateur
  UNIQUE(explorer_id, challenge_date)
);

-- 2. Index pour performance
CREATE INDEX IF NOT EXISTS idx_daily_challenges_explorer ON daily_challenges(explorer_id);
CREATE INDEX IF NOT EXISTS idx_daily_challenges_date ON daily_challenges(challenge_date);
CREATE INDEX IF NOT EXISTS idx_daily_challenges_status ON daily_challenges(status);
CREATE INDEX IF NOT EXISTS idx_daily_challenges_explorer_date ON daily_challenges(explorer_id, challenge_date);

-- 3. Trigger pour updated_at
CREATE OR REPLACE FUNCTION update_daily_challenges_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_daily_challenges_updated_at
  BEFORE UPDATE ON daily_challenges
  FOR EACH ROW
  EXECUTE FUNCTION update_daily_challenges_updated_at();

-- 4. Row Level Security (RLS)
ALTER TABLE daily_challenges ENABLE ROW LEVEL SECURITY;

-- Policy : Explorateurs peuvent voir leurs propres défis
CREATE POLICY "Explorers can view their own daily challenges"
  ON daily_challenges
  FOR SELECT
  USING (
    auth.uid() = explorer_id
  );

-- Policy : Explorateurs peuvent insérer leurs propres défis (via fonction)
CREATE POLICY "Explorers can insert their own daily challenges"
  ON daily_challenges
  FOR INSERT
  WITH CHECK (
    auth.uid() = explorer_id
  );

-- Policy : Explorateurs peuvent mettre à jour leurs propres défis (rapport)
CREATE POLICY "Explorers can update their own daily challenges"
  ON daily_challenges
  FOR UPDATE
  USING (
    auth.uid() = explorer_id
  );

-- Policy : Mentors peuvent voir les défis de leurs explorateurs
CREATE POLICY "Mentors can view their explorers daily challenges"
  ON daily_challenges
  FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = explorer_id
      AND users.mentor_id = auth.uid()
    )
  );

-- Policy : Mentors peuvent mettre à jour (valider) les défis de leurs explorateurs
CREATE POLICY "Mentors can update their explorers daily challenges"
  ON daily_challenges
  FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = explorer_id
      AND users.mentor_id = auth.uid()
    )
  );

-- 5. Table pour les templates de défis (pool de défis disponibles)
CREATE TABLE IF NOT EXISTS daily_challenge_templates (
  id TEXT PRIMARY KEY, -- 'm1_c1', 'm1_c2', etc.
  module_id TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  goal TEXT,
  tips TEXT[],
  xp_base INTEGER DEFAULT 50,
  difficulty INTEGER DEFAULT 1 CHECK (difficulty >= 1 AND difficulty <= 3), -- 1=facile, 2=moyen, 3=difficile
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. RLS pour templates (lecture seule pour tous)
ALTER TABLE daily_challenge_templates ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read challenge templates"
  ON daily_challenge_templates
  FOR SELECT
  USING (true);

-- 7. Fonction pour générer un défi quotidien automatiquement
CREATE OR REPLACE FUNCTION generate_daily_challenge_for_explorer(p_explorer_id UUID)
RETURNS UUID AS $$
DECLARE
  v_challenge_id UUID;
  v_current_module TEXT;
  v_template RECORD;
  v_today DATE := CURRENT_DATE;
BEGIN
  -- Vérifier si un défi existe déjà aujourd'hui
  SELECT id INTO v_challenge_id
  FROM daily_challenges
  WHERE explorer_id = p_explorer_id
    AND challenge_date = v_today;
  
  IF v_challenge_id IS NOT NULL THEN
    RETURN v_challenge_id; -- Défi déjà créé aujourd'hui
  END IF;
  
  -- Récupérer le module en cours de l'explorateur
  -- (On prend le dernier module où il a de la progression, sinon m1)
  SELECT COALESCE(
    (
      SELECT module_id 
      FROM explorer_progress 
      WHERE explorer_id = p_explorer_id 
      ORDER BY updated_at DESC 
      LIMIT 1
    ),
    'm1'
  ) INTO v_current_module;
  
  -- Sélectionner un template de défi pour ce module
  -- qui n'a pas été fait dans les 7 derniers jours
  SELECT * INTO v_template
  FROM daily_challenge_templates
  WHERE module_id = v_current_module
    AND is_active = true
    AND id NOT IN (
      SELECT challenge_id
      FROM daily_challenges
      WHERE explorer_id = p_explorer_id
        AND challenge_date >= v_today - INTERVAL '7 days'
    )
  ORDER BY RANDOM()
  LIMIT 1;
  
  -- Si aucun template trouvé, prendre n'importe lequel du module
  IF v_template IS NULL THEN
    SELECT * INTO v_template
    FROM daily_challenge_templates
    WHERE module_id = v_current_module
      AND is_active = true
    ORDER BY RANDOM()
    LIMIT 1;
  END IF;
  
  -- Créer le défi
  INSERT INTO daily_challenges (
    explorer_id,
    challenge_date,
    module_id,
    challenge_id,
    challenge_title,
    challenge_description,
    challenge_goal,
    challenge_tips,
    status
  ) VALUES (
    p_explorer_id,
    v_today,
    v_template.module_id,
    v_template.id,
    v_template.title,
    v_template.description,
    v_template.goal,
    v_template.tips,
    'assigned'
  )
  RETURNING id INTO v_challenge_id;
  
  RETURN v_challenge_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 8. Fonction pour calculer les récompenses d'un défi
CREATE OR REPLACE FUNCTION calculate_daily_challenge_rewards(p_challenge_id UUID)
RETURNS TABLE(total_xp INTEGER, breakdown JSONB) AS $$
DECLARE
  v_challenge RECORD;
  v_base_xp INTEGER := 50;
  v_self_bonus INTEGER := 0;
  v_mentor_bonus INTEGER := 0;
  v_total INTEGER;
  v_breakdown JSONB;
BEGIN
  SELECT * INTO v_challenge
  FROM daily_challenges
  WHERE id = p_challenge_id;
  
  IF v_challenge IS NULL THEN
    RAISE EXCEPTION 'Challenge not found';
  END IF;
  
  -- Bonus auto-évaluation
  IF v_challenge.self_rating IS NOT NULL THEN
    v_self_bonus := CASE v_challenge.self_rating
      WHEN 1 THEN 0
      WHEN 2 THEN 10
      WHEN 3 THEN 20
      WHEN 4 THEN 30
      WHEN 5 THEN 50
    END;
  END IF;
  
  -- Bonus mentor (si validé)
  IF v_challenge.mentor_rating IS NOT NULL THEN
    v_mentor_bonus := 25; -- Feedback mentor
    IF v_challenge.mentor_rating = 5 THEN
      v_mentor_bonus := v_mentor_bonus + 50; -- 5 étoiles du mentor
    END IF;
  END IF;
  
  v_total := v_base_xp + v_self_bonus + v_mentor_bonus;
  
  v_breakdown := jsonb_build_object(
    'base_xp', v_base_xp,
    'self_rating_bonus', v_self_bonus,
    'mentor_bonus', v_mentor_bonus,
    'total', v_total
  );
  
  RETURN QUERY SELECT v_total, v_breakdown;
END;
$$ LANGUAGE plpgsql;

-- 9. Vue pour les stats des explorateurs
CREATE OR REPLACE VIEW daily_challenge_stats AS
SELECT 
  explorer_id,
  COUNT(*) as total_challenges,
  COUNT(*) FILTER (WHERE status = 'completed' OR status = 'validated') as completed_challenges,
  ROUND(
    COUNT(*) FILTER (WHERE status = 'completed' OR status = 'validated')::NUMERIC / 
    NULLIF(COUNT(*), 0) * 100, 
    2
  ) as completion_rate,
  SUM(xp_earned + bonus_xp) as total_xp_earned,
  AVG(self_rating) FILTER (WHERE self_rating IS NOT NULL) as avg_self_rating,
  AVG(mentor_rating) FILTER (WHERE mentor_rating IS NOT NULL) as avg_mentor_rating,
  MAX(challenge_date) as last_challenge_date,
  -- Calcul du streak actuel
  (
    SELECT COUNT(*)
    FROM (
      SELECT challenge_date
      FROM daily_challenges dc2
      WHERE dc2.explorer_id = dc.explorer_id
        AND dc2.status IN ('completed', 'validated')
        AND dc2.challenge_date <= CURRENT_DATE
      ORDER BY challenge_date DESC
    ) AS recent
    WHERE challenge_date = CURRENT_DATE - (ROW_NUMBER() OVER () - 1) * INTERVAL '1 day'
  ) as current_streak
FROM daily_challenges dc
GROUP BY explorer_id;

-- 10. Insérer des templates de défis initiaux
INSERT INTO daily_challenge_templates (id, module_id, title, description, goal, tips, xp_base, difficulty) VALUES
-- Module 1 - Communication
('m1_c1', 'm1', '3 Questions Pourquoi', 'Aujourd''hui, pose 3 questions "Pourquoi" à des adultes sur des sujets différents.', 'Apprendre à creuser les idées et comprendre en profondeur', ARRAY['Choisis des sujets qui t''intéressent vraiment', 'Écoute bien les réponses avant de poser le "Pourquoi" suivant', 'Note ce que tu apprends dans ton rapport'], 50, 1),
('m1_c2', 'm1', 'Écoute Active', 'Écoute quelqu''un pendant 10 minutes sans l''interrompre une seule fois.', 'Développer ton attention et ta capacité d''écoute', ARRAY['Montre que tu écoutes avec ton corps (hochements de tête)', 'Ne pense pas à ta réponse pendant qu''il parle', 'Pose des questions après pour montrer que tu as écouté'], 50, 2),
('m1_c3', 'm1', 'Explique-moi', 'Explique un concept que tu as appris à quelqu''un qui ne le connaît pas.', 'Apprendre à vulgariser et communiquer clairement', ARRAY['Utilise des exemples simples', 'Vérifie qu''il a compris en lui posant des questions', 'Adapte ton explication s''il ne comprend pas'], 50, 2),

-- Module 2 - Art de Communiquer
('m2_c1', 'm2', 'Le Miroir Social', 'Observe 3 personnes pendant 5 minutes chacune. Note leur langage corporel et ce que ça dit.', 'Comprendre la communication non-verbale', ARRAY['Regarde les gestes, la posture, les expressions', 'Ne fixe pas, sois discret', 'Compare ce que tu vois avec ce qu''ils disent'], 50, 2),
('m2_c2', 'm2', 'Reformulation', 'Dans 3 conversations, reformule ce que l''autre a dit avant de répondre.', 'Maîtriser la reformulation pour mieux comprendre', ARRAY['Dis "Si je comprends bien..."', 'Attends confirmation avant de continuer', 'Note comment les gens réagissent'], 50, 2),
('m2_c3', 'm2', 'Émotions du Jour', 'Identifie et nomme 5 émotions que tu ressens aujourd''hui avec leurs causes.', 'Développer ton intelligence émotionnelle', ARRAY['Sois précis sur les émotions (pas juste "bien" ou "mal")', 'Note l''heure et le contexte', 'Essaie de comprendre POURQUOI tu as ressenti ça'], 50, 1),

-- Module 3 - Créativité
('m3_c1', 'm3', '5 Idées Folles', 'Trouve 5 solutions créatives à un petit problème de ta vie quotidienne.', 'Développer ta pensée créative sans censure', ARRAY['Choisis un vrai problème que tu vis', 'Ne rejette AUCUNE idée, même bizarre', 'Plus c''est fou, mieux c''est'], 50, 1),
('m3_c2', 'm3', 'Et si...', 'Pose-toi 10 fois "Et si..." sur un sujet qui t''intéresse et explore les possibilités.', 'Stimuler ton imagination et ta réflexion', ARRAY['Commence simple puis va vers le fou', 'Écris TOUTES tes idées', 'Essaie de trouver une idée vraiment originale'], 50, 1),
('m3_c3', 'm3', '10 Usages', 'Trouve 10 utilisations différentes pour un objet du quotidien.', 'Développer ta flexibilité mentale', ARRAY['Choisis un objet simple (stylo, chaussette, etc.)', 'Sors de l''évident après les 3 premières idées', 'Pense à des contextes différents'], 50, 1),

-- Module 4 - Empathie
('m4_c1', 'm4', '3 Actes de Gentillesse', 'Fais 3 choses gentilles pour des gens sans qu''ils te le demandent.', 'Développer ton empathie par l''action', ARRAY['Observe les besoins autour de toi', 'Agis sans attendre de remerciements', 'Note comment les gens réagissent'], 50, 1),
('m4_c2', 'm4', 'Dans ses Chaussures', 'Choisis quelqu''un et imagine sa journée de son point de vue pendant 1 heure.', 'Développer ta capacité à te mettre à la place des autres', ARRAY['Observe ses gestes, son humeur', 'Imagine ses pensées et préoccupations', 'Réfléchis à ce qui pourrait l''aider'], 50, 2),
('m4_c3', 'm4', 'Compliments Sincères', 'Fais 3 compliments sincères à des personnes différentes.', 'Apprendre à reconnaître le positif chez les autres', ARRAY['Sois précis (pas juste "t''es gentil")', 'Observe vraiment la personne avant', 'Note comment ça les fait réagir'], 50, 1)

ON CONFLICT (id) DO NOTHING;

-- ============================================
-- FIN DU SCRIPT
-- ============================================

-- Instructions d'utilisation :
-- 1. Exécuter ce script dans Supabase SQL Editor
-- 2. Vérifier que les tables sont créées
-- 3. Tester la fonction de génération :
--    SELECT generate_daily_challenge_for_explorer('uuid-de-explorateur');





