-- ============================================
-- APEX JUNIOR EXPLORER - DAILY CHALLENGES
-- FICHIER UNIQUE - TOUT EN UN
-- Version corrigée finale
-- ============================================

-- 1. Table des templates de défis
CREATE TABLE IF NOT EXISTS daily_challenge_templates (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  challenge_type TEXT NOT NULL CHECK (challenge_type IN ('application', 'reflection', 'creative', 'practice')),
  goal TEXT NOT NULL,
  tips TEXT[] NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Table principale des défis quotidiens
CREATE TABLE IF NOT EXISTS daily_challenges (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  explorer_id UUID REFERENCES explorers(explorer_uuid) ON DELETE CASCADE NOT NULL,
  template_id UUID REFERENCES daily_challenge_templates(id) ON DELETE SET NULL,
  challenge_date DATE NOT NULL,
  
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  goal TEXT NOT NULL,
  tips TEXT[] NOT NULL,
  
  status TEXT DEFAULT 'assigned' CHECK (status IN ('assigned', 'completed', 'expired')),
  
  report_what_did TEXT,
  report_how_went TEXT,
  report_what_learned TEXT,
  self_rating INTEGER CHECK (self_rating >= 1 AND self_rating <= 5),
  
  mentor_validated BOOLEAN DEFAULT false,
  xp_earned INTEGER DEFAULT 0,
  
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  
  UNIQUE(explorer_id, challenge_date)
);

-- 3. Index pour performance
CREATE INDEX IF NOT EXISTS idx_daily_challenges_explorer ON daily_challenges(explorer_id);
CREATE INDEX IF NOT EXISTS idx_daily_challenges_date ON daily_challenges(challenge_date);
CREATE INDEX IF NOT EXISTS idx_daily_challenges_status ON daily_challenges(status);

-- 4. Trigger pour updated_at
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

-- 5. Row Level Security
ALTER TABLE daily_challenge_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE daily_challenges ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view challenge templates"
  ON daily_challenge_templates FOR SELECT USING (true);

CREATE POLICY "Anyone can view daily challenges"
  ON daily_challenges FOR SELECT USING (true);

CREATE POLICY "Anyone can insert daily challenges"
  ON daily_challenges FOR INSERT WITH CHECK (true);

CREATE POLICY "Anyone can update daily challenges"
  ON daily_challenges FOR UPDATE USING (true);

-- 6. Fonction de génération automatique
CREATE OR REPLACE FUNCTION generate_daily_challenge_for_explorer(p_explorer_id UUID)
RETURNS UUID AS $$
DECLARE
  v_challenge_id UUID;
  v_template RECORD;
  v_today DATE := CURRENT_DATE;
BEGIN
  SELECT id INTO v_challenge_id
  FROM daily_challenges
  WHERE explorer_id = p_explorer_id
    AND challenge_date = v_today;
  
  IF v_challenge_id IS NOT NULL THEN
    RETURN v_challenge_id;
  END IF;
  
  SELECT * INTO v_template
  FROM daily_challenge_templates
  WHERE id NOT IN (
    SELECT template_id
    FROM daily_challenges
    WHERE explorer_id = p_explorer_id
      AND challenge_date >= v_today - INTERVAL '7 days'
      AND template_id IS NOT NULL
  )
  ORDER BY RANDOM()
  LIMIT 1;
  
  IF v_template IS NULL THEN
    SELECT * INTO v_template
    FROM daily_challenge_templates
    ORDER BY RANDOM()
    LIMIT 1;
  END IF;
  
  IF v_template IS NULL THEN
    RAISE EXCEPTION 'No challenge templates available';
  END IF;
  
  INSERT INTO daily_challenges (
    explorer_id,
    template_id,
    challenge_date,
    title,
    description,
    goal,
    tips,
    status
  ) VALUES (
    p_explorer_id,
    v_template.id,
    v_today,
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

-- 7. Fonction de calcul des récompenses
CREATE OR REPLACE FUNCTION calculate_daily_challenge_rewards(
  p_challenge_id UUID,
  p_self_rating INTEGER
)
RETURNS JSON AS $$
DECLARE
  v_base_xp INTEGER := 50;
  v_rating_bonus INTEGER := 0;
  v_mentor_bonus INTEGER := 0;
  v_total INTEGER;
  v_mentor_validated BOOLEAN;
BEGIN
  SELECT mentor_validated INTO v_mentor_validated
  FROM daily_challenges
  WHERE id = p_challenge_id;
  
  IF p_self_rating IS NOT NULL THEN
    v_rating_bonus := p_self_rating * 5;
  END IF;
  
  IF v_mentor_validated THEN
    v_mentor_bonus := 50;
  END IF;
  
  v_total := v_base_xp + v_rating_bonus + v_mentor_bonus;
  
  UPDATE daily_challenges
  SET xp_earned = v_total
  WHERE id = p_challenge_id;
  
  RETURN json_build_object(
    'total_xp', v_total,
    'breakdown', json_build_object(
      'base_xp', v_base_xp,
      'self_rating_bonus', v_rating_bonus,
      'mentor_bonus', v_mentor_bonus
    )
  );
END;
$$ LANGUAGE plpgsql;

-- ============================================
-- DONNÉES INITIALES : 10 DÉFIS QUOTIDIENS
-- ============================================

INSERT INTO daily_challenge_templates (title, description, challenge_type, goal, tips)
VALUES 
(
  'Le Détective des Nombres',
  'Aujourd''hui, tu es un détective ! Ta mission : trouver tous les nombres pairs dans ta maison (sur les horloges, les plaques de porte, les télécommandes...). Note-les et additionne-les !',
  'application',
  'Trouver au moins 10 nombres pairs et calculer leur somme',
  ARRAY[
    '💡 Un nombre pair se termine par 0, 2, 4, 6 ou 8',
    '🔍 Regarde partout : cuisine, salon, chambre...',
    '📝 Fais une liste au fur et à mesure',
    '➕ Utilise l''addition pour calculer le total'
  ]
),
(
  'Mon Problème du Jour',
  'Invente ton propre problème de maths ! Crée une petite histoire avec des nombres (ex: "J''ai 3 pommes, j''en achète 5 de plus..."). Écris le problème ET la solution.',
  'reflection',
  'Créer un problème de maths original avec sa solution',
  ARRAY[
    '📖 Commence par une petite histoire simple',
    '🔢 Utilise des nombres que tu connais bien',
    '❓ Pose une question claire à la fin',
    '✅ Vérifie que ta solution est juste !'
  ]
),
(
  'L''Artiste des Formes',
  'Dessine une maison, un robot ou un animal en utilisant SEULEMENT des formes géométriques (cercles, carrés, triangles, rectangles). Compte combien de chaque forme tu as utilisé !',
  'creative',
  'Créer un dessin avec au moins 15 formes géométriques',
  ARRAY[
    '🎨 Tu peux utiliser des couleurs !',
    '📐 Les formes peuvent se chevaucher',
    '🔢 Fais un tableau final : X carrés, Y triangles...',
    '🤩 Montre ton chef-d''œuvre à ton mentor !'
  ]
),
(
  'Le Maître du Temps',
  'Choisis 3 activités que tu fais aujourd''hui (manger, se brosser les dents, faire tes devoirs...). Chronomètre-les et note combien de temps chacune prend. Quelle est la plus longue ?',
  'practice',
  'Mesurer la durée de 3 activités et les comparer',
  ARRAY[
    '⏱️ Utilise une montre, un chrono ou demande de l''aide',
    '📊 Note les résultats en minutes',
    '🏆 Trouve l''activité la plus longue et la plus courte',
    '➕ Bonus : additionne toutes les durées !'
  ]
),
(
  'Le Marchand',
  'Imagine que tu ouvres un petit magasin. Choisis 5 objets chez toi et invente un prix pour chacun (entre 1€ et 10€). Si quelqu''un achète 2 objets, combien ça coûte en tout ? Invente 3 achats différents !',
  'application',
  'Créer 5 prix et calculer 3 totaux d''achats',
  ARRAY[
    '💰 Les prix doivent être réalistes',
    '➕ Utilise l''addition pour les totaux',
    '🧾 Présente tes résultats clairement',
    '🤔 Quel est l''achat le plus cher ?'
  ]
),
(
  'Plus Grand ou Plus Petit ?',
  'Compare des objets de ta maison : est-ce que ta main est plus grande que ton pied ? Est-ce que ton lit est plus long que ton bureau ? Trouve 5 comparaisons et explique comment tu les as faites.',
  'reflection',
  'Faire 5 comparaisons entre objets du quotidien',
  ARRAY[
    '📏 Tu peux mesurer avec une règle, tes mains, ou des pas',
    '🔄 Utilise les mots : plus grand, plus petit, égal',
    '✍️ Explique ta méthode pour chaque comparaison',
    '🏡 Explore toute la maison !'
  ]
),
(
  'Le Créateur de Suites',
  'Crée 3 suites de nombres originales ! Par exemple : 2, 4, 6, 8... (on ajoute 2 à chaque fois). Invente tes propres règles et écris au moins 5 nombres pour chaque suite.',
  'creative',
  'Créer 3 suites de nombres avec leurs règles',
  ARRAY[
    '🔢 La règle peut être : +2, +5, +10, x2...',
    '📝 Écris la règle pour chaque suite',
    '🎯 Assure-toi que tes suites sont correctes',
    '🌟 Plus c''est original, mieux c''est !'
  ]
),
(
  'Le Chef Cuisinier',
  'Aide à préparer le goûter ! Si tu dois partager un paquet de gâteaux (ou de fruits) en parts égales pour toute la famille, combien chacun en reçoit ? Fais le calcul, puis vérifie en le faisant vraiment !',
  'practice',
  'Partager équitablement et vérifier en réalité',
  ARRAY[
    '🍪 Compte le nombre total de gâteaux/fruits',
    '👨‍👩‍👧‍👦 Compte combien de personnes',
    '➗ Divise le total par le nombre de personnes',
    '✅ Vérifie en distribuant vraiment !'
  ]
),
(
  'Le Chasseur de Motifs',
  'Trouve des motifs répétitifs autour de toi : carrelage, papier peint, vêtements... Dessine ou décris 3 motifs différents et explique ce qui se répète.',
  'application',
  'Identifier et décrire 3 motifs répétitifs',
  ARRAY[
    '🔍 Un motif, c''est quelque chose qui se répète',
    '🎨 Tu peux le dessiner ou le décrire avec des mots',
    '🔄 Montre ce qui se répète (couleurs, formes...)',
    '📸 Si possible, prends une photo !'
  ]
),
(
  'L''Estimateur Pro',
  'Avant de compter, essaie d''estimer (deviner) combien il y a : de fenêtres dans ta maison, de chaussures dans l''entrée, de livres sur une étagère. Note tes estimations, puis compte vraiment. Tu étais proche ?',
  'reflection',
  'Estimer 3 quantités puis vérifier en comptant',
  ARRAY[
    '👀 Regarde bien avant d''estimer',
    '🤔 Prends le temps de réfléchir',
    '🔢 Compare ton estimation avec le vrai nombre',
    '📊 Calcule la différence : combien tu t''es trompé ?'
  ]
);

-- ============================================
-- FIN DU SCRIPT
-- ============================================





