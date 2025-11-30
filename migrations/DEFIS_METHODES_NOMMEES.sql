INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language, is_active, age_level)
VALUES (
  'METH-01-FR',
  'LA MÉTHODE DES 5 POURQUOI',
  'Cette semaine, utilise la technique des "5 Pourquoi" sur un problème réel. Exemple : "Pourquoi j''ai eu une mauvaise note ?" Réponse : "Parce que je n''ai pas révisé". Puis : "Pourquoi ?" Réponse : "Parce que j''ai joué aux jeux vidéo". Continue jusqu''à trouver la VRAIE cause. Note tes 5 pourquoi et la solution que tu en tires.',
  'problem_solving',
  '{"Superficial analysis","Quick fixes","Recurring problems"}',
  '{"Root cause analysis","Critical thinking","Problem solving"}',
  35,
  'Les "5 Pourquoi" est une technique inventée par Toyota pour trouver la VRAIE cause d''un problème. On pose "Pourquoi ?" 5 fois de suite. À chaque réponse, on demande encore "Pourquoi ?". Au bout de 5, on trouve la racine du problème, pas juste le symptôme. Les pros utilisent ça partout !',
  'Utilise les 5 Pourquoi chaque fois qu''un problème se répète. Tu arrêteras de traiter les symptômes et tu résoudras les VRAIES causes.',
  '{"Tu résoudras les problèmes définitivement","Tu comprendras mieux les situations","Tu prendras de meilleures décisions","Tu penseras plus en profondeur"}',
  NULL,
  'fr',
  true,
  'challenger'
) ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, age_level = EXCLUDED.age_level;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language, is_active, age_level)
VALUES (
  'METH-01-EN',
  'THE 5 WHYS METHOD',
  'This week, use the "5 Whys" technique on a real problem. Example: "Why did I get a bad grade?" Answer: "Because I didn''t study". Then: "Why?" Answer: "Because I played video games". Continue until you find the REAL cause. Write your 5 whys and the solution you discover.',
  'problem_solving',
  '{"Superficial analysis","Quick fixes","Recurring problems"}',
  '{"Root cause analysis","Critical thinking","Problem solving"}',
  35,
  'The "5 Whys" is a technique invented by Toyota to find the REAL cause of a problem. You ask "Why?" 5 times in a row. For each answer, ask "Why?" again. After 5, you find the root of the problem, not just the symptom. Professionals use this everywhere!',
  'Use the 5 Whys whenever a problem keeps happening. You''ll stop treating symptoms and solve the REAL causes.',
  '{"You''ll solve problems for good","You''ll understand situations better","You''ll make better decisions","You''ll think more deeply"}',
  NULL,
  'en',
  true,
  'challenger'
) ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, age_level = EXCLUDED.age_level;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language, is_active, age_level)
VALUES (
  'METH-02-FR',
  'CRÉE TA CARTE MENTALE',
  'Cette semaine, crée une "Mind Map" (carte mentale) pour organiser un sujet : un cours à réviser, un projet, ou tes idées. Au centre, écris le thème principal. Autour, dessine des branches avec les idées principales. Sur chaque branche, ajoute des sous-branches avec les détails. Utilise des couleurs et des dessins !',
  'creativity',
  '{"Disorganized thoughts","Difficulty memorizing","Linear thinking"}',
  '{"Visual thinking","Organization","Memory","Creativity"}',
  35,
  'Le Mind Mapping (carte mentale) est une technique inventée par Tony Buzan. Elle utilise la façon dont ton cerveau fonctionne naturellement : par associations et images. Une carte mentale aide à mémoriser 3x mieux qu''une liste, à voir les connexions entre les idées, et à stimuler la créativité.',
  'Utilise les Mind Maps pour tes révisions, tes projets, et ton brainstorming. Ton cerveau adore penser visuellement !',
  '{"Tu mémoriseras beaucoup mieux","Tu verras les liens entre les idées","Tu seras plus créatif","Tu organiseras mieux tes pensées"}',
  NULL,
  'fr',
  true,
  'challenger'
) ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, age_level = EXCLUDED.age_level;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language, is_active, age_level)
VALUES (
  'METH-02-EN',
  'CREATE YOUR MIND MAP',
  'This week, create a Mind Map to organize a topic: a lesson to study, a project, or your ideas. In the center, write the main theme. Around it, draw branches with main ideas. On each branch, add sub-branches with details. Use colors and drawings!',
  'creativity',
  '{"Disorganized thoughts","Difficulty memorizing","Linear thinking"}',
  '{"Visual thinking","Organization","Memory","Creativity"}',
  35,
  'Mind Mapping is a technique invented by Tony Buzan. It uses the way your brain naturally works: through associations and images. A mind map helps you memorize 3x better than a list, see connections between ideas, and boost creativity.',
  'Use Mind Maps for studying, projects, and brainstorming. Your brain loves thinking visually!',
  '{"You''ll memorize much better","You''ll see links between ideas","You''ll be more creative","You''ll organize your thoughts better"}',
  NULL,
  'en',
  true,
  'challenger'
) ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, age_level = EXCLUDED.age_level;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language, is_active, age_level)
VALUES (
  'METH-03-FR',
  'MANGE TA GRENOUILLE D''ABORD',
  'Cette semaine, chaque matin, identifie ta "grenouille" : la tâche la plus difficile ou celle que tu as le moins envie de faire. Fais-la EN PREMIER, avant toute autre chose. Note chaque jour : quelle était ta grenouille ? L''as-tu mangée en premier ? Comment t''es-tu senti après ?',
  'productivity',
  '{"Procrastination","Avoidance","Stress","Overwhelm"}',
  '{"Discipline","Productivity","Willpower","Self-management"}',
  35,
  '"Eat the Frog" (Mange ta grenouille) est une technique de Brian Tracy. L''idée : si tu dois manger une grenouille vivante, fais-le dès le matin et le reste de la journée sera facile ! Ta "grenouille" = ta tâche la plus difficile. En la faisant en premier, tu utilises ton énergie maximale et tu élimines le stress.',
  'Fais de "manger ta grenouille" une habitude quotidienne. Tu seras moins stressé et beaucoup plus productif !',
  '{"Tu procrastineras moins","Tu seras moins stressé","Tu accompliras plus","Tu te sentiras fier chaque jour"}',
  NULL,
  'fr',
  true,
  'challenger'
) ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, age_level = EXCLUDED.age_level;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language, is_active, age_level)
VALUES (
  'METH-03-EN',
  'EAT YOUR FROG FIRST',
  'This week, every morning, identify your "frog": the hardest task or the one you least want to do. Do it FIRST, before anything else. Note each day: what was your frog? Did you eat it first? How did you feel after?',
  'productivity',
  '{"Procrastination","Avoidance","Stress","Overwhelm"}',
  '{"Discipline","Productivity","Willpower","Self-management"}',
  35,
  '"Eat the Frog" is a technique by Brian Tracy. The idea: if you have to eat a live frog, do it first thing in the morning and the rest of the day will be easy! Your "frog" = your hardest task. By doing it first, you use maximum energy and eliminate stress.',
  'Make "eating your frog" a daily habit. You''ll be less stressed and much more productive!',
  '{"You''ll procrastinate less","You''ll be less stressed","You''ll accomplish more","You''ll feel proud every day"}',
  NULL,
  'en',
  true,
  'challenger'
) ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, age_level = EXCLUDED.age_level;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language, is_active, age_level)
VALUES (
  'METH-04-FR',
  'MAÎTRISE LA MÉTHODE STAR',
  'Cette semaine, prépare 3 exemples de tes réussites en utilisant la méthode STAR : Situation (le contexte), Tâche (ce que tu devais faire), Action (ce que TU as fait), Résultat (ce que ça a donné). Exemple : un projet scolaire réussi, un problème que tu as résolu, un moment où tu as aidé quelqu''un. Écris tes 3 STAR.',
  'communication',
  '{"Difficulty talking about oneself","Vague answers","Rambling","Interview anxiety"}',
  '{"Self-presentation","Structured communication","Interview skills","Confidence"}',
  40,
  'La méthode STAR est utilisée par TOUS les recruteurs pour évaluer les candidats. Quand on te demande "Parle-moi d''une situation où", réponds en STAR : Situation (contexte), Tâche (objectif), Action (ce que TU as fait), Résultat (succès mesurable). C''est clair, structuré, et impressionnant.',
  'Prépare 5-10 exemples STAR de ta vie. Tu seras prêt pour n''importe quel entretien, oral, ou situation où tu dois parler de toi !',
  '{"Tu brilleras en entretien","Tu parleras de toi avec assurance","Tu seras clair et structuré","Tu te démarqueras des autres"}',
  NULL,
  'fr',
  true,
  'leader'
) ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, age_level = EXCLUDED.age_level;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language, is_active, age_level)
VALUES (
  'METH-04-EN',
  'MASTER THE STAR METHOD',
  'This week, prepare 3 examples of your achievements using the STAR method: Situation (context), Task (what you had to do), Action (what YOU did), Result (what happened). Example: a successful school project, a problem you solved, a time you helped someone. Write your 3 STARs.',
  'communication',
  '{"Difficulty talking about oneself","Vague answers","Rambling","Interview anxiety"}',
  '{"Self-presentation","Structured communication","Interview skills","Confidence"}',
  40,
  'The STAR method is used by ALL recruiters to evaluate candidates. When asked "Tell me about a situation where", answer in STAR: Situation (context), Task (goal), Action (what YOU did), Result (measurable success). It''s clear, structured, and impressive.',
  'Prepare 5-10 STAR examples from your life. You''ll be ready for any interview, oral exam, or situation where you need to talk about yourself!',
  '{"You''ll shine in interviews","You''ll talk about yourself with confidence","You''ll be clear and structured","You''ll stand out from others"}',
  NULL,
  'en',
  true,
  'leader'
) ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, age_level = EXCLUDED.age_level;
