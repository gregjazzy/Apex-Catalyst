-- ═══════════════════════════════════════════════════════════════
-- 140 DÉFIS QUOTIDIENS EN FRANÇAIS
-- À copier-coller dans Supabase SQL Editor
-- ═══════════════════════════════════════════════════════════════
-- IMPORTANT : Exécute d'abord le script ALTER TABLE + CREATE FUNCTION
-- avant d'exécuter ce fichier !
-- ═══════════════════════════════════════════════════════════════


-- 📱 COMMUNICATION (15 défis)

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('COMM-01-FR', 'ÉCOUTE AVEC ATTENTION', 'Aujourd''hui, TOUTE LA JOURNÉE, quand quelqu''un te parle (parent, prof, copain), écoute-le avec ATTENTION. Montre ton intérêt en le regardant dans les yeux, en hochant la tête, et en le laissant finir AVANT de répondre. Compte jusqu''à 3 dans ta tête avant de parler.', 'communication', '{"Timidité","Difficulté sociale","Gestion colère"}', '{"Relations sociales","Communication","Gestion des émotions"}', 30, 'Écouter vraiment les autres, c''est un SUPERPOUVOIR. Quand tu écoutes avec attention, les gens se sentent importants et respectés. Tu as vu aujourd''hui comment ils ont réagi différemment ! Ceux qui écoutent bien sont aimés et respectés par tout le monde.', 'Si tu continues à écouter avec attention TOUS LES JOURS pendant 1 semaine, tu vas voir des changements incroyables dans tes relations. Les gens vont t''écouter plus aussi !', '{"Les gens vont t''écouter PLUS quand tu parles","Tes amis vont te faire plus confiance","Tu vas devenir quelqu''un qu''on écoute et qu''on respecte","Tu vas te faire des amis plus facilement"}', NULL, 'fr');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('COMM-02-FR', 'POSE 3 QUESTIONS', 'Aujourd''hui, quand tu parles avec {best_friend}, pose-lui 3 VRAIES questions sur ce qu''il raconte. Des questions qui montrent que tu es intéressé.

Exemples de vraies questions :
• "Pourquoi tu aimes ça ?"
• "Comment tu t''es senti ?"
• "C''était quoi le meilleur moment ?"', 'communication', '{"Timidité","Difficulté sociale"}', '{"Relations sociales","Communication","Confiance en soi"}', 30, 'Poser de vraies questions, c''est montrer aux autres qu''ils sont IMPORTANTS pour toi. Tu as découvert des choses sur ton ami que tu ne savais pas ! Les gens adorent qu''on s''intéresse vraiment à eux. C''est ça, créer une VRAIE connexion.', 'Si tu poses des vraies questions à tes amis tous les jours pendant 1 semaine, tu vas découvrir plein de choses sur eux et devenir un meilleur ami. Essaie avec d''autres personnes aussi !', '{"Tes amis vont te faire beaucoup plus confiance","Les gens vont ADORER parler avec toi","Tu vas découvrir des choses fascinantes sur les autres","Tu vas devenir quelqu''un avec qui on aime passer du temps"}', '{"best_friend"}', 'fr');

