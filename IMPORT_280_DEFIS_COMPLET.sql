-- ═══════════════════════════════════════════════════════════════
-- IMPORT COMPLET : 140 DÉFIS FR + 140 DÉFIS EN
-- Total : 280 défis quotidiens
-- ═══════════════════════════════════════════════════════════════

-- ÉTAPE 1 : Nettoyage complet (supprime TOUS les défis existants)
-- On supprime d'abord les daily_challenges qui référencent les templates
DELETE FROM daily_challenges WHERE template_id LIKE '%-FR' OR template_id LIKE '%-EN';

-- Puis on supprime les templates
DELETE FROM daily_challenge_templates WHERE id LIKE '%-FR' OR id LIKE '%-EN';

-- ═══════════════════════════════════════════════════════════════
-- PARTIE 1 : 140 DÉFIS FRANÇAIS
-- ═══════════════════════════════════════════════════════════════

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('COMM-01-FR', 'ÉCOUTE AVEC ATTENTION', 'Aujourd''hui, TOUTE LA JOURNÉE, quand quelqu''un te parle (parent, prof, ami), écoute avec ATTENTION. Montre ton intérêt en le regardant dans les yeux, en hochant la tête, et en le laissant finir AVANT de répondre. Compte jusqu''à 3 dans ta tête avant de parler.', 'communication', '{"Shyness","Social difficulty","Anger management"}', '{"Social relationships","Communication","Emotion management"}', 30, 'Vraiment écouter les autres est un SUPER-POUVOIR. Quand tu écoutes avec attention, les gens se sentent importants et respectés. Tu as vu aujourd''hui comme ils ont réagi différemment ! Ceux qui écoutent bien sont aimés et respectés par tous.', 'Si tu continues à écouter avec attention CHAQUE JOUR pendant 1 semaine, tu verras des changements incroyables dans tes relations. Les gens t''écouteront aussi plus !', '{"Les gens t''écouteront PLUS quand tu parles","Tes amis te feront plus confiance","Tu deviendras quelqu''un qu''on écoute et qu''on respecte","Tu te feras des amis plus facilement"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('COMM-02-FR', 'POSE 3 QUESTIONS', 'Aujourd''hui, quand tu parles avec {best_friend}, pose-lui 3 VRAIES questions sur ce qu''il/elle te raconte. Des questions qui montrent que tu es intéressé.

Exemples de vraies questions :
• "Pourquoi tu aimes ça ?"
• "Comment tu t''es senti ?"
• "C''était quoi le meilleur moment ?"', 'communication', '{"Shyness","Social difficulty"}', '{"Social relationships","Communication","Self-confidence"}', 30, 'Poser de vraies questions montre aux autres qu''ils sont IMPORTANTS pour toi. Tu as découvert des choses sur ton ami que tu ne savais pas ! Les gens adorent quand on s''intéresse vraiment à eux. C''est comme ça qu''on crée un VRAI lien.', 'Si tu poses de vraies questions à tes amis chaque jour pendant 1 semaine, tu vas découvrir plein de choses sur eux et devenir un meilleur ami. Essaie avec d''autres personnes aussi !', '{"Tes amis te feront beaucoup plus confiance","Les gens ADORENT parler avec toi","Tu découvriras des choses fascinantes sur les autres","Tu deviendras quelqu''un avec qui on aime passer du temps"}', '{"{best_friend}"}', 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('COMM-03-FR', 'DIS MERCI 5 FOIS', 'Aujourd''hui, dis "Merci" 5 fois à différentes personnes. Un vrai merci, en les regardant dans les yeux.

Exemples :
• "Merci maman pour le dîner"
• "Merci monsieur pour la leçon"
• "Merci Lucas de m''avoir aidé"', 'communication', '{"Shyness","Social difficulty","Lack of self-confidence"}', '{"Social relationships","Gratitude","Self-confidence"}', 30, 'Dire merci rend les gens HEUREUX ! Quand tu remercies quelqu''un, tu lui montres qu''il est important et que tu apprécies ce qu''il fait pour toi. La gratitude crée des liens forts. Tu as vu comme les gens ont souri ?', 'Si tu remercies les gens chaque jour pendant 1 semaine, tu verras comme ils seront gentils en retour. La gratitude attire la gentillesse !', '{"Les gens seront encore plus gentils avec toi","Tu te sentiras plus heureux toi aussi","On te verra comme quelqu''un de poli et respectueux","Tu créeras une atmosphère positive autour de toi"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('COMM-04-FR', 'DIS NON POLIMENT', 'Aujourd''hui, si quelqu''un te propose quelque chose que tu ne veux PAS faire, dis NON poliment.

Phrases exemples :
• "Non merci, je préfère..."
• "Non, pas aujourd''hui"
• "Merci, mais je vais faire autre chose"', 'communication', '{"Shyness","Social difficulty","Lack of self-confidence"}', '{"Self-confidence","Communication","Assertiveness"}', 30, 'Dire NON, c''est SE RESPECTER. Tu n''es pas obligé d''accepter tout ! Quand tu dis non poliment, tu montres que tu as des limites et les gens te respectent PLUS, pas moins. Ça c''est être fort.', 'Si tu t''entraînes à dire non poliment pendant 1 semaine, ça deviendra plus facile et naturel. Tu te sentiras plus fort et libre de faire tes propres choix.', '{"Tu te sentiras plus fort et respecté","Les gens respecteront tes choix","Tu feras seulement ce que TU veux vraiment faire","Tu auras plus de temps pour ce qui est important pour toi"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('COMM-05-FR', 'DEMANDE DE L''AIDE', 'Aujourd''hui, demande à quelqu''un (parent, prof, ami) de l''aide pour quelque chose que tu ne comprends pas ou que tu n''arrives pas à faire.

Exemples :
• "Papa, tu peux m''expliquer ce problème de maths ?"
• "Madame, je ne comprends pas cette consigne"
• "Lucas, tu peux m''aider pour..."', 'communication', '{"Shyness","Lack of self-confidence","Social difficulty"}', '{"Self-confidence","Communication","Problem-solving"}', 30, 'Demander de l''aide ce n''est PAS être faible, c''est être INTELLIGENT ! Tout le monde a besoin d''aide parfois. Ceux qui demandent de l''aide apprennent PLUS VITE et vont PLUS LOIN. Tu viens de montrer du courage.', 'Si tu demandes de l''aide quand tu en as besoin pendant 1 semaine, tu apprendras beaucoup plus vite et les gens te verront comme courageux et intelligent, pas faible.', '{"Tu apprendras beaucoup plus vite","Les gens apprécieront ton honnêteté","Tu éviteras de rester bloqué sur des problèmes","Tu deviendras plus confiant"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('COMM-06-FR', 'EXPRIME TON AVIS', 'Aujourd''hui, quand tu as un avis sur quelque chose (un jeu, une activité, un choix), dis ce que TOI tu penses clairement. Sans être méchant, mais sans rester silencieux non plus.

Exemple :
• "Moi je pense que..."
• "Mon avis c''est..."
• "Je préférerais qu''on..."', 'communication', '{"Shyness","Lack of self-confidence"}', '{"Self-confidence","Communication","Assertiveness"}', 30, 'Ton opinion COMPTE ! Quand tu exprimes ton avis clairement et gentiment, tu montres que tu existes et que tu as de la valeur. Les gens respectent ceux qui ont des opinions, même si elles sont différentes.', 'Si tu exprimes ton avis chaque jour pendant 1 semaine, tu deviendras plus confiant et les gens commenceront à te demander ce que tu penses.', '{"Les gens te demanderont ce que tu penses","Tu te sentiras plus confiant","Tu influenceras les décisions","On te verra comme quelqu''un d''intéressant"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('COMM-07-FR', 'COMPLIMENTE 3 PERSONNES', 'Aujourd''hui, fais un VRAI compliment à 3 personnes différentes. Un compliment sincère sur quelque chose que tu apprécies chez elles.

Exemples :
• "J''aime bien comment tu..."
• "Tu es vraiment doué pour..."
• "C''était gentil quand tu..."', 'communication', '{"Shyness","Social difficulty"}', '{"Social relationships","Self-confidence","Empathy"}', 30, 'Les compliments sincères créent de la MAGIE ! Quand tu remarques et dis quelque chose de gentil sur quelqu''un, cette personne se sent bien et t''apprécie plus. La gentillesse attire la gentillesse. Tu as vu les sourires ?', 'Si tu fais des compliments sincères chaque jour pendant 1 semaine, tu vas créer une atmosphère super positive autour de toi et attirer plein d''amis.', '{"Les gens t''aimeront et te feront confiance","Tu créeras une atmosphère positive","Tu remarqueras plus facilement le bon chez les autres","Tu deviendras quelqu''un qu''on aime côtoyer"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('COMM-08-FR', 'PRÉSENTE-TOI À QUELQU''UN DE NOUVEAU', 'Aujourd''hui, présente-toi à quelqu''un que tu ne connais pas (à l''école, au parc, dans une activité). Dis simplement "Salut, je m''appelle..." et pose une question.

Exemples :
• "Salut, je m''appelle... Et toi ?"
• "Tu es dans quelle classe ?"
• "Tu aimes ce jeu ?"', 'communication', '{"Shyness","Social difficulty"}', '{"Self-confidence","Social relationships","Communication"}', 30, 'Faire le premier pas pour rencontrer quelqu''un est un SUPER COURAGE ! La plupart des gens sont contents qu''on vienne leur parler. Tous les amis qu''on a, on les a rencontrés un jour pour la première fois. Tu viens de montrer que tu es courageux !', 'Si tu te présentes à une nouvelle personne chaque jour pendant 1 semaine, tu auras plein de nouvelles connaissances et ce sera de plus en plus facile.', '{"Tu te feras de nouveaux amis facilement","Tu seras moins timide","Tu auras plus de possibilités et d''opportunités","Tu deviendras quelqu''un d''ouvert et sociable"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('COMM-09-FR', 'RÉSOUS UN MALENTENDU', 'Aujourd''hui, s''il y a un malentendu ou conflit avec {best_friend} ou quelqu''un d''autre, parle CALMEMENT pour le résoudre.

Phrase exemple :
• "Je pense qu''il y a un malentendu. On peut parler ?"
• "Je me suis senti triste quand... Tu peux expliquer ce qui s''est passé ?"', 'communication', '{"Anger management","Social difficulty"}', '{"Emotion management","Communication","Problem-solving"}', 30, 'Résoudre les conflits en parlant calmement est une compétence SUPER IMPORTANTE ! Au lieu de rester fâché ou d''éviter le problème, tu as pris le courage de parler. C''est comme ça qu''on crée des relations solides et durables.', 'Si tu résous les conflits calmement pendant 1 semaine, tu verras que la plupart des problèmes viennent de malentendus et qu''on peut les régler en parlant.', '{"Tu auras moins de conflits","Les gens te verront comme mature et intelligent","Tes amitiés seront plus fortes","Tu seras moins stressé"}', '{"{best_friend}"}', 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('COMM-10-FR', 'PARTAGE UNE HISTOIRE DRÔLE', 'Aujourd''hui, raconte une histoire drôle ou rigolote qui t''est arrivée à {best_friend} ou à ta famille. Quelque chose qui va les faire rire ou sourire.', 'communication', '{"Shyness","Social difficulty"}', '{"Social relationships","Self-confidence","Communication"}', 30, 'Faire rire les gens crée des liens SUPER FORTS ! Quand tu partages des moments drôles, tu crées de la joie autour de toi et les gens adorent être avec toi. L''humour et les histoires rapprochent les gens.', 'Si tu partages des histoires amusantes chaque jour pendant 1 semaine, tu deviendras quelqu''un qu''on aime avoir autour et tu te sentiras plus confiant pour parler.', '{"Les gens aimeront passer du temps avec toi","Tu te sentiras plus à l''aise pour parler","Tu créeras des souvenirs positifs","Tu deviendras quelqu''un de drôle et apprécié"}', '{"{best_friend}"}', 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('COMM-11-FR', 'INVITE {best_friend} À JOUER', 'Aujourd''hui, invite {best_friend} à faire une activité ensemble (jouer, faire du sport, dessiner...). Prends l''initiative !', 'communication', '{"Shyness","Social difficulty"}', '{"Social relationships","Self-confidence","Initiative"}', 30, 'Prendre l''initiative d''inviter quelqu''un montre que tu es une personne ACTIVE qui crée des opportunités ! Les gens apprécient qu''on pense à eux et qu''on veuille passer du temps ensemble. C''est toi qui as créé ce moment !', 'Si tu prends l''initiative d''inviter des amis chaque semaine pendant 1 mois, tu auras une vie sociale super active et beaucoup d''amis qui t''apprécient.', '{"Tu auras plus d''amis proches","Les gens penseront à t''inviter aussi","Tu passeras moins de temps seul","Tu créeras de super souvenirs"}', '{"{best_friend}"}', 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('COMM-12-FR', 'APPELLE UN AMI AU LIEU DE TEXTER', 'Aujourd''hui, appelle {best_friend} au téléphone au lieu d''envoyer des messages. Parle vraiment avec ta voix !', 'communication', '{"Technology addiction","Shyness"}', '{"Communication","Social relationships","Self-confidence"}', 30, 'Parler vraiment avec sa voix crée une connection beaucoup plus FORTE que les messages ! Tu entends les émotions, tu peux rire ensemble, c''est VIVANT. Les vraies relations se construisent avec de vraies conversations.', 'Si tu appelles tes amis au lieu de texter pendant 1 semaine, tu verras comme vos amitiés deviennent plus profondes et vraies.', '{"Tes amitiés seront plus profondes et vraies","Tu seras plus à l''aise pour parler","Tu développeras de meilleures compétences sociales","Tu te sentiras moins seul"}', '{"{best_friend}"}', 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('COMM-13-FR', 'DÉFENDS QUELQU''UN', 'Aujourd''hui, si tu vois quelqu''un se faire embêter ou critiquer injustement, défends cette personne gentiment mais fermement.

Exemple :
• "Ce n''est pas gentil de dire ça"
• "Arrête, laisse-le tranquille"', 'communication', '{"Social difficulty","Lack of self-confidence"}', '{"Empathy","Courage","Social relationships"}', 30, 'Défendre quelqu''un qui en a besoin est un acte de VRAI COURAGE ! Tu as montré que tu es quelqu''un de bien qui se lève pour ce qui est juste. Les gens ont besoin de personnes comme toi dans leur vie.', 'Si tu défends les autres quand c''est nécessaire pendant 1 semaine, tu développeras un courage incroyable et les gens te respecteront énormément.', '{"Les gens te respecteront et te feront confiance","Tu développeras un courage immense","Tu seras vu comme un vrai ami","Tu créeras un environnement plus juste"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('COMM-14-FR', 'EXCUSE-TOI SINCÈREMENT', 'Aujourd''hui, si tu as fait quelque chose de pas gentil ou blessant, va voir la personne et excuse-toi SINCÈREMENT.

Phrase :
• "Je suis désolé pour... C''était pas gentil de ma part"', 'communication', '{"Anger management","Social difficulty"}', '{"Empathy","Social relationships","Emotion management"}', 30, 'S''excuser sincèrement quand on a fait une erreur est une GRANDE FORCE ! Ça montre que tu es mature et que tu te soucies des autres. Les gens respectent énormément ceux qui savent reconnaître leurs erreurs.', 'Si tu t''excuses sincèrement quand nécessaire pendant 1 semaine, tu verras que tes relations deviennent plus fortes et honnêtes.', '{"Tes amitiés seront plus solides et honnêtes","Les gens te feront plus confiance","Tu te sentiras mieux avec toi-même","Tu développeras une vraie maturité"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('COMM-15-FR', 'PARLE À UN ADULTE DE CONFIANCE', 'Aujourd''hui, parle à un adulte de confiance (parent, grand-parent, prof) d''une chose qui te préoccupe ou te tracasse.', 'communication', '{"Anxiety","Lack of self-confidence","Shyness"}', '{"Emotion management","Communication","Well-being"}', 30, 'Parler de ce qui te préoccupe à un adulte de confiance est SUPER INTELLIGENT ! Tu n''es pas seul et les adultes ont souvent des solutions ou peuvent t''aider à te sentir mieux. C''est ça demander du soutien quand on en a besoin.', 'Si tu parles à un adulte de confiance quand quelque chose te tracasse pendant 1 semaine, tu te sentiras beaucoup moins seul et stressé.', '{"Tu te sentiras moins seul avec tes problèmes","Tu trouveras des solutions plus facilement","Tu développeras des relations de confiance","Tu géreras mieux ton stress"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONF-01-FR', 'ESSAIE QUELQUE CHOSE DE NOUVEAU', 'Aujourd''hui, essaie UNE chose que tu n''as jamais faite avant (un nouveau jeu, un nouveau sport, une nouvelle activité...).

Exemples :
• Joue à un jeu que tu ne connais pas
• Essaie un sport que tu n''as jamais fait
• Dessine/peins si tu ne le fais jamais', 'confidence', '{"Shyness","Lack of self-confidence"}', '{"Self-confidence","Courage","Curiosity"}', 30, 'Toutes les personnes géniales ont commencé par essayer quelque chose de nouveau. Quand tu essaies de nouvelles choses, tu découvres des POUVOIRS que tu ne savais pas que tu avais. Le courage est comme un muscle : plus tu l''utilises, plus il devient fort !', 'Si tu essaies quelque chose de nouveau chaque jour pendant 1 semaine, tu deviendras plus courageux et tu découvriras plein de choses que tu aimes. Tu vas te surprendre toi-même !', '{"Tu découvriras de nouveaux talents","Tu deviendras beaucoup plus courageux","Tu auras plus de choses intéressantes à raconter","Tu auras moins peur de l''inconnu"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONF-02-FR', 'LÈVE TA MAIN EN CLASSE', 'Aujourd''hui, lève ta main AU MOINS 2 fois en classe pour répondre ou poser une question. Même si tu n''es pas sûr à 100%.', 'confidence', '{"Shyness","Lack of self-confidence"}', '{"Self-confidence","Courage","Learning"}', 30, 'Lever ta main, c''est montrer du COURAGE. Tu n''as pas peur de te tromper et c''est comme ça qu''on apprend PLUS VITE. Les profs et les camarades respectent ceux qui osent participer.', 'Si tu lèves ta main chaque jour pendant 1 semaine, ça deviendra naturel et tu te sentiras beaucoup plus à l''aise en classe. Participation = apprentissage !', '{"Tu apprendras beaucoup plus vite","Les profs te remarqueront positivement","Tu te sentiras plus à l''aise en classe","Tu oseras parler plus facilement"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONF-03-FR', 'ACCEPTE UN DÉFI', 'Aujourd''hui, quand quelqu''un te met au défi de faire quelque chose (un jeu, une course, un pari...), ACCEPTE même si tu as peur de perdre.

Exemple :
• "OK, j''accepte ton défi !"
• "On essaie, on verra !"', 'confidence', '{"Shyness","Lack of self-confidence","Fear of failure"}', '{"Self-confidence","Courage","Competitiveness"}', 30, 'Les gens géniaux ACCEPTENT les défis. Tu n''es pas obligé de gagner à chaque fois, mais tu dois oser essayer. Ceux qui refusent les défis restent dans leur zone de confort et ne grandissent jamais.', 'Si tu acceptes les défis pendant 1 semaine, tu deviendras beaucoup plus courageux et les gens te verront comme quelqu''un d''audacieux et amusant. Gagner ou perdre, tu gagnes le respect !', '{"Tu deviendras beaucoup plus courageux","Les gens respecteront ton courage","Tu progresseras plus vite","Tu auras moins peur de perdre"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONF-04-FR', 'FAIS-LE TOI-MÊME', 'Aujourd''hui, fais quelque chose SEUL que tu demandes habituellement à quelqu''un de t''aider à faire (attacher tes chaussures, préparer ton goûter, résoudre un problème...).', 'confidence', '{"Lack of self-confidence","Dependence"}', '{"Autonomy","Self-confidence","Problem-solving"}', 30, 'Quand tu fais les choses toi-même, tu découvres que tu es CAPABLE. L''autonomie est un super-pouvoir. Chaque fois que tu fais quelque chose seul, tu deviens plus fort et plus confiant.', 'Si tu fais plus de choses seul pendant 1 semaine, tu seras étonné de voir à quel point tu es capable. Indépendance = pouvoir !', '{"Tu deviendras beaucoup plus indépendant","Tu seras fier de toi","Tu auras moins besoin d''aide","Tu auras plus confiance en toi"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONF-05-FR', 'MONTRE TA CRÉATION', 'Aujourd''hui, montre quelque chose que tu as créé (un dessin, une construction, une histoire, un jeu...) à au moins 2 personnes.', 'confidence', '{"Shyness","Lack of self-confidence","Fear of judgment"}', '{"Self-confidence","Creativity","Pride"}', 30, 'Montrer ce que tu crées, c''est montrer tes TALENTS. Tu n''es pas obligé d''être parfait pour partager. Ceux qui montrent leur travail reçoivent des encouragements et progressent plus vite !', 'Si tu montres tes créations pendant 1 semaine, tu recevras plein d''encouragements et tu deviendras plus confiant dans tes capacités. Partage tes talents !', '{"Tu recevras plein d''encouragements","Tu progresseras plus vite","Tu seras fier de toi","Les gens verront tes talents"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONF-06-FR', 'CHOISIS POUR LE GROUPE', 'Aujourd''hui, quand ton groupe doit prendre une décision (à quel jeu jouer, où aller...), PROPOSE ce que TOI tu veux.

Exemple :
• "Je propose qu''on joue à..."
• "Et si on faisait..."', 'confidence', '{"Shyness","Lack of self-confidence"}', '{"Leadership","Self-confidence","Decision-making"}', 30, 'Les leaders sont ceux qui OSENT proposer des idées. Tu n''es pas obligé d''être toujours suivi, mais tu dois oser proposer. Ton avis compte autant que celui des autres !', 'Si tu proposes tes idées chaque jour pendant 1 semaine, tu deviendras un leader naturel et les gens t''écouteront plus. Le leadership s''apprend !', '{"Tu deviendras un leader naturel","Les gens écouteront tes idées","Tu auras plus d''influence","Tu te sentiras plus confiant"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONF-07-FR', 'PERFORME EN PUBLIC', 'Aujourd''hui, fais quelque chose devant plusieurs personnes (chante, danse, raconte une blague, présente quelque chose...). Même si c''est court !', 'confidence', '{"Shyness","Lack of self-confidence","Fear of judgment"}', '{"Self-confidence","Courage","Public speaking"}', 30, 'Performer en public, c''est le COURAGE MAXIMUM. Quand tu oses le faire, tu surmontes ta plus grande peur et plus rien ne peut t''arrêter après. C''est un grand pas !', 'Si tu oses performer en public pendant 1 semaine, tu deviendras super à l''aise et les gens admireront ton courage. Le trac disparaît avec la pratique !', '{"Tu deviendras super à l''aise en public","Les gens admireront ton courage","Tu auras moins peur du jugement","Tu oseras faire des choses plus grandes"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONF-08-FR', 'DIS CE DANS QUOI TU ES BON', 'Aujourd''hui, quand quelqu''un demande dans quoi tu es bon, dis AU MOINS 3 choses que tu fais bien. Sans être timide !

Exemples :
• "Je suis bon en dessin"
• "Je cours vite"
• "Je suis doué pour expliquer les choses"', 'confidence', '{"Lack of self-confidence","Shyness"}', '{"Self-confidence","Self-esteem","Pride"}', 30, 'Reconnaître tes forces ce n''est PAS se vanter, c''est SE CONNAÎTRE. Les gens qui connaissent leur valeur attirent le respect. Tu as le droit d''être fier de ce que tu fais bien !', 'Si tu reconnais tes forces pendant 1 semaine, tu deviendras beaucoup plus confiant et les gens te verront comme quelqu''un qui connaît sa valeur. La confiance attire le respect !', '{"Tu auras une meilleure estime de toi","Les gens te respecteront plus","Tu te sentiras plus confiant","Tu oseras viser plus haut"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONF-09-FR', 'PORTE QUELQUE CHOSE QUE TU AIMES', 'Aujourd''hui, porte un vêtement ou accessoire que tu aimes vraiment, même si c''est différent ou "pas cool".

Exemples :
• Ce t-shirt avec ton personnage préféré
• Ces chaussures colorées
• Ce chapeau original', 'confidence', '{"Shyness","Fear of judgment"}', '{"Self-confidence","Authenticity","Self-expression"}', 30, 'Assumer ton style c''est assumer QUI TU ES. Les gens qui osent être eux-mêmes attirent de vrais amis. Ta singularité est ta force, pas une faiblesse !', 'Si tu assumes ton style pendant 1 semaine, tu te sentiras plus libre et tu attireras des gens qui t''aiment pour qui tu es. L''authenticité est magnétique !', '{"Tu te sentiras plus libre d''être toi-même","Tu attireras de vrais amis","Les gens te verront comme original","Tu auras moins peur du jugement"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONF-10-FR', 'DIRIGE UNE ACTIVITÉ', 'Aujourd''hui, propose de diriger une activité avec tes amis (organiser un jeu, expliquer les règles, diriger une équipe...).

Exemple :
• "Je peux être le capitaine si vous voulez"
• "Laissez-moi expliquer les règles"', 'confidence', '{"Shyness","Lack of self-confidence"}', '{"Leadership","Self-confidence","Organization"}', 30, 'Les leaders sont ceux qui PRENNENT DES INITIATIVES. Quand tu diriges, tu montres que tu es capable et les gens te font confiance. Le leadership s''apprend en pratiquant !', 'Si tu prends des initiatives pour diriger pendant 1 semaine, tu deviendras un leader naturel et les gens voudront t''avoir dans leur équipe. Les leaders se forment, ils ne naissent pas !', '{"Tu deviendras un leader naturel","Les gens te voudront dans leur équipe","Tu te sentiras plus confiant","Tu développeras des compétences de leadership"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONF-11-FR', 'FILME-TOI', 'Aujourd''hui, filme-toi en train de faire quelque chose (expliquer quelque chose, montrer un talent, raconter une histoire...) et regarde-toi.', 'confidence', '{"Lack of self-confidence","Shyness"}', '{"Self-confidence","Self-acceptance","Self-expression"}', 30, 'Se regarder en vidéo est PUISSANT. Tu te vois comme les autres te voient et tu réalises que tu es mieux que ce que tu penses ! C''est un outil que les champions utilisent.', 'Si tu te filmes pendant 1 semaine, tu deviendras beaucoup plus à l''aise avec ton image et tu progresseras plus vite. Auto-observation = progrès !', '{"Tu seras plus à l''aise avec ton image","Tu verras tes forces","Tu progresseras plus vite","Tu seras moins gêné"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONF-12-FR', 'CÉLÈBRE UNE RÉUSSITE', 'Aujourd''hui, quand tu réussis quelque chose (même petit), CÉLÈBRE-le ! Dis "Oui !" avec un geste de victoire.

Exemples :
• Devoirs terminés → 👊 "Oui, je l''ai fait !"
• Gagné un jeu → 🙌 "Je suis le meilleur !"
• Bonne note → ✌️ "Génial !"', 'confidence', '{"Lack of self-confidence"}', '{"Self-confidence","Self-esteem","Positive mindset"}', 30, 'Célébrer tes réussites PROGRAMME ton cerveau pour le succès. Quand tu célèbres, tu dis à ton cerveau "Je suis capable !" et ça te donne envie de réussir encore plus. Les champions célèbrent !', 'Si tu célèbres chaque succès pendant 1 semaine, tu te sentiras beaucoup plus confiant et motivé. Le succès attire plus de succès !', '{"Tu te sentiras beaucoup plus motivé","Tu auras une meilleure estime de toi","Tu réussiras plus souvent","Tu auras une mentalité de gagnant"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('EMO-01-FR', 'NOMME TON ÉMOTION', 'Aujourd''hui, chaque fois que tu ressens une émotion FORTE (colère, joie, tristesse, peur...), dis À VOIX HAUTE ce que tu ressens.

Exemples :
• "Je me sens en colère parce que..."
• "Je me sens heureux parce que..."
• "Je me sens triste parce que..."', 'emotions', '{"Anger management","Anxiety","Impulsivity"}', '{"Emotion management","Self-awareness","Communication"}', 30, 'Nommer tes émotions est le PREMIER PAS pour les contrôler. Quand tu dis "Je suis en colère", ta colère devient plus petite. C''est une technique de champion !', 'Si tu nommes tes émotions chaque jour pendant 1 semaine, tu les contrôleras beaucoup mieux et tu te sentiras plus calme. Comprendre = contrôler !', '{"Tu contrôleras mieux tes émotions","Tu te sentiras plus calme","Les gens te comprendront mieux","Tu seras moins submergé par les émotions"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('EMO-02-FR', 'RESPIRE 5 FOIS', 'Aujourd''hui, quand tu sens la colère ou le stress monter, ARRÊTE-TOI et respire PROFONDÉMENT 5 fois. Compte dans ta tête.

Technique :
• Inspire par le nez (5 secondes)
• Retiens (2 secondes)
• Expire par la bouche (5 secondes)
• Répète 5 fois', 'emotions', '{"Anger management","Anxiety","Stress"}', '{"Emotion management","Self-control","Calm"}', 30, 'La respiration profonde est un SUPER-POUVOIR. Elle dit à ton cerveau "C''est bon, calme-toi." Les meilleurs athlètes l''utilisent avant de compétitionner. Tu viens d''apprendre une technique de pro !', 'Si tu respires profondément quand tu es stressé pendant 1 semaine, ça deviendra un réflexe et tu seras beaucoup plus calme. Respirer = contrôler !', '{"Tu seras beaucoup plus calme","Tu contrôleras mieux ta colère","Tu prendras de meilleures décisions","Tu te sentiras plus en paix"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('EMO-03-FR', 'ATTENDS 10 SECONDES', 'Aujourd''hui, quand tu as envie de crier ou frapper, ATTENDS 10 secondes avant de réagir. Compte lentement jusqu''à 10.

Technique :
• Ressens la colère
• Compte jusqu''à 10 lentement
• PUIS décide quoi faire', 'emotions', '{"Anger management","Impulsivity"}', '{"Self-control","Emotion management","Reflection"}', 30, 'Les 10 secondes sont MAGIQUES. Elles laissent ton cerveau penser au lieu de juste réagir. Les gens qui attendent avant de réagir sont FORTS, pas faibles.', 'Si tu attends 10 secondes avant de réagir pendant 1 semaine, tu prendras de bien meilleures décisions et tu auras moins de regrets. Patience = pouvoir !', '{"Tu prendras de meilleures décisions","Tu auras moins de regrets","Les gens respecteront ta maîtrise de soi","Tu auras moins de conflits"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('EMO-04-FR', 'ÉCRIS TES ÉMOTIONS', 'Aujourd''hui, écris sur papier (ou tablette) ce que tu ressens quand tu as une émotion forte. Écris TOUT ce qui te vient en tête.

Exemple :
• "Je suis en colère parce que Lucas a pris mon..."
• "Je suis triste parce que..."', 'emotions', '{"Anger management","Anxiety","Sadness"}', '{"Emotion management","Self-expression","Writing"}', 30, 'Écrire tes émotions est PUISSANT. Ça les sort de ta tête et elles font moins mal. C''est une technique que les thérapeutes utilisent. Tu deviens un expert !', 'Si tu écris tes émotions pendant 1 semaine, tu te sentiras beaucoup plus léger et tu te comprendras mieux. Écrire = libérer !', '{"Tu te sentiras plus léger","Tu te comprendras mieux","Tes émotions feront moins mal","Tu auras moins d''explosions émotionnelles"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('EMO-05-FR', 'TROUVE LE DÉCLENCHEUR', 'Aujourd''hui, quand tu ressens une émotion forte, demande-toi : "Qu''est-ce qui m''a fait ressentir ça exactement ?"

Exemples :
• "Je suis en colère parce qu''il a dit..."
• "Je suis stressé parce que je dois..."', 'emotions', '{"Anger management","Anxiety"}', '{"Self-awareness","Emotion management","Analysis"}', 30, 'Comprendre CE QUI déclenche tes émotions est LA CLÉ. Quand tu sais, tu peux te préparer ou l''éviter. C''est devenir un expert de toi-même !', 'Si tu identifies tes déclencheurs pendant 1 semaine, tu anticiperas tes émotions et tu les contrôleras avant qu''elles explosent. Connaissance = pouvoir !', '{"Tu anticiperas tes émotions","Tu les contrôleras mieux","Tu te connaîtras mieux","Tu auras moins de surprises émotionnelles"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('EMO-06-FR', 'PARLE DE TES ÉMOTIONS', 'Aujourd''hui, parle à quelqu''un de confiance (parent, ami) de ce que tu ressens. Sans avoir honte.

Exemple :
• "Je me sens triste parce que..."
• "Je suis stressé par..."', 'emotions', '{"Anxiety","Sadness","Isolation"}', '{"Communication","Emotion management","Trust"}', 30, 'Parler de ses émotions, c''est COURAGEUX. Quand tu partages, tu te sens plus léger et les gens peuvent t''aider. Les gens forts parlent de ce qu''ils ressentent !', 'Si tu parles de tes émotions pendant 1 semaine, tu te sentiras beaucoup moins seul et les gens te comprendront mieux. Partager = alléger !', '{"Tu te sentiras moins seul","Les gens te comprendront mieux","Tu recevras de l''aide et du soutien","Tu te sentiras plus léger"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('EMO-07-FR', 'FAIS QUELQUE CHOSE QUI TE CALME', 'Aujourd''hui, quand tu te sens stressé ou triste, fais une activité qui te CALME (dessiner, écouter de la musique, jouer, sortir dehors...).

Exemples :
• Dessine
• Écoute ta musique préférée
• Joue à {favorite_game}
• Sors dehors', 'emotions', '{"Anxiety","Stress","Sadness"}', '{"Emotion management","Self-care","Coping strategies"}', 30, 'Avoir des activités qui te calment est ESSENTIEL. C''est ta trousse de premiers secours émotionnels. Tu viens de découvrir ton outil personnel pour te sentir mieux !', 'Si tu utilises tes activités calmantes pendant 1 semaine, tu auras des outils puissants pour te sentir mieux à tout moment. Soin de soi = force !', '{"Tu auras des outils pour te sentir mieux","Tu seras moins submergé par les émotions","Tu te sentiras plus calme plus souvent","Tu sauras prendre soin de toi"}', '{"{favorite_game}"}', 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('EMO-08-FR', 'DIS QUELQUE CHOSE DE POSITIF', 'Aujourd''hui, quand tu ressens des émotions négatives, dis À VOIX HAUTE 3 choses POSITIVES sur toi ou sur ta journée.

Exemples :
• "Je suis bon en..."
• "Aujourd''hui j''ai réussi à..."
• "J''aime mon..."', 'emotions', '{"Sadness","Anxiety","Low self-esteem"}', '{"Positive mindset","Self-esteem","Resilience"}', 30, 'Les mots positifs changent ton HUMEUR. Quand tu dis des choses positives, ton cerveau les croit et tu te sens mieux. C''est une technique scientifiquement prouvée !', 'Si tu dis des choses positives chaque jour pendant 1 semaine, tu deviendras beaucoup plus optimiste et heureux. Positivité = magnétique !', '{"Tu seras plus optimiste","Tu te sentiras plus heureux","Tu attireras plus de positivité","Tu rebondiras plus vite"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('EMO-09-FR', 'ACCEPTE TON ÉMOTION', 'Aujourd''hui, quand tu ressens une émotion (même négative), dis-toi : "C''est OK de ressentir ça. C''est normal."

Exemples :
• "C''est OK d''être triste"
• "C''est normal d''être en colère"
• "J''ai le droit de ressentir ça"', 'emotions', '{"Anxiety","Guilt","Self-judgment"}', '{"Self-acceptance","Emotion management","Compassion"}', 30, 'TOUTES les émotions sont VALIDES. Tu as le droit de ressentir ce que tu ressens. Quand tu acceptes tes émotions, elles font moins mal. L''acceptation de soi est un super-pouvoir !', 'Si tu acceptes tes émotions pendant 1 semaine, tu te sentiras beaucoup plus libre et moins coupable. Acceptation = paix !', '{"Tu te sentiras moins coupable","Tes émotions feront moins mal","Tu seras plus gentil avec toi-même","Tu te sentiras plus libre"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('EMO-10-FR', 'SOURIS À TOI-MÊME', 'Aujourd''hui, quand tu te sens triste ou stressé, regarde-toi dans le miroir et SOURIS pendant 30 secondes. Même si c''est forcé !', 'emotions', '{"Sadness","Stress","Low mood"}', '{"Positive mindset","Self-care","Mood regulation"}', 30, 'Sourire (même forcé) dit à ton cerveau "Je suis heureux !" et ton cerveau y CROIT. Ça s''appelle le feedback facial. Les champions l''utilisent !', 'Si tu souris à toi-même pendant 1 semaine, tu te sentiras plus heureux et plus positif. Ton sourire est un outil puissant !', '{"Tu te sentiras plus heureux","Tu seras plus positif","Tu auras de meilleures journées","Tu seras moins affecté par le stress"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('ORG-01-FR', 'PLANIFIE TA JOURNÉE', 'Aujourd''hui, écris sur papier (ou tablette) 3 CHOSES que tu veux faire aujourd''hui. Par ordre de priorité.

Exemple :
1. Finir les devoirs
2. Jouer à {favorite_game}
3. Appeler {best_friend}', 'organization', '{"Procrastination","Disorganization"}', '{"Organization","Planning","Time management"}', 30, 'Planifier sa journée, c''est ce que font les gens À SUCCÈS. Quand tu écris ce que tu veux faire, tu fais 3X plus de choses. Planifier = pouvoir !', 'Si tu planifies ta journée pendant 1 semaine, tu accompliras beaucoup plus et tu te sentiras plus fier. Organisation = efficacité !', '{"Tu accompliras beaucoup plus","Tu te sentiras plus fier","Tu perdras moins de temps","Tu seras plus efficace"}', '{"{favorite_game}","{best_friend}"}', 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('ORG-02-FR', 'RANGE PENDANT 10 MINUTES', 'Aujourd''hui, range ta chambre (ou ton espace) pendant EXACTEMENT 10 minutes. Mets un minuteur et GO !

Quoi ranger :
• Jouets/jeux
• Vêtements
• Affaires d''école
• Bureau', 'organization', '{"Disorganization","Procrastination"}', '{"Organization","Discipline","Environment"}', 30, 'Un espace rangé = un esprit rangé. Quand tu ranges, tu te sens mieux et tu travailles mieux. 10 minutes par jour = une chambre propre tout le temps !', 'Si tu ranges 10 minutes par jour pendant 1 semaine, ta chambre sera toujours propre et tu te sentiras beaucoup mieux. Ordre = calme !', '{"Tu auras une chambre plus propre","Tu te sentiras plus calme","Tu trouveras les choses plus facilement","Tu travailleras mieux"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('ORG-03-FR', 'PRÉPARE TON SAC', 'Aujourd''hui, prépare ton sac d''école (ou d''activité) LA VEILLE AU SOIR. Vérifie que tu as tout.

Checklist :
• Devoirs
• Livres
• Trousse
• Goûter', 'organization', '{"Disorganization","Stress"}', '{"Organization","Anticipation","Preparation"}', 30, 'Préparer la veille = un matin sans stress. Tu n''oublies rien et tu commences la journée FORT. C''est une habitude de champion !', 'Si tu prépares ton sac la veille pendant 1 semaine, tes matins seront beaucoup plus calmes et tu n''oublieras rien. Préparation = paix !', '{"Tu auras des matins plus calmes","Tu n''oublieras rien","Tu seras moins stressé","Tu commenceras la journée mieux"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('ORG-04-FR', 'UNE TÂCHE À LA FOIS', 'Aujourd''hui, quand tu fais quelque chose, concentre-toi sur UNE CHOSE à la fois. Pas de distractions.

Exemples :
• Devoirs → SEULEMENT devoirs
• Jouer → SEULEMENT jouer
• Manger → SEULEMENT manger', 'organization', '{"Concentration difficulty","Procrastination"}', '{"Focus","Concentration","Efficiency"}', 30, 'Faire UNE chose à la fois te rend 10X plus efficace. Ton cerveau fonctionne mieux quand il se concentre. Le multitâche est un mythe !', 'Si tu te concentres sur une chose à la fois pendant 1 semaine, tu accompliras beaucoup plus en moins de temps. Focus = super-pouvoir !', '{"Tu seras beaucoup plus efficace","Tu accompliras plus en moins de temps","Tu feras moins d''erreurs","Tu profiteras plus de ce que tu fais"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('ORG-05-FR', 'FIXE UNE LIMITE DE TEMPS', 'Aujourd''hui, quand tu fais une activité (jouer, devoirs, écrans...), fixe une LIMITE DE TEMPS avant de commencer.

Exemples :
• "Je joue pendant 30 minutes"
• "Je fais mes devoirs pendant 20 minutes"
• Utilise un minuteur !', 'organization', '{"Screen addiction","Procrastination"}', '{"Time management","Self-discipline","Control"}', 30, 'Fixer des limites, c''est être le PATRON de ton temps. Quand tu fixes un temps, tu le respectes et tu contrôles ta vie. C''est un signe de force !', 'Si tu fixes des limites de temps pendant 1 semaine, tu contrôleras beaucoup mieux ton temps et tu feras tout ce que tu veux. Gestion du temps = liberté !', '{"Tu contrôleras mieux ton temps","Tu feras des choses plus variées","Tu respecteras tes engagements","Tu seras plus équilibré"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('ORG-06-FR', 'FINIS CE QUE TU COMMENCES', 'Aujourd''hui, choisis UNE chose à faire et TERMINE-la complètement avant de commencer autre chose.

Exemples :
• Finis ton dessin
• Termine ton Lego
• Finis tes devoirs', 'organization', '{"Procrastination","Lack of perseverance"}', '{"Perseverance","Accomplishment","Discipline"}', 30, 'Finir ce qu''on commence est une qualité de GAGNANT. Quand tu finis, tu te sens fier et fort. Ceux qui finissent réussissent dans la vie !', 'Si tu finis ce que tu commences pendant 1 semaine, tu te sentiras beaucoup plus fier et tu accompliras plus. Terminer = satisfaction !', '{"Tu te sentiras plus fier","Tu accompliras plus de choses","Tu auras une meilleure autodiscipline","On te verra comme quelqu''un de fiable"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('ORG-07-FR', 'REMETS LES CHOSES À LEUR PLACE', 'Aujourd''hui, CHAQUE FOIS que tu utilises quelque chose, remets-le à sa place immédiatement après l''avoir utilisé.

Exemples :
• Jouets → dans le coffre à jouets
• Vêtements → dans le placard
• Jeu → sur l''étagère', 'organization', '{"Disorganization"}', '{"Organization","Discipline","Habits"}', 30, 'Remettre les choses immédiatement = ne jamais ranger pendant des heures ! C''est la règle des 2 secondes. Fais-le MAINTENANT et c''est fait. Simplicité = génie !', 'Si tu remets les choses immédiatement pendant 1 semaine, ça deviendra automatique et ton espace sera toujours rangé. Bonnes habitudes = vie facile !', '{"Ton espace sera toujours rangé","Tu perdras moins de temps à ranger","Tu trouveras les choses plus facilement","Tu te sentiras plus calme"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('ORG-08-FR', 'FAIS UNE LISTE DE TÂCHES', 'Aujourd''hui, écris une liste de 3-5 choses que tu DOIS faire. Coche-les quand c''est fait.

Format :
□ Chose 1
□ Chose 2
□ Chose 3
✅ Quand c''est fait !', 'organization', '{"Procrastination","Disorganization"}', '{"Organization","Planning","Satisfaction"}', 30, 'Les listes de tâches sont PUISSANTES. Quand tu coches les choses, ton cerveau libère de la dopamine (hormone du bonheur). Organisation = plaisir !', 'Si tu fais des listes de tâches pendant 1 semaine, tu accompliras beaucoup plus et tu te sentiras satisfait. Cocher = gagner !', '{"Tu accompliras beaucoup plus","Tu te sentiras satisfait","Tu n''oublieras rien","Tu seras plus organisé"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SOC-01-FR', 'INCLUS QUELQU''UN', 'Aujourd''hui, invite quelqu''un qui est seul à jouer ou travailler avec toi et ton groupe.

Exemple :
• "Tu veux jouer avec nous ?"
• "Viens nous rejoindre !"', 'social', '{"Empathy","Social difficulty"}', '{"Empathy","Inclusion","Leadership"}', 30, 'Inclure les autres est une qualité de LEADER. Quand tu inclus, tu changes la journée de quelqu''un et tu montres ta grandeur. Les gens n''oublient jamais ceux qui les ont inclus !', 'Si tu inclus les gens pendant 1 semaine, tu te feras plein d''amis et on te verra comme quelqu''un de gentil. Inclusion = impact !', '{"Tu te feras plein d''amis","On te verra comme quelqu''un de gentil","Tu changeras la journée des gens","Tu te sentiras bien"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SOC-02-FR', 'DÉFENDS QUELQU''UN', 'Aujourd''hui, si tu vois quelqu''un se faire embêter ou critiquer, DÉFENDS-le (sans violence).

Exemples :
• "Arrête, c''est pas cool"
• "Laisse-le tranquille"
• "Je trouve pas ça drôle"', 'social', '{"Empathy","Courage"}', '{"Courage","Empathy","Justice"}', 30, 'Défendre les autres, c''est être un HÉROS. Ça prend du courage et les gens n''oublient jamais ceux qui les ont défendus. Tu viens de montrer que tu es fort !', 'Si tu défends les gens pendant 1 semaine, tu seras respecté et admiré. Courage = grandeur !', '{"Tu seras respecté et admiré","Tu créeras des amitiés fortes","On te verra comme quelqu''un de courageux","Tu seras fier de toi"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SOC-03-FR', 'PARTAGE QUELQUE CHOSE', 'Aujourd''hui, partage quelque chose que tu as avec quelqu''un (un goûter, un jouet, ton tour...).

Exemples :
• Partage ton goûter
• Prête un jouet
• Laisse quelqu''un passer en premier', 'social', '{"Egocentrism","Social difficulty"}', '{"Generosity","Empathy","Sharing"}', 30, 'Partager montre que tu penses aux autres. Quand tu partages, tu reçois plus en retour. La générosité attire la générosité !', 'Si tu partages pendant 1 semaine, tu verras les gens partager avec toi aussi. Partager = multiplier !', '{"Les gens partageront avec toi","Tu te feras de meilleurs amis","On te verra comme quelqu''un de généreux","Tu te sentiras bien"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SOC-04-FR', 'ORGANISE UNE ACTIVITÉ DE GROUPE', 'Aujourd''hui, organise une activité avec plusieurs amis (un jeu, un sport, un projet...).

Exemple :
• "Qui veut jouer à cache-cache ?"
• "On construit quelque chose ensemble !"', 'social', '{"Shyness","Leadership"}', '{"Leadership","Organization","Social relationships"}', 30, 'Les organisateurs sont des leaders naturels. Quand tu organises, tu montres de l''initiative et les gens te suivent. Le leadership s''apprend en faisant !', 'Si tu organises des activités pendant 1 semaine, tu deviendras un leader naturel et les gens voudront être dans ton équipe. Initiative = pouvoir !', '{"Tu deviendras un leader naturel","Les gens te suivront","Tu auras plus d''influence","Tu te sentiras confiant"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SOC-05-FR', 'AIDE SANS QU''ON TE LE DEMANDE', 'Aujourd''hui, aide quelqu''un SANS qu''il te le demande (faire une corvée, aider pour un travail, porter quelque chose...).

Exemples :
• Aide à mettre la table
• Aide un camarade de classe
• Porte quelque chose de lourd', 'social', '{"Empathy","Egocentrism"}', '{"Empathy","Generosity","Initiative"}', 30, 'Aider sans qu''on te le demande, c''est être PROACTIF. Tu n''attends pas qu''on te demande, tu vois et tu agis. C''est ce que font les gens géniaux !', 'Si tu aides proactivement pendant 1 semaine, les gens t''aimeront et t''aideront plus. Générosité = réciprocité !', '{"Les gens t''aimeront","Tu recevras plus d''aide","On te verra comme quelqu''un de gentil","Tu te sentiras utile"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SOC-06-FR', 'FAIS LA PAIX', 'Aujourd''hui, si deux amis se disputent, essaie de faire la PAIX entre eux.

Exemple :
• "Allez, vous êtes amis, parlons-en"
• "Je pense qu''il y a un malentendu"', 'social', '{"Empathy","Conflict resolution"}', '{"Mediation","Communication","Empathy"}', 30, 'Les pacificateurs sont RESPECTÉS. Quand tu aides les gens à se réconcilier, tu montres de la maturité et les gens te font confiance. C''est une qualité rare !', 'Si tu fais la paix pendant 1 semaine, on te verra comme quelqu''un de sage et digne de confiance. Médiation = respect !', '{"On te verra comme quelqu''un de sage","Les gens te feront confiance","Tu auras moins de conflits autour de toi","Tu te sentiras utile"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SOC-07-FR', 'SOUVIENS-TOI DE QUELQUE CHOSE SUR QUELQU''UN', 'Aujourd''hui, souviens-toi et mentionne quelque chose de personnel sur quelqu''un (ce qu''il aime, ce qu''il a fait, ce qu''il a dit...).

Exemple :
• "Comment s''est passé ton match ?"
• "Tu as fini ton dessin ?"
• "Comment va ton chien ?"', 'social', '{"Social difficulty","Empathy"}', '{"Empathy","Attention","Social relationships"}', 30, 'Se souvenir des détails sur les gens montre qu''ils COMPTENT pour toi. Les gens adorent quand tu te souviens de choses sur eux. C''est comme ça qu''on construit des amitiés profondes !', 'Si tu te souviens des détails sur les gens pendant 1 semaine, tes amitiés deviendront beaucoup plus profondes. Attention = amour !', '{"Tu auras des amitiés plus profondes","Les gens se sentiront importants","Tu seras apprécié","Tu créeras des liens forts"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SOC-08-FR', 'CRÉE UN GROUPE', 'Aujourd''hui, crée un groupe pour quelque chose (un jeu, un projet, un club...) et invite plusieurs personnes.

Exemple :
• "Formons une équipe Minecraft !"
• "Qui veut créer un club de dessin ?"', 'social', '{"Shyness","Leadership"}', '{"Leadership","Initiative","Social relationships"}', 30, 'Créer des groupes, c''est ce que font les LEADERS. Tu n''attends pas d''être invité, tu crées. C''est comme ça que les meilleures choses commencent !', 'Si tu crées des groupes pendant 1 semaine, tu deviendras un leader reconnu et tu auras plein d''amis. Création = leadership !', '{"Tu seras un leader reconnu","Tu auras plein d''amis","Tu auras plus d''influence","Tu créeras des choses"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SOC-09-FR', 'SOURIS À 5 PERSONNES', 'Aujourd''hui, souris sincèrement à 5 personnes différentes que tu croises (camarades, famille, inconnus...).', 'social', '{"Shyness","Social difficulty"}', '{"Social relationships","Positivity","Connection"}', 30, 'Un sourire est PUISSANT. Il change l''humeur des gens et te rend accessible. Les gens adorent ceux qui sourient. C''est gratuit et magique !', 'Si tu souris aux gens pendant 1 semaine, tu verras les gens te sourire en retour et être plus gentils. Sourire = aimant !', '{"Les gens seront plus gentils avec toi","Tu te feras des amis plus facilement","Tu te sentiras plus heureux","Tu illumineras la journée des gens"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SOC-10-FR', 'INVITE QUELQU''UN CHEZ TOI', 'Aujourd''hui, invite {best_friend} ou quelqu''un d''autre à venir chez toi (pour jouer, travailler, manger...).

Exemple :
• "Tu veux venir chez moi samedi ?"
• "Tu veux venir jouer ?"', 'social', '{"Shyness","Social difficulty"}', '{"Social relationships","Initiative","Friendship"}', 30, 'Inviter les gens chez toi est un signe de CONFIANCE. Tu leur ouvres ton monde et ça crée des liens forts. Hospitalité = amitié !', 'Si tu invites les gens chez toi pendant 1 semaine, tes amitiés deviendront beaucoup plus fortes. Ouvrir sa maison = ouvrir son cœur !', '{"Tu auras des amitiés plus fortes","Tu t''amuseras plus","Les gens t''inviteront aussi","Tu te sentiras connecté"}', '{"{best_friend}"}', 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('PROB-01-FR', 'TROUVE 3 SOLUTIONS', 'Aujourd''hui, quand tu as un problème, trouve 3 solutions DIFFÉRENTES avant d''en choisir une.

Format exemple :
• Solution 1: ...
• Solution 2: ...
• Solution 3: ...', 'problem_solving', '{"Impulsivity","Lack of critical thinking"}', '{"Problem-solving","Critical thinking","Creativity"}', 30, 'Les gens intelligents trouvent PLUSIEURS solutions. Quand tu cherches 3 options, tu découvres souvent la meilleure solution que tu n''aurais jamais trouvée en pensant juste à une. C''est de la créativité !', 'Si tu cherches 3 solutions pour chaque problème pendant 1 semaine, tu deviendras un expert en résolution de problèmes. Options multiples = intelligence !', '{"Tu résoudras les problèmes plus facilement","Tu deviendras plus créatif","Les gens te demanderont conseil","Tu prendras de meilleures décisions"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('PROB-02-FR', 'DEMANDE CONSEIL', 'Aujourd''hui, quand tu as un problème difficile, demande conseil à quelqu''un (parent, prof, ami plus âgé...).

Exemple :
• "J''ai un problème avec... Tu as des idées ?"
• "Comment tu ferais toi ?"', 'problem_solving', '{"Isolation","Lack of social skills"}', '{"Problem-solving","Communication","Humility"}', 30, 'Demander conseil est INTELLIGENT ! Les gens qui réussissent demandent toujours des conseils. Tu profites de l''expérience des autres au lieu de refaire leurs erreurs. C''est malin !', 'Si tu demandes conseil quand tu as des problèmes pendant 1 semaine, tu trouveras des solutions plus vite et tu apprendras énormément. Sagesse = demander !', '{"Tu trouveras des solutions plus vite","Tu apprendras de l''expérience des autres","Les gens t''apprécieront pour ton humilité","Tu éviteras beaucoup d''erreurs"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('PROB-03-FR', 'DÉCOMPOSE LE PROBLÈME', 'Aujourd''hui, si tu as un gros problème, décompose-le en petits morceaux plus faciles.

Exemple :
Gros problème : "Je dois ranger toute ma chambre"
→ Petit 1: Ranger le lit
→ Petit 2: Ranger le bureau
→ Petit 3: Ranger par terre', 'problem_solving', '{"Overwhelm","Procrastination"}', '{"Problem-solving","Organization","Strategy"}', 30, 'Les gros problèmes deviennent FACILES quand tu les divises ! C''est ce que font les gens qui réussissent. Chaque petit morceau est simple, et à la fin tout est fait. Diviser = conquérir !', 'Si tu décomposes tes problèmes pendant 1 semaine, tu verras que rien n''est vraiment trop difficile. Stratégie = succès !', '{"Tu ne seras plus submergé par les gros problèmes","Tu accompliras plus de choses","Tu te sentiras plus capable","Tu développeras une pensée stratégique"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('PROB-04-FR', 'ESSAIE UNE AUTRE FAÇON', 'Aujourd''hui, si quelque chose ne marche pas, essaie d''une façon DIFFÉRENTE au lieu d''abandonner.

Exemple :
• Ça marche pas comme ça → Essaie autrement
• Toujours pas → Encore autrement
• Continue jusqu''à trouver !', 'problem_solving', '{"Frustration","Lack of perseverance"}', '{"Perseverance","Creativity","Problem-solving"}', 30, 'La persévérance avec FLEXIBILITÉ, c''est la clé ! Faire la même chose encore et encore = folie. Essayer différemment à chaque fois = génie. Tu viens de devenir un scientifique !', 'Si tu essaies différentes façons au lieu d''abandonner pendant 1 semaine, tu réussiras beaucoup plus de choses. Adaptabilité = réussite !', '{"Tu abandonneras moins","Tu trouveras plus de solutions","Tu deviendras plus créatif","Tu réussiras plus souvent"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('PROB-05-FR', 'APPRENDS DE TES ERREURS', 'Aujourd''hui, quand tu fais une erreur, demande-toi : "Qu''est-ce que j''ai appris ? Comment faire mieux la prochaine fois ?"

Exemples :
• "J''ai perdu parce que... La prochaine fois je vais..."
• "J''ai raté parce que... Maintenant je sais que..."', 'problem_solving', '{"Fear of failure","Low self-esteem"}', '{"Growth mindset","Learning","Resilience"}', 30, 'Les erreurs sont des CADEAUX ! Chaque erreur t''enseigne quelque chose. Les gens qui réussissent font plus d''erreurs que les autres, ils apprennent juste plus vite. Erreur = leçon !', 'Si tu apprends de tes erreurs pendant 1 semaine, tu progresseras super vite et tu auras moins peur d''essayer. Échec = apprentissage !', '{"Tu progresseras beaucoup plus vite","Tu auras moins peur des erreurs","Tu deviendras plus intelligent","Tu développeras un esprit de croissance"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('PROB-06-FR', 'UTILISE LES RESSOURCES DISPONIBLES', 'Aujourd''hui, quand tu as un problème, utilise TOUTES les ressources disponibles (internet, livres, personnes, apps...).

Exemples :
• Cherche sur YouTube
• Demande à un adulte
• Regarde dans un livre
• Utilise une app', 'problem_solving', '{"Lack of resourcefulness"}', '{"Resourcefulness","Research","Independence"}', 30, 'Les ressources sont PARTOUT. Les gens intelligents utilisent tous les outils disponibles. Tu vis à une époque où tu peux tout apprendre. Utilise-le !', 'Si tu utilises toutes les ressources pendant 1 semaine, tu résoudras les problèmes beaucoup plus vite et tu deviendras super débrouillard. Ressources = pouvoir !', '{"Tu résoudras les problèmes plus vite","Tu seras plus indépendant","Tu apprendras plus","On te verra comme quelqu''un de débrouillard"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('PROB-07-FR', 'TESTE TA SOLUTION', 'Aujourd''hui, quand tu penses avoir une solution, TESTE-la d''abord en petit avant de tout faire.

Exemple :
• Tu penses que X va marcher → Essaie juste un peu
• Si ça marche → Continue !
• Si ça marche pas → Change avant de perdre du temps', 'problem_solving', '{"Impulsivity","Lack of planning"}', '{"Testing","Strategy","Efficiency"}', 30, 'Tester avant de tout faire, c''est MALIN ! Tu évites de perdre du temps et de l''énergie si ça marche pas. Les scientifiques testent toujours. Test = intelligence !', 'Si tu testes tes solutions pendant 1 semaine, tu éviteras beaucoup d''erreurs et tu seras beaucoup plus efficace. Tester = économiser !', '{"Tu éviteras beaucoup d''erreurs","Tu seras plus efficace","Tu perdras moins de temps","Tu deviendras plus stratégique"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('PROB-08-FR', 'RESTE CALME', 'Aujourd''hui, quand tu as un problème, respire profondément 3 fois AVANT de réagir ou décider.

Technique :
1. Problème apparaît
2. Respire 3 fois profondément  
3. PUIS pense à la solution', 'problem_solving', '{"Impulsivity","Anxiety","Panic"}', '{"Calm","Self-control","Clear thinking"}', 30, 'Le calme est un SUPER-POUVOIR pour résoudre les problèmes. Quand tu paniques, ton cerveau ne pense pas bien. Quand tu es calme, les solutions viennent facilement. Calme = clarté !', 'Si tu restes calme face aux problèmes pendant 1 semaine, tu les résoudras beaucoup mieux et tu seras moins stressé. Respirer = résoudre !', '{"Tu résoudras mieux les problèmes","Tu seras moins stressé","Tu prendras de meilleures décisions","Les gens t''admireront pour ton calme"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SCREEN-01-FR', 'PAS D''ÉCRANS 1H AVANT LE COUCHER', 'Aujourd''hui, éteins {addiction_type} et TOUS les écrans 1 HEURE avant d''aller te coucher.

Quoi faire à la place :
• Lire
• Parler avec ta famille
• Dessiner
• Préparer le lendemain', 'screens', '{"Screen addiction","Sleep problems"}', '{"Digital hygiene","Sleep quality","Self-control"}', 30, 'La lumière bleue des écrans DÉTRUIT ton sommeil. 1 heure avant le lit = sommeil de qualité. Sommeil de qualité = meilleure journée demain !', 'Si tu arrêtes les écrans 1 heure avant le coucher pendant 1 semaine, tu dormiras beaucoup mieux et tu auras plus d''énergie. Sommeil = performance !', '{"Tu dormiras beaucoup mieux","Tu auras plus d''énergie","Tu te réveilleras plus facilement","Tu seras plus concentré dans la journée"}', '{"{addiction_type}"}', 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SCREEN-02-FR', 'PAS DE {addiction_detail} AUJOURD''HUI', 'Aujourd''hui, ne joue PAS DU TOUT à {addiction_detail}. Fais autre chose à la place !

Alternatives :
• Joue à un jeu différent
• Sors dehors
• Joue avec {best_friend}
• Fais {favorite_activity}', 'screens', '{"Screen addiction","Video game addiction"}', '{"Self-control","Balance","Alternatives"}', 30, 'Casser une habitude pendant 1 jour montre que tu es PLUS FORT que le jeu. Tu le contrôles, pas l''inverse. Ça c''est la liberté !', 'Si tu prends des pauses de {addiction_detail} régulièrement, tu en profiteras PLUS quand tu joueras et tu auras une vie plus équilibrée. Contrôle = liberté !', '{"Tu seras plus équilibré","Tu profiteras plus quand tu joueras","Tu découvriras d''autres activités","Tu auras plus de contrôle"}', '{"{addiction_detail}","{best_friend}","{favorite_activity}"}', 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SCREEN-03-FR', 'MAXIMUM 2H D''ÉCRANS', 'Aujourd''hui, limite {addiction_type} et ton temps d''écran TOTAL à 2 HEURES maximum.

Technique :
• Note l''heure de début
• Note l''heure de fin
• Total = max 2h', 'screens', '{"Screen addiction","Excessive usage"}', '{"Self-control","Time management","Balance"}', 30, 'Fixer des limites, c''est être le PATRON de ton temps. 2 heures par jour = 14 heures par semaine pour les écrans + 100+ heures pour tout le reste !', 'Si tu limites les écrans à 2 heures pendant 1 semaine, tu accompliras TELLEMENT plus et tu te sentiras plus équilibré. Limites = liberté !', '{"Tu accompliras beaucoup plus","Tu te sentiras plus équilibré","Tu auras des activités plus variées","Tu auras un meilleur contrôle"}', '{"{addiction_type}"}', 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SCREEN-04-FR', 'REPAS SANS ÉCRAN', 'Aujourd''hui, mange AU MOINS un repas avec ZÉRO écran (pas de téléphone, pas de TV, pas de tablette).

À la place :
• Parle avec ta famille
• Regarde les gens
• Profite de ta nourriture
• Sois présent', 'screens', '{"Screen addiction","Mindless eating"}', '{"Presence","Family bonds","Mindfulness"}', 30, 'Manger avec des écrans te rend ABSENT. Quand tu manges sans écrans, tu profites plus et tu te connectes aux gens. Présence = vie !', 'Si tu manges sans écrans pendant 1 semaine, tes liens familiaux seront plus forts et tu profiteras plus des repas. Présence = connexion !', '{"Liens familiaux plus forts","Tu profiteras plus des repas","Meilleures conversations","Tu seras plus présent"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SCREEN-05-FR', 'SUPPRIME UNE APP', 'Aujourd''hui, supprime (ou cache) UNE app de {addiction_type} qui te fait perdre du temps.

Critères :
• Quelle app tu utilises le PLUS ?
• Laquelle t''apporte le MOINS ?
• Supprime-la pendant 1 semaine !', 'screens', '{"Screen addiction","Time wasting"}', '{"Self-control","Digital minimalism","Courage"}', 30, 'Supprimer une app tentante, c''est être FORT. Tu choisis ce qui est bon pour toi plutôt que ce qui est facile. Ça c''est la maturité !', 'Si tu supprimes les apps qui font perdre du temps pendant 1 semaine, tu verras combien de temps tu gagnes et comme tu te sens mieux. Moins = plus !', '{"Tu auras beaucoup plus de temps","Tu seras plus productif","Tu te sentiras plus en contrôle","Tu feras des choses plus intéressantes"}', '{"{addiction_type}"}', 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SCREEN-06-FR', 'TEMPS DEHORS', 'Aujourd''hui, passe AU MOINS 1 heure dehors SANS écrans.

Idées :
• Joue au parc
• Fais du vélo
• Marche
• Sport', 'screens', '{"Screen addiction","Sedentary lifestyle"}', '{"Physical activity","Nature","Balance"}', 30, 'La nature RECHARGE ton cerveau. 1 heure dehors = meilleure humeur, meilleure santé, meilleures idées. Les humains ont besoin de nature !', 'Si tu passes 1 heure dehors chaque jour pendant 1 semaine, tu te sentiras beaucoup plus heureux et en meilleure santé. Nature = médecine !', '{"Tu te sentiras plus heureux","Tu seras en meilleure santé","Tu auras plus d''énergie","Tu dormiras mieux"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SCREEN-07-FR', 'REMPLACE L''ÉCRAN PAR UNE ACTIVITÉ', 'Aujourd''hui, quand tu veux utiliser des écrans, fais une AUTRE activité d''abord pendant 15 minutes. Puis décide si tu veux toujours les écrans.

Alternatives :
• Lire
• Dessiner
• Jouer
• Construire quelque chose', 'screens', '{"Screen addiction","Automatic behavior"}', '{"Alternatives","Creativity","Choice"}', 30, 'Souvent tu prends les écrans par HABITUDE, pas par réel désir. Quand tu fais autre chose d''abord, tu réalises que tu n''as pas toujours besoin d''écrans !', 'Si tu essaies des alternatives avant les écrans pendant 1 semaine, tu découvriras que tu aimes d''autres choses PLUS. Variété = richesse !', '{"Tu découvriras d''autres activités que tu adores","Tu utiliseras moins les écrans","Tu seras plus créatif","Tu auras plus de variété"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SCREEN-08-FR', 'MINUTEUR D''ÉCRAN', 'Aujourd''hui, mets un minuteur AVANT d''utiliser les écrans. Quand ça sonne, ARRÊTE immédiatement !

Technique :
• Décide de la durée (ex: 30 min)
• Mets le minuteur
• Quand ça sonne → STOP', 'screens', '{"Screen addiction","Time loss"}', '{"Self-discipline","Time management","Control"}', 30, 'Utiliser un minuteur te rend CONSCIENT du temps. Tu décides avant, pas après. Ça c''est prendre le contrôle !', 'Si tu utilises des minuteurs pendant 1 semaine, tu contrôleras beaucoup mieux ton temps d''écran. Conscience = contrôle !', '{"Tu contrôleras mieux ton temps","Tu respecteras tes limites","Tu seras plus discipliné","Tu feras des choses plus variées"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SCREEN-09-FR', 'PAS D''ÉCRANS LE MATIN', 'Aujourd''hui, n''utilise PAS {addiction_type} ni d''écrans pendant la PREMIÈRE HEURE après le réveil.

Routine matinale :
• Se lever
• Se préparer
• Petit déjeuner
• Préparer la journée
• PUIS écrans si tu veux', 'screens', '{"Screen addiction","Phone first thing"}', '{"Morning routine","Productivity","Control"}', 30, 'Commencer la journée avec les écrans PROGRAMME ton cerveau pour la distraction. Commencer sans = journée productive. Matin = élan !', 'Si tu sautes les écrans le matin pendant 1 semaine, tes journées seront beaucoup plus productives. Matin = ton de la journée !', '{"Tu seras plus productif","Tu auras de meilleurs matins","Tu seras plus concentré","Tu te sentiras plus en contrôle"}', '{"{addiction_type}"}', 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SCREEN-10-FR', 'COMPTE TES DÉVERROUILLAGES', 'Aujourd''hui, chaque fois que tu déverrouilles ton téléphone, fais une marque sur papier. Compte à la fin !

Format :
| | | | | | ...
Total = ?', 'screens', '{"Screen addiction","Unconscious usage"}', '{"Awareness","Tracking","Consciousness"}', 30, 'Compter te rend CONSCIENT. La plupart des gens déverrouillent 100+ fois par jour sans s''en rendre compte ! La conscience est la première étape du changement !', 'Si tu traces ton utilisation du téléphone pendant 1 semaine, tu deviendras beaucoup plus conscient et tu l''utiliseras moins. Conscience = changement !', '{"Tu seras plus conscient","Tu utiliseras moins le téléphone","Tu seras plus intentionnel","Tu auras plus de contrôle"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SCREEN-11-FR', 'MODE NIVEAUX DE GRIS', 'Aujourd''hui, mets ton téléphone en mode NIVEAUX DE GRIS (noir et blanc). Utilise-le toute la journée comme ça !

Comment :
• iPhone : Réglages > Accessibilité > Affichage
• Android : Paramètres > Accessibilité > Couleur', 'screens', '{"Screen addiction","App appeal"}', '{"Digital minimalism","Less addiction","Awareness"}', 30, 'Les couleurs rendent les apps ADDICTIVES. En niveaux de gris, elles sont ennuyeuses et tu les utilises moins. C''est un hack de cerveau !', 'Si tu utilises les niveaux de gris pendant 1 semaine, tu utiliseras ton téléphone beaucoup moins sans effort. Ennuyeux = liberté !', '{"Tu utiliseras beaucoup moins ton téléphone","Les apps seront moins tentantes","Tu te sentiras plus libre","Tu seras moins accro"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SCREEN-12-FR', 'TÉLÉPHONE DANS UNE AUTRE PIÈCE', 'Aujourd''hui, quand tu fais tes devoirs ou que tu lis, mets ton téléphone dans une AUTRE PIÈCE. Pas juste silencieux, LOIN !', 'screens', '{"Screen addiction","Distraction","Temptation"}', '{"Focus","Self-control","Productivity"}', 30, 'Même voir ton téléphone DISTRAIT ton cerveau. Dans une autre pièce = 10X meilleure concentration. Distance = pouvoir !', 'Si tu te sépares de ton téléphone pendant le travail pendant 1 semaine, ta productivité va exploser. Distance = focus !', '{"Tu seras 10X plus concentré","Tu travailleras beaucoup plus vite","Tu seras moins tenté","Tu accompliras plus"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SCREEN-13-FR', 'PAS DE LECTURE AUTOMATIQUE', 'Aujourd''hui, désactive la LECTURE AUTOMATIQUE sur YouTube/Netflix. CHOISIS consciemment quoi regarder ensuite !

Paramètres :
• YouTube : Paramètres > Lecture automatique
• Netflix : Paramètres du compte > Lecture', 'screens', '{"Screen addiction","Binge watching"}', '{"Conscious choice","Control","Intention"}', 30, 'La lecture automatique te PIÈGE. Tu regardes 10 vidéos au lieu d''1 ! Quand tu choisis, tu reprends le contrôle. Choix = liberté !', 'Si tu désactives la lecture automatique pendant 1 semaine, tu regarderas beaucoup moins et choisiras mieux. Intention = contrôle !', '{"Tu regarderas beaucoup moins","Tu choisiras du meilleur contenu","Tu auras plus de temps","Tu seras plus en contrôle"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SCREEN-14-FR', 'NOTIFICATIONS OFF', 'Aujourd''hui, désactive TOUTES les notifications de {addiction_type} et autres apps non essentielles.

Garde seulement :
• Messages/SMS
• Appels
• Alarmes', 'screens', '{"Screen addiction","Constant interruptions"}', '{"Focus","Peace","Control"}', 30, 'Chaque notification CASSE ta concentration. Sans notifications = paix mentale et focus. Silence = pouvoir !', 'Si tu désactives les notifications pendant 1 semaine, tu seras beaucoup plus concentré et paisible. Silence = productivité !', '{"Tu seras beaucoup plus concentré","Tu auras la paix mentale","Tu seras moins distrait","Tu contrôleras ton attention"}', '{"{addiction_type}"}', 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SCREEN-15-FR', 'JOURNÉE ÉCRAN-FREE', 'Aujourd''hui, passe TOUTE UNE JOURNÉE sans écrans de divertissement (garde juste pour urgences).

Alternatives :
• Lis
• Joue dehors
• Vois {best_friend}
• Fais {favorite_activity}
• Crée quelque chose', 'screens', '{"Screen addiction","Digital dependence"}', '{"Independence","Balance","Real life"}', 30, 'Une journée sans écrans te montre que tu n''en as PAS BESOIN. Tu découvres qu''il y a TELLEMENT à faire ! C''est libérateur !', 'Si tu fais une journée écran-free chaque semaine pendant 1 mois, tu te sentiras tellement plus libre et équilibré. Vraie vie = meilleure vie !', '{"Tu découvriras que tu n''en as pas besoin","Tu te sentiras plus libre","Tu feras plein d''autres activités","Tu seras plus équilibré"}', '{"{best_friend}","{favorite_activity}"}', 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('AI-01-FR', 'POSE UNE QUESTION À L''IA', 'Aujourd''hui, utilise l''IA (ChatGPT, Google Bard, Siri...) pour poser une question sur quelque chose que tu apprends.

Exemples :
• "Explique la photosynthèse simplement"
• "Aide-moi avec ce problème de maths"
• "Donne-moi des idées pour..."', 'digital_ai', '{"Lack of resourcefulness","Fear of technology"}', '{"AI usage","Learning","Resourcefulness"}', 30, 'L''IA est un OUTIL comme une calculatrice. Les gens intelligents utilisent tous les outils disponibles. Utiliser l''IA pour apprendre = être intelligent !', 'Si tu utilises l''IA pour apprendre pendant 1 semaine, tu apprendras beaucoup plus vite. IA = turbo d''apprentissage !', '{"Tu apprendras beaucoup plus vite","Tu trouveras des réponses facilement","Tu seras plus autonome","Tu maîtriseras l''IA"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('AI-02-FR', 'CRÉE AVEC L''IA', 'Aujourd''hui, utilise l''IA pour CRÉER quelque chose (une histoire, une image, une idée de chanson, un concept de jeu...).

Outils :
• ChatGPT pour le texte
• DALL-E/Midjourney pour les images
• N''importe quelle IA créative', 'digital_ai', '{"Lack of creativity"}', '{"AI usage","Creativity","Creation"}', 30, 'L''IA est un PARTENAIRE CRÉATIF. Tu as les idées, l''IA aide à les exécuter. Ensemble = POUVOIR !', 'Si tu crées avec l''IA pendant 1 semaine, tu réaliseras que c''est un outil puissant pour tes idées. IA = amplificateur !', '{"Tu créeras plus de choses","Tu auras de plus grandes idées","Tu maîtriseras les outils IA","Tu seras plus créatif"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('AI-03-FR', 'VÉRIFIE L''IA', 'Aujourd''hui, demande quelque chose à l''IA puis VÉRIFIE la réponse sur une autre source (livre, adulte, Google...).

Processus :
1. Demande à l''IA
2. Obtiens la réponse
3. Vérifie ailleurs
4. Compare', 'digital_ai', '{"Blind trust","Lack of critical thinking"}', '{"Critical thinking","Verification","Media literacy"}', 30, 'L''IA peut faire des ERREURS. Les gens intelligents vérifient. Vérifie toujours les informations importantes. Pensée critique = pouvoir !', 'Si tu vérifies les faits pendant 1 semaine, tu deviendras beaucoup plus critique et intelligent. Vérification = sagesse !', '{"Tu seras plus critique","Tu éviteras les erreurs","Tu seras plus intelligent","Tu feras confiance sagement"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('AI-04-FR', 'APPRENDS À CODER 15 MIN', 'Aujourd''hui, passe 15 minutes à apprendre à coder (Scratch, Python, JavaScript...).

Ressources :
• Scratch.mit.edu
• Code.org
• Tutoriels YouTube', 'digital_ai', '{"Fear of coding"}', '{"Coding","Future skills","Logic"}', 30, 'Le code est le LANGAGE du futur. 15 minutes par jour = expert en 1 an. Commence maintenant = énorme avantage !', 'Si tu apprends le code pendant 1 semaine, tu comprendras comment fonctionne la technologie. Code = super-pouvoir !', '{"Tu comprendras la technologie","Tu créeras des programmes","Tu auras des compétences futures","Tu penseras logiquement"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('AI-05-FR', 'RECHERCHE EFFICACEMENT', 'Aujourd''hui, quand tu cherches sur Google, utilise des techniques AVANCÉES (guillemets, moins, site:...).

Techniques :
• "phrase exacte" → correspondance exacte
• mot -exclure → sans le mot
• site:wikipedia.org → sur un site spécifique', 'digital_ai', '{"Inefficient searching"}', '{"Search skills","Research","Efficiency"}', 30, 'Bien chercher = trouver l''information 10X plus vite. C''est une COMPÉTENCE qui te servira pour toujours. Les maîtres cherchent bien !', 'Si tu cherches efficacement pendant 1 semaine, tu trouveras n''importe quoi super vite. Recherche = pouvoir !', '{"Tu trouveras l''information plus vite","Tu apprendras plus vite","Tu seras plus efficace","Tu seras plus autonome"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('AI-06-FR', 'ENSEIGNE QUELQUE CHOSE À L''IA', 'Aujourd''hui, essaie d''ENSEIGNER quelque chose à l''IA. Explique un concept et demande-lui de le répéter.

Processus :
• Choisis quelque chose que tu connais
• Explique-le à l''IA
• Demande à l''IA de répéter
• Corrige si c''est faux', 'digital_ai', '{"Passive usage"}', '{"Teaching","Understanding","Communication"}', 30, 'Enseigner quelque chose te fait MIEUX comprendre. Même enseigner à l''IA améliore tes connaissances. Enseigner = maîtriser !', 'Si tu pratiques l''enseignement pendant 1 semaine, tu comprendras les choses beaucoup mieux. Enseigner = apprentissage profond !', '{"Tu comprendras mieux","Tu communiqueras mieux","Tu maîtriseras les concepts","Tu penseras plus clairement"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('AI-07-FR', 'VÉRIFIE TON EMPREINTE DIGITALE', 'Aujourd''hui, cherche ton NOM sur Google. Vois ce qui apparaît. Demande à tes parents de t''aider à vérifier ton empreinte digitale.', 'digital_ai', '{"Unawareness","Digital naivety"}', '{"Digital awareness","Privacy","Reputation"}', 30, 'Tout ce que tu postes en ligne reste POUR TOUJOURS. Vérifier ton empreinte = savoir ce que les autres voient. Conscience = protection !', 'Si tu surveilles ton empreinte digitale pendant 1 mois, tu seras beaucoup plus prudent en ligne. Conscience = sécurité !', '{"Tu seras plus prudent en ligne","Tu protégeras ta réputation","Tu seras plus en sécurité","Tu seras plus intelligent en ligne"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('AI-08-FR', 'FORCE DES MOTS DE PASSE', 'Aujourd''hui, vérifie si tes mots de passe sont FORTS (longs, différents pour chaque site, avec chiffres/symboles).

Mot de passe fort :
• 12+ caractères
• Lettres + chiffres + symboles
• Différent pour chaque site
• Utilise un gestionnaire de mots de passe !', 'digital_ai', '{"Security naivety"}', '{"Security","Privacy","Digital hygiene"}', 30, 'Mots de passe faibles = facile à pirater. Mots de passe forts = sécurité. Ça prend 2 minutes à créer, protège pour toujours !', 'Si tu utilises des mots de passe forts partout, tu ne te feras jamais pirater. Sécurité = paix !', '{"Tu seras protégé","Tes comptes seront en sécurité","Tu éviteras le piratage","Tu seras sécurisé"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('AI-09-FR', 'REPÈRE LES FAUSSES NOUVELLES', 'Aujourd''hui, quand tu vois une information en ligne, demande-toi : "Est-ce vrai ? Qui le dit ? Quelle est la source ?"

Checklist :
• ✅ Qui l''a écrit ?
• ✅ Quelle est la source ?
• ✅ Est-ce que ça semble exagéré ?
• ✅ Puis-je vérifier ailleurs ?', 'digital_ai', '{"Blind trust","Lack of critical thinking"}', '{"Critical thinking","Media literacy","Wisdom"}', 30, 'Internet est plein de MENSONGES. Les gens intelligents vérifient. Demande toujours : "Est-ce vraiment vrai ?" Pensée critique = pouvoir !', 'Si tu vérifies les informations pendant 1 semaine, tu deviendras beaucoup plus difficile à tromper. Sagesse = vérification !', '{"Tu seras plus difficile à tromper","Tu seras plus intelligent","Tu éviteras de propager des mensonges","Tu seras plus sage"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('AI-10-FR', 'PARAMÈTRES DE CONFIDENTIALITÉ', 'Aujourd''hui, vérifie tes paramètres de confidentialité sur UNE app/réseau (Instagram, TikTok, Snapchat...). Rends-le plus privé !

Vérifie :
• Qui peut voir tes posts ?
• Qui peut t''envoyer des messages ?
• Quelles infos sont publiques ?', 'digital_ai', '{"Privacy naivety"}', '{"Privacy","Security","Awareness"}', 30, 'Les paramètres par défaut ne sont généralement PAS PRIVÉS. Vérifier les paramètres = te protéger. Vie privée = sécurité !', 'Si tu vérifies tous les paramètres de confidentialité, tu seras beaucoup plus en sécurité en ligne. Vie privée = protection !', '{"Tu seras plus en sécurité en ligne","Moins d''étrangers te verront","Tu auras plus de contrôle","Tu seras protégé"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('AI-11-FR', 'CRÉE QUELQUE CHOSE DE DIGITAL', 'Aujourd''hui, crée quelque chose de digital (une vidéo, un montage, un dessin, un site web...).

Outils :
• Canva
• iMovie/CapCut
• Scratch
• N''importe quel outil de création', 'digital_ai', '{"Passive consumption"}', '{"Creation","Digital skills","Creativity"}', 30, 'CRÉER est 10X mieux que consommer. Quand tu crées, tu apprends et tu grandis. Les créateurs dominent le monde digital !', 'Si tu crées du contenu digital pendant 1 semaine, tu développeras des compétences précieuses. Création = valeur !', '{"Tu auras des compétences précieuses","Tu seras plus créatif","Tu comprendras mieux la technologie","Tu créeras de la valeur"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('AI-12-FR', 'RACCOURCIS CLAVIER', 'Aujourd''hui, apprends et utilise 3 raccourcis clavier sur ton ordinateur.

Essentiels :
• Ctrl/Cmd + C = Copier
• Ctrl/Cmd + V = Coller
• Ctrl/Cmd + Z = Annuler', 'digital_ai', '{"Inefficiency"}', '{"Efficiency","Productivity","Tech skills"}', 30, 'Les raccourcis te rendent 10X PLUS RAPIDE sur ordinateur. Les pros utilisent des raccourcis pour tout. Vitesse = pouvoir !', 'Si tu utilises les raccourcis pendant 1 semaine, ils deviendront automatiques et tu seras super rapide. Efficacité = maîtrise !', '{"Tu seras 10X plus rapide","Tu seras plus efficace","Tu auras l''air d''un pro","Tu économiseras des heures"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('AI-13-FR', 'EXPLIQUE CE QUE L''IA NE PEUT PAS FAIRE', 'Aujourd''hui, réfléchis et écris : Quelle est UNE chose que l''IA ne peut pas faire mais que TOI tu peux ?

Exemples :
• Ressentir des émotions
• Câliner
• Avoir de l''empathie réelle
• Jouer avec {best_friend}', 'digital_ai', '{"Over-reliance on AI"}', '{"Critical thinking","Human value","Self-awareness"}', 30, 'L''IA est puissante mais tu es UNIQUE. Tu as des choses que l''IA n''aura jamais. Humanité = irremplaçable !', 'Si tu te rappelles ce qui te rend humain chaque jour, tu utiliseras l''IA avec sagesse. Humanité > IA !', '{"Tu utiliseras l''IA sagement","Tu valoriseras ton humanité","Tu ne dépendras pas trop de l''IA","Tu seras équilibré"}', '{"{best_friend}"}', 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('AI-14-FR', 'ENSEIGNE QUELQUE CHOSE SANS ÉCRAN', 'Aujourd''hui, apprends quelque chose de NOUVEAU mais utilise un LIVRE, un humain, ou l''expérience réelle - PAS d''écrans !', 'digital_ai', '{"Screen dependence"}', '{"Traditional learning","Balance","Resourcefulness"}', 30, 'Les écrans sont utiles mais pas tout ! Livres, humains, expériences = aussi puissants. Variété = richesse !', 'Si tu apprends sans écrans parfois, tu développeras plus de façons d''apprendre. Diversité = force !', '{"Tu auras plus de façons d''apprendre","Tu seras moins dépendant des écrans","Tu connecteras mieux avec les gens","Tu seras plus équilibré"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('AI-15-FR', 'ORGANISE TES FICHIERS', 'Aujourd''hui, organise UN dossier sur ton ordinateur/tablette (devoirs, photos, téléchargements...).

Technique :
• Crée des dossiers clairs
• Renomme les fichiers
• Supprime l''inutile', 'digital_ai', '{"Digital mess"}', '{"Organization","Digital hygiene","Efficiency"}', 30, 'Organisation digitale = trouver tout RAPIDEMENT. 10 minutes d''organisation = économiser des heures de recherche !', 'Si tu organises tes fichiers pendant 1 semaine, tu seras beaucoup plus efficace. Organisation = efficacité !', '{"Tu trouveras tout rapidement","Tu seras moins stressé","Tu seras plus efficace","Tu auras plus de contrôle"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('FAM-01-FR', 'AIDE À LA MAISON', 'Aujourd''hui, aide à la maison SANS qu''on te le demande (vaisselle, rangement, table, corvées...).

Exemples :
• Mets/débarrasse la table
• Fais la vaisselle
• Range ta chambre
• Sors les poubelles', 'family', '{"Egocentrism","Lack of contribution"}', '{"Responsibility","Contribution","Family bonds"}', 30, 'Aider sans qu''on te le demande montre de la MATURITÉ. Ta famille t''appréciera et t''aimera plus. Contribution = amour !', 'Si tu aides de façon proactive pendant 1 semaine, ta famille sera plus heureuse et tu te sentiras valorisé. Aider = appartenance !', '{"Ta famille t''aimera plus","Tu te sentiras valorisé","Tu seras plus mature","La vie de famille sera plus facile"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('FAM-02-FR', 'PARLE AVEC TES PARENTS', 'Aujourd''hui, aie une VRAIE conversation avec un parent pendant 15 minutes (sur sa journée, sa vie, ses rêves...).

Questions :
• "Comment s''est passée ta journée ?"
• "Tu faisais quoi à mon âge ?"
• "C''est quoi ton rêve ?"', 'family', '{"Lack of communication","Disconnect"}', '{"Communication","Family bonds","Empathy"}', 30, 'Tes parents ont des VIES et des histoires. Quand tu demandes, ils se sentent valorisés et vous vous connectez. Connexion = amour !', 'Si tu parles avec tes parents chaque jour pendant 1 semaine, votre lien sera beaucoup plus fort. Communication = connexion !', '{"Vous aurez des liens plus forts","Tu les connaîtras mieux","Ils se sentiront valorisés","Vous aurez une meilleure relation"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('FAM-03-FR', 'JOUE AVEC {sibling_name}', 'Aujourd''hui, joue avec {sibling_name} pendant AU MOINS 30 minutes. Fais quelque chose qu''IL/ELLE veut !

Règles :
• Laisse-le/la choisir
• Pas de disputes
• Sois patient
• Amusez-vous ensemble', 'family', '{"Sibling conflicts","Egocentrism"}', '{"Family bonds","Empathy","Generosity"}', 30, 'Les frères et sœurs sont tes PREMIERS amis. Quand vous jouez ensemble gentiment, vous créez des souvenirs pour toujours. Amour fraternel = spécial !', 'Si tu joues avec tes frères et sœurs régulièrement, votre lien sera incassable. Frères et sœurs = amis pour la vie !', '{"Lien fraternel plus fort","Moins de conflits","Meilleurs souvenirs","Amitié pour la vie"}', '{"{sibling_name}"}', 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('FAM-04-FR', 'REPAS EN FAMILLE', 'Aujourd''hui, mange AU MOINS un repas tous ensemble en famille (pas d''écrans, pas de distractions !).

À table :
• Tout le monde présent
• Parlez ensemble
• Partagez votre journée
• Profitez du moment', 'family', '{"Family disconnect","Isolation"}', '{"Family bonds","Communication","Togetherness"}', 30, 'Les repas en famille créent les liens LES PLUS FORTS. Quand vous mangez ensemble et parlez, vous vous connectez profondément. Repas = amour !', 'Si vous mangez ensemble pendant 1 semaine, votre famille sera beaucoup plus proche et heureuse. Ensemble = fort !', '{"Famille beaucoup plus proche","Meilleure communication","Liens plus forts","Maison plus heureuse"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('FAM-05-FR', 'DIS JE T''AIME', 'Aujourd''hui, dis à AU MOINS un membre de la famille "Je t''aime" (parent, frère/sœur, grand-parent...).', 'family', '{"Lack of expression","Shyness"}', '{"Love expression","Family bonds","Vulnerability"}', 30, 'Dire "Je t''aime" est PUISSANT. La famille a besoin de l''entendre. Ne suppose pas qu''ils le savent, DIS-le leur. Mots = amour !', 'Si tu exprimes ton amour chaque jour pendant 1 semaine, vos liens familiaux seront incroyablement forts. Expression = connexion !', '{"Liens familiaux beaucoup plus forts","Plus d''amour à la maison","Tout le monde se sent valorisé","Famille plus heureuse"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('FAM-06-FR', 'FAIS LA PAIX AVEC TON FRÈRE/SŒUR', 'Aujourd''hui, si tu te disputes avec {sibling_name}, fais le premier pas pour FAIRE LA PAIX.

Actions :
• Dis pardon si nécessaire
• Propose de parler
• Propose de jouer ensemble
• Fais un câlin', 'family', '{"Sibling conflicts","Pride"}', '{"Conflict resolution","Humility","Family bonds"}', 30, 'Faire le premier pas pour faire la paix montre de la FORCE, pas de la faiblesse. Les frères et sœurs c''est pour toujours, les disputes sont temporaires !', 'Si tu fais la paix rapidement, tu auras moins de conflits et un amour fraternel plus fort. Paix = force !', '{"Moins de conflits fraternels","Lien fraternel plus fort","Plus de paix à la maison","Meilleure famille"}', '{"{sibling_name}"}', 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('FAM-07-FR', 'REMERCIE TES PARENTS', 'Aujourd''hui, remercie tes parents pour quelque chose de spécifique qu''ils font pour toi.

Exemples :
• "Merci d''avoir cuisiné"
• "Merci de m''avoir emmené à..."
• "Merci de m''avoir aidé avec..."', 'family', '{"Taking for granted","Lack of gratitude"}', '{"Gratitude","Appreciation","Family bonds"}', 30, 'Les parents font TELLEMENT sans demander de remerciements. Quand tu les remercies, ils se sentent VALORISÉS. Gratitude = amour !', 'Si tu remercies tes parents chaque jour pendant 1 semaine, ils seront tellement heureux et votre lien plus fort. Gratitude = bonheur !', '{"Les parents seront plus heureux","Liens familiaux plus forts","Plus d''amour à la maison","Tu apprécieras plus"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('FAM-08-FR', 'OBÉIS DU PREMIER COUP', 'Aujourd''hui, quand un parent te demande de faire quelque chose, fais-le DU PREMIER COUP. Pas de disputes, pas de "plus tard" !', 'family', '{"Defiance","Arguing"}', '{"Respect","Obedience","Maturity"}', 30, 'Obéir du premier coup montre du RESPECT et de la maturité. Ça rend la vie plus facile pour tout le monde. Respect = amour !', 'Si tu obéis du premier coup pendant 1 semaine, il y aura beaucoup moins de conflits à la maison. Coopération = paix !', '{"Moins de conflits à la maison","Plus de confiance des parents","Plus de liberté plus tard","Meilleure atmosphère familiale"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('FAM-09-FR', 'SOIRÉE JEUX EN FAMILLE', 'Aujourd''hui, suggère et organise une SOIRÉE JEUX EN FAMILLE (jeu de société, cartes, charades...).

Ton rôle :
• Suggère l''idée
• Choisis le jeu
• Rassemble tout le monde
• Dirige le jeu', 'family', '{"Family disconnect","Lack of initiative"}', '{"Family bonds","Leadership","Fun"}', 30, 'Les soirées jeux en famille créent LES MEILLEURS souvenirs. Quand tu organises, tu rassembles tout le monde. Initiative = leadership !', 'Si tu organises des activités familiales régulièrement, votre famille sera super proche. Initiative = liens !', '{"Souvenirs de famille incroyables","Famille beaucoup plus proche","Plus de fun à la maison","Liens plus forts"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('FAM-10-FR', 'MONTRE TON TRAVAIL', 'Aujourd''hui, montre à tes parents quelque chose que tu as créé ou appris (devoirs, dessin, projet, nouvelle compétence...).', 'family', '{"Isolation","Lack of sharing"}', '{"Pride","Sharing","Family bonds"}', 30, 'Partager ton travail avec la famille les rend FIERS et impliqués dans ta vie. Ils veulent voir ! Partage = connexion !', 'Si tu partages ton travail régulièrement, les parents seront plus impliqués et fiers. Partage = liens !', '{"Parents plus impliqués","Ils seront fiers","Connexion plus forte","Plus de soutien"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('FAM-11-FR', 'PAS DE DISPUTES AUJOURD''HUI', 'Aujourd''hui, si tu n''es pas d''accord avec un parent, EXPLIQUE calmement au lieu de te disputer.

Technique :
• "Je comprends mais..."
• "Je peux expliquer mon point de vue ?"
• Reste calme
• Pas de cris', 'family', '{"Arguing","Anger management"}', '{"Communication","Self-control","Maturity"}', 30, 'Expliquer calmement est 100X plus efficace que se disputer. Les parents écoutent les enfants calmes. Maturité = influence !', 'Si tu communiques calmement pendant 1 semaine, tu obtiendras ce que tu veux PLUS souvent. Calme = pouvoir !', '{"Les parents écouteront plus","Tu auras plus de liberté","Moins de conflits","Meilleure communication"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('FAM-12-FR', 'APPELLE TES GRANDS-PARENTS', 'Aujourd''hui, appelle (ou vidéo-appelle) tes grands-parents. Demande-leur des choses sur leur vie !

Questions :
• "Comment allez-vous ?"
• "Vous faisiez quoi quand vous étiez jeunes ?"
• "Racontez-moi une histoire"', 'family', '{"Family disconnect"}', '{"Family bonds","Respect for elders","Connection"}', 30, 'Les grands-parents ADORENT avoir de tes nouvelles. Leurs histoires sont des trésors. Chaque appel les rend incroyablement heureux !', 'Si tu appelles tes grands-parents chaque semaine, tu auras des histoires incroyables et des liens super forts. Connexion = trésor !', '{"Histoires incroyables","Liens super forts","Les grands-parents seront tellement heureux","Souvenirs précieux"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('FAM-13-FR', 'SURPRENDS TA FAMILLE', 'Aujourd''hui, fais quelque chose de GENTIL pour surprendre ta famille (dessine une carte, nettoie sans qu''on te le demande, prépare le petit déjeuner...).

Idées :
• Dessine une carte
• Prépare le petit déjeuner
• Nettoie sans qu''on te le demande
• Prépare une surprise', 'family', '{"Lack of initiative","Taking for granted"}', '{"Generosity","Creativity","Love expression"}', 30, 'Les surprises montrent que tu PENSES à la famille. Les petits gestes créent de grands sentiments. Générosité = amour !', 'Si tu surprends la famille régulièrement, ta maison sera remplie d''amour. Surprises = bonheur !', '{"La famille sera touchée","Plus d''amour à la maison","Liens plus forts","Famille plus heureuse"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('FAM-14-FR', 'PARTAGE TES SENTIMENTS', 'Aujourd''hui, partage avec un parent ce que tu RESSENS à propos de quelque chose (heureux, triste, inquiet, excité...).

Exemples :
• "Je me sens triste parce que..."
• "Je suis inquiet à propos de..."
• "Je suis excité car..."', 'family', '{"Emotional repression","Isolation"}', '{"Emotional expression","Vulnerability","Family bonds"}', 30, 'Partager tes sentiments crée de la PROXIMITÉ. Les parents veulent savoir comment tu te sens. Vulnérabilité = connexion !', 'Si tu partages tes sentiments régulièrement, ta famille te comprendra mieux et te soutiendra plus. Expression = amour !', '{"Ta famille te comprendra mieux","Plus de soutien","Connexion plus profonde","Tu te sentiras mieux"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('FAM-15-FR', 'ÉCRIS UNE LETTRE À TA FAMILLE', 'Aujourd''hui, écris une petite LETTRE (ou note) à un membre de ta famille pour lui dire pourquoi tu l''aimes.', 'family', '{"Lack of expression"}', '{"Love expression","Creativity","Family bonds"}', 30, 'Les lettres écrites sont des TRÉSORS pour toujours. Quand tu écris pourquoi tu aimes quelqu''un, ils le gardent toujours. Mots écrits = amour éternel !', 'Si tu écris des lettres d''amour à ta famille, ils les garderont pour toujours et vous serez incroyablement proches. Écrire = immortaliser !', '{"Ils garderont la lettre pour toujours","Liens incroyablement forts","Amour exprimé","Souvenirs éternels"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;



















INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('DIV-06-FR', 'RÉVEILLE-TOI SANS SNOOZE', 'Aujourd''hui, réveille-toi à la PREMIÈRE alarme. Pas de bouton snooze !

Technique :
• Mets l''alarme
• Mets le téléphone loin du lit
• Lève-toi immédiatement
• Commence la journée !', 'personal_growth', '{"Lack of discipline","Fatigue"}', '{"Discipline","Energy","Morning routine"}', 30, 'Le snooze DÉTRUIT ton matin. Se lever du premier coup = commencer fort. Élan matinal = journée réussie !', 'Si tu te réveilles à la première alarme pendant 1 semaine, tu auras beaucoup plus d''énergie et des journées productives. Discipline = succès !', '{"Plus d''énergie","Meilleurs matins","Journées plus productives","Discipline plus forte"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('DIV-07-FR', 'ÉTIRE-TOI 5 MINUTES', 'Aujourd''hui, étire ton corps pendant 5 minutes (matin ou soir).

Étirements de base :
• Bras
• Jambes
• Dos
• Cou', 'health', '{"Sedentary lifestyle","Stiffness"}', '{"Flexibility","Health","Self-care"}', 30, 'Les étirements gardent ton corps FLEXIBLE et en santé. 5 minutes = moins de douleurs, meilleure humeur. Les athlètes s''étirent !', 'Si tu t''étires chaque jour pendant 1 semaine, tu te sentiras beaucoup mieux dans ton corps. Flexibilité = santé !', '{"Moins de douleurs","Meilleure flexibilité","Te sentir mieux","Plus d''énergie"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('DIV-08-FR', 'PAS DE SUCRERIES AUJOURD''HUI', 'Aujourd''hui, ne mange AUCUNE sucrerie/bonbon (chocolat, bonbons, biscuits, soda...).

Alternatives :
• Fruits
• Noix
• Eau
• Collations saines', 'health', '{"Sugar addiction","Poor nutrition"}', '{"Self-control","Health","Nutrition"}', 30, 'Le sucre est ADDICTIF. Passer une journée sans montre que tu es plus fort que la tentation. Contrôle = pouvoir !', 'Si tu limites le sucre pendant 1 semaine, tu auras plus d''énergie et une meilleure santé. Santé = richesse !', '{"Plus d''énergie","Meilleure santé","Moins d''addiction","Self-control plus fort"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('DIV-09-FR', 'ENSEIGNE QUELQUE CHOSE À QUELQU''UN', 'Aujourd''hui, enseigne à quelqu''un (parent, frère/sœur, ami) quelque chose que TU sais faire.

Exemples :
• Une astuce de jeu
• Comment faire quelque chose
• Une compétence
• Une information', 'personal_growth', '{"Lack of contribution"}', '{"Teaching","Confidence","Value"}', 30, 'Enseigner montre ta VALEUR et aide les autres. Quand tu enseignes, tu apprends MIEUX. Enseigner = maîtriser !', 'Si tu enseignes régulièrement, tu deviendras un expert et tu gagneras en confiance. Enseigner = influence !', '{"Tu deviendras un expert","Plus de confiance","Tu aideras les autres","Tu seras valorisé"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('DIV-10-FR', 'FAIS-TOI UN COMPLIMENT', 'Aujourd''hui, regarde-toi dans le miroir et fais-toi 3 compliments SINCÈRES.

Exemples :
• "Je suis bon en..."
• "J''aime mon..."
• "Je suis fier de..."', 'personal_growth', '{"Low self-esteem","Self-criticism"}', '{"Self-esteem","Self-love","Confidence"}', 30, 'Se faire des compliments n''est PAS arrogant, c''est SAIN. Tu dois t''aimer en premier. Amour de soi = force !', 'Si tu te fais des compliments chaque jour pendant 1 semaine, ton estime de toi montera en flèche. Amour de soi = fondation !', '{"Bien meilleure estime de soi","Plus de confiance","Amour de soi","Plus heureux"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('DIV-11-FR', 'ÉCOUTE DE LA MUSIQUE EN PLEINE CONSCIENCE', 'Aujourd''hui, écoute UNE CHANSON avec TOUTE ton attention. Pas de multitâche. Juste écouter.

Processus :
• Choisis une chanson
• Ferme les yeux
• Concentre-toi sur la musique
• Remarque tout', 'personal_growth', '{"Constant distraction"}', '{"Mindfulness","Presence","Appreciation"}', 30, 'Écouter en pleine conscience c''est de la MÉDITATION. Tu apprécies la musique plus et tu entraînes ta concentration. Présence = richesse !', 'Si tu pratiques la pleine conscience chaque jour, tu profiteras beaucoup plus de la vie. Présence = bonheur !', '{"Tu profiteras plus des choses","Meilleure concentration","Plus de présence","Expériences plus riches"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('DIV-12-FR', 'ÉCRIS 3 OBJECTIFS', 'Aujourd''hui, écris 3 OBJECTIFS que tu veux atteindre (cette semaine, ce mois, cette année).

Format :
1. Objectif court terme (cette semaine)
2. Objectif moyen terme (ce mois)
3. Objectif long terme (cette année)', 'personal_growth', '{"Lack of direction"}', '{"Goal-setting","Planning","Ambition"}', 30, 'Les objectifs te donnent une DIRECTION. Quand tu les écris, tu as 10X plus de chances de les atteindre. Objectifs = succès !', 'Si tu fixes des objectifs régulièrement, tu accompliras TELLEMENT plus. Objectifs = accomplissement !', '{"Tu accompliras beaucoup plus","Direction claire","Plus de motivation","Vie réussie"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('DIV-13-FR', 'DOUCHE FROIDE', 'Aujourd''hui, prends une douche froide pendant AU MOINS 30 secondes (ou termine ta douche avec 30 secondes froid).', 'personal_growth', '{"Lack of discipline","Comfort zone"}', '{"Discipline","Courage","Resilience"}', 30, 'Les douches froides construisent la FORCE MENTALE. Si tu peux faire ça, tu peux tout faire. Inconfort = croissance !', 'Si tu prends des douches froides pendant 1 semaine, tu deviendras mentalement FORT. Discipline = invincibilité !', '{"Force mentale","Plus de discipline","Bienfaits pour la santé","Courage"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('DIV-14-FR', 'LISTE DE GRATITUDE', 'Aujourd''hui, écris une liste de 10 CHOSES pour lesquelles tu es reconnaissant.

Exemples :
• Famille
• Santé
• Maison
• Amis
• Nourriture
• Opportunités
• ...', 'personal_growth', '{"Negativity","Taking for granted"}', '{"Gratitude","Perspective","Happiness"}', 30, 'La gratitude est LA CLÉ du bonheur. Quand tu te concentres sur ce que tu as, tu te sens RICHE. Gratitude = abondance !', 'Si tu pratiques la gratitude chaque jour pendant 1 semaine, tu deviendras beaucoup plus heureux. Gratitude = bonheur !', '{"Beaucoup plus heureux","Plus positif","Tu apprécies plus","Tu te sens plus riche"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('DIV-15-FR', 'ACTE DE GENTILLESSE ALÉATOIRE', 'Aujourd''hui, fais UN acte de gentillesse aléatoire pour un inconnu ou une connaissance.

Exemples :
• Tiens la porte
• Aide à porter quelque chose
• Fais un compliment
• Ramasse quelque chose tombé', 'personal_growth', '{"Egocentrism"}', '{"Kindness","Generosity","Impact"}', 30, 'La gentillesse aléatoire crée des VAGUES. Tu ne sais jamais à quel point tu impactes la journée de quelqu''un. Gentillesse = pouvoir !', 'Si tu fais de la gentillesse aléatoire chaque jour, tu rendras le monde meilleur et tu te sentiras incroyable. Gentillesse = sens !', '{"Tu rendras le monde meilleur","Tu te sentiras incroyable","Tu inspireras les autres","Tu créeras des vagues"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('DIV-17-FR', 'RÉFLEXION DU SOIR', 'Aujourd''hui, avant de te coucher, écris ou pense : Qu''est-ce qui s''est bien passé aujourd''hui ? Qu''ai-je appris ? Que vais-je améliorer demain ?

Réflexion :
• Ce qui s''est bien passé
• Ce que j''ai appris
• Ce que je vais améliorer', 'personal_growth', '{"Lack of self-awareness"}', '{"Reflection","Self-awareness","Growth"}', 30, 'La réflexion quotidienne est ce que font les gens qui GRANDISSENT. Quand tu réfléchis, tu apprends de chaque jour. Réflexion = sagesse !', 'Si tu réfléchis chaque soir pendant 1 semaine, tu progresseras incroyablement vite. Réflexion = accélération !', '{"Tu progresseras très vite","Tu apprendras de tout","Tu te connaîtras mieux","Tu deviendras sage"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONC-01-FR', 'PAS DE TÉLÉPHONE PENDANT 1H', 'Aujourd''hui, éteins ton téléphone (ou mets-le dans une autre pièce) pendant 1 HEURE COMPLÈTE. Fais autre chose !

Idées :
• Joue
• Lis
• Dessine
• Parle avec ta famille', 'concentration', '{"Screen addiction","Phone dependence"}', '{"Self-control","Focus","Digital detox"}', 30, 'Ton téléphone est conçu pour te DISTRAIRE. Quand tu l''éteins, ton cerveau respire et tu te reconnectes à la vraie vie. Liberté = pouvoir !', 'Si tu te déconnectes 1 heure par jour pendant 1 semaine, tu réaliseras combien de temps tu gagnes et comme tu te sens mieux. Se déconnecter = vivre !', '{"Tu auras plus de temps libre","Tu seras plus présent","Tu auras une meilleure concentration","Tu te sentiras plus libre"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONC-02-FR', 'POMODORO 25 MINUTES', 'Aujourd''hui, travaille ou étudie pendant 25 minutes NON-STOP. Puis prends une pause de 5 minutes.

Technique :
• Règle un chrono à 25 min
• Travaille SANS interruptions
• Pause 5 min
• Répète !', 'concentration', '{"Concentration difficulty","Procrastination"}', '{"Focus","Productivity","Time management"}', 30, 'La technique Pomodoro est utilisée par les MEILLEURS étudiants et professionnels. 25 minutes = concentration maximale. C''est une méthode scientifiquement prouvée !', 'Si tu utilises Pomodoro pendant 1 semaine, tu accompliras 3X plus en moins de temps. Productivité = technique !', '{"Tu accompliras beaucoup plus","Tu concentreras mieux","Tu seras moins fatigué","Tu adoreras travailler"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONC-03-FR', 'UNE SEULE APP À LA FOIS', 'Aujourd''hui, quand tu utilises des écrans, utilise UNE SEULE app/jeu à la fois. Pas de changement !

Exemple :
• Si tu joues → SEULEMENT jouer
• Si tu regardes → SEULEMENT regarder
• Termine avant de changer !', 'concentration', '{"Screen addiction","Concentration difficulty"}', '{"Focus","Self-discipline","Attention"}', 30, 'Changer constamment DÉTRUIT ta concentration. Se concentrer sur une chose à la fois te fait en profiter PLUS. Mono-tâche = plaisir !', 'Si tu fais une seule chose à la fois pendant 1 semaine, tu profiteras plus de ce que tu fais et tu te concentreras mieux. Focus = qualité !', '{"Tu profiteras plus de ce que tu fais","Tu te concentreras mieux","Tu seras moins dispersé","Tu finiras les choses"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONC-04-FR', 'MÉDITATION 5 MINUTES', 'Aujourd''hui, assieds-toi tranquillement pendant 5 minutes et concentre-toi sur ta RESPIRATION. Rien d''autre.

Technique :
• Assieds-toi confortablement
• Ferme les yeux
• Respire calmement
• Si ton esprit divague, reviens à la respiration', 'concentration', '{"Anxiety","Concentration difficulty","Stress"}', '{"Meditation","Focus","Calm"}', 30, 'La méditation est un ENTRAÎNEMENT pour ton CERVEAU. 5 minutes par jour = super concentration. Les champions méditent avant de compétitionner !', 'Si tu médites 5 minutes par jour pendant 1 semaine, tu seras beaucoup plus calme et tu te concentreras mieux. Méditation = super-pouvoir !', '{"Tu seras beaucoup plus calme","Tu te concentreras mieux","Tu seras moins stressé","Ton esprit sera plus clair"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONC-05-FR', 'TERMINE AVANT DE COMMENCER', 'Aujourd''hui, TERMINE ce que tu fais avant de commencer quelque chose de nouveau. Pas d''interruptions !

Exemples :
• Termine ton jeu avant de manger
• Termine tes devoirs avant de jouer
• Termine ton dessin avant de regarder', 'concentration', '{"Concentration difficulty","Impulsivity"}', '{"Focus","Completion","Discipline"}', 30, 'Finir avant de commencer est une habitude de GAGNANT. Ton cerveau adore compléter les choses. Complétion = satisfaction !', 'Si tu termines avant de commencer pendant 1 semaine, tu accompliras beaucoup plus. Complétion = pouvoir !', '{"Tu accompliras beaucoup plus","Tu te sentiras plus satisfait","Tu te concentreras mieux","Tu seras plus efficace"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONC-06-FR', 'NETTOIE TON ESPACE DE TRAVAIL', 'Aujourd''hui, avant de travailler ou jouer, NETTOIE complètement ton espace de travail. Rien sur la table sauf ce dont tu as besoin !', 'concentration', '{"Concentration difficulty","Disorganization"}', '{"Focus","Organization","Environment"}', 30, 'Un espace propre = un esprit clair. Quand ton espace de travail est propre, ton cerveau se concentre MIEUX. C''est un secret de productivité !', 'Si tu nettoies ton espace de travail avant de travailler pendant 1 semaine, tu te concentreras beaucoup mieux. Ordre = clarté !', '{"Tu te concentreras beaucoup mieux","Tu seras plus efficace","Tu te sentiras plus calme","Tu trouveras les choses plus facilement"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONC-07-FR', 'PAS DE MUSIQUE EN TRAVAILLANT', 'Aujourd''hui, travaille ou étudie dans le SILENCE COMPLET. Pas de musique, pas de TV, pas de sons !', 'concentration', '{"Concentration difficulty","Distraction"}', '{"Focus","Silence","Productivity"}', 30, 'Le silence permet à ton cerveau de travailler au MAXIMUM. La musique divise ton attention. Essaie et vois la différence !', 'Si tu travailles dans le silence pendant 1 semaine, tu verras que tu te concentres beaucoup mieux. Silence = performance !', '{"Tu te concentreras beaucoup mieux","Tu apprendras plus vite","Tu feras moins d''erreurs","Tu finiras plus vite"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONC-08-FR', 'CONCENTRE-TOI SUR L''INTERLOCUTEUR', 'Aujourd''hui, quand quelqu''un te parle, regarde-le et concentre-toi SEULEMENT sur ce qu''il dit. Rien d''autre !', 'concentration', '{"Concentration difficulty","Distraction"}', '{"Focus","Active listening","Respect"}', 30, 'Se concentrer sur une personne c''est montrer du RESPECT. Tu comprends aussi mieux et tu retiens plus. Attention = pouvoir !', 'Si tu te concentres sur les interlocuteurs pendant 1 semaine, tu comprendras mieux et les gens t''apprécieront. Focus = respect !', '{"Tu comprendras mieux","Tu retiendras plus","Les gens t''apprécieront","Tu apprendras plus"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONC-09-FR', 'DEVOIRS UNE MATIÈRE À LA FOIS', 'Aujourd''hui, fais tes devoirs UNE MATIÈRE à la fois. Termine-en une avant d''en commencer une autre !

Ordre :
1. Choisis une matière
2. Termine-la COMPLÈTEMENT
3. Puis passe à la suivante', 'concentration', '{"Concentration difficulty","Procrastination"}', '{"Focus","Organization","Productivity"}', 30, 'Faire une tâche à la fois te rend 5X plus efficace. Ton cerveau adore se concentrer sur UNE chose. C''est le secret des excellents élèves !', 'Si tu fais une tâche à la fois pendant 1 semaine, tu finiras tes devoirs beaucoup plus vite. Focus = vitesse !', '{"Tu finiras tes devoirs plus vite","Tu feras moins d''erreurs","Tu comprendras mieux","Tu auras plus de temps libre"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONC-10-FR', 'FIXE UN OBJECTIF DE CONCENTRATION', 'Aujourd''hui, avant de commencer une activité, dis À VOIX HAUTE : "Je vais me concentrer sur ça pendant X minutes."

Exemple :
• "Je vais me concentrer sur les maths pendant 20 minutes"
• "Je vais me concentrer sur ce jeu pendant 30 minutes"', 'concentration', '{"Concentration difficulty","Lack of intention"}', '{"Focus","Intention","Commitment"}', 30, 'Annoncer ton intention PROGRAMME ton cerveau. Quand tu le dis, tu t''engages et tu le fais. C''est une technique de champion !', 'Si tu fixes des objectifs de concentration pendant 1 semaine, tu te concentreras beaucoup mieux. Intention = action !', '{"Tu te concentreras beaucoup mieux","Tu respecteras tes engagements","Tu seras plus discipliné","Tu accompliras plus"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONC-11-FR', 'OBSERVE LES DÉTAILS', 'Aujourd''hui, choisis un objet et observe-le pendant 2 minutes. Remarque TOUS les détails (couleurs, formes, texture...).', 'concentration', '{"Concentration difficulty","Distraction"}', '{"Attention","Observation","Mindfulness"}', 30, 'Observer les détails entraîne ton ATTENTION. C''est un exercice de moine. Ton muscle de concentration devient plus fort !', 'Si tu pratiques l''observation pendant 1 semaine, ton attention sera beaucoup plus aiguisée. Observation = concentration !', '{"Ton attention sera plus aiguisée","Tu remarqueras plus de choses","Tu seras plus présent","Tu te concentreras mieux"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONC-12-FR', 'COMPTE JUSQU''À 100', 'Aujourd''hui, compte de 1 à 100 À VOIX HAUTE sans faire d''erreurs. Si tu fais une erreur, recommence !', 'concentration', '{"Concentration difficulty","Impulsivity"}', '{"Focus","Patience","Precision"}', 30, 'Compter jusqu''à 100 nécessite une concentration TOTALE. C''est un exercice simple mais puissant. Ton cerveau apprend à rester concentré !', 'Si tu fais des exercices de concentration pendant 1 semaine, ta concentration s''améliorera considérablement. Pratique = maîtrise !', '{"Ta concentration s''améliorera","Tu seras plus patient","Tu feras moins d''erreurs","Ton esprit sera plus fort"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONC-13-FR', 'LIS SANS RELIRE', 'Aujourd''hui, quand tu lis, lis CHAQUE phrase une seule fois. Ne relis pas. Concentre-toi AU MAXIMUM la première fois !', 'concentration', '{"Concentration difficulty","Distraction"}', '{"Focus","Reading","Attention"}', 30, 'Lire sans relire te force à te concentrer AU MAXIMUM. Ton cerveau apprend à se concentrer intensément. C''est de l''entraînement cérébral !', 'Si tu lis avec une concentration maximale pendant 1 semaine, tu liras plus vite et tu retiendras plus. Focus = efficacité !', '{"Tu liras plus vite","Tu retiendras plus","Ta concentration s''améliorera","Tu aimeras plus lire"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONC-14-FR', 'MOMENT DE SILENCE', 'Aujourd''hui, passe 30 minutes en SILENCE TOTAL (pas de parole, pas de sons). Juste être.

Ce que tu peux faire :
• Lire
• Dessiner
• Réfléchir
• Observer', 'concentration', '{"Hyperactivity","Noise dependence"}', '{"Calm","Silence","Peace"}', 30, 'Le silence est PUISSANT. Il calme ton cerveau et te recharge. Les grands penseurs recherchent le silence. C''est là que vient la clarté !', 'Si tu pratiques le silence pendant 1 semaine, tu seras beaucoup plus calme et ton esprit plus clair. Silence = clarté !', '{"Tu seras beaucoup plus calme","Ton esprit sera plus clair","Tu penseras mieux","Tu seras plus paisible"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONC-15-FR', 'PUZZLE OU JEU DE MÉMOIRE', 'Aujourd''hui, fais un puzzle, jeu de mémoire ou jeu de concentration pendant AU MOINS 15 minutes.

Exemples :
• Puzzle
• Memory
• Sudoku
• Cherche les différences', 'concentration', '{"Concentration difficulty"}', '{"Focus","Cognitive skills","Fun"}', 30, 'Les jeux de concentration ENTRAÎNENT ton cerveau comme le sport entraîne ton corps. Ils rendent ton attention plus forte. C''est un entraînement amusant !', 'Si tu joues à des jeux de concentration pendant 1 semaine, ton focus s''améliorera considérablement. Jeux = entraînement !', '{"Ton focus s''améliorera","Ton cerveau sera plus vif","Tu te concentreras mieux","Tu t''amuseras plus"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('DIV-01-FR', 'GOÛTE UN NOUVEL ALIMENT', 'Aujourd''hui, goûte un aliment que tu n''as JAMAIS essayé ou que tu as dit ne pas aimer.', 'personal_growth', '{"Rigidity","Fear of new things"}', '{"Openness","Courage","Discovery"}', 30, 'Essayer de nouvelles choses ouvre des PORTES. Tes goûts changent et tu pourrais découvrir que tu adores ! Ouverture = croissance !', 'Si tu essaies de nouveaux aliments pendant 1 semaine, tu découvriras plein de choses que tu aimes. Ouverture = richesse !', '{"Tu découvriras de nouvelles choses que tu aimes","Tu seras plus ouvert","Tu mangeras plus varié","Tu seras plus courageux"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('DIV-02-FR', 'LIS PENDANT 15 MINUTES', 'Aujourd''hui, lis un livre (ou BD, manga...) pendant AU MOINS 15 minutes. Règle un chrono !', 'personal_growth', '{"Screen addiction","Concentration difficulty"}', '{"Reading","Concentration","Learning"}', 30, 'La lecture développe ton CERVEAU comme rien d''autre. 15 minutes par jour = 100 livres par an ! C''est une habitude de millionnaire !', 'Si tu lis 15 minutes par jour pendant 1 semaine, tu aimeras plus et ton cerveau sera plus vif. Lecture = pouvoir !', '{"Ton cerveau sera plus vif","Tu apprendras plus vite","Tu auras un vocabulaire plus riche","Tu auras une meilleure concentration"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('DIV-03-FR', 'BOIS 6 VERRES D''EAU', 'Aujourd''hui, bois AU MOINS 6 verres d''eau. Note-les sur papier !

Format :
💧💧💧💧💧💧', 'health', '{"Lack of self-care"}', '{"Health","Self-care","Discipline"}', 30, 'L''eau est le CARBURANT de ton cerveau. Quand tu es bien hydraté, tu penses mieux et tu as plus d''énergie. 80% de ton cerveau est de l''eau !', 'Si tu bois assez d''eau pendant 1 semaine, tu auras plus d''énergie et une meilleure concentration. Hydratation = performance !', '{"Tu auras plus d''énergie","Tu te concentreras mieux","Tu seras en meilleure santé","Tu te sentiras mieux"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('DIV-04-FR', 'BOUGE PENDANT 20 MINUTES', 'Aujourd''hui, bouge ton corps pendant 20 minutes (cours, saute, danse, sport, joue dehors...).', 'health', '{"Sedentary lifestyle","Low energy"}', '{"Health","Energy","Physical activity"}', 30, 'Bouger ton corps te donne de l''ÉNERGIE. L''exercice libère des endorphines (hormones du bonheur). Les athlètes réussissent parce qu''ils bougent !', 'Si tu bouges 20 minutes par jour pendant 1 semaine, tu te sentiras beaucoup plus énergique et heureux. Mouvement = vie !', '{"Tu auras plus d''énergie","Tu seras plus heureux","Tu seras en meilleure santé","Tu dormiras mieux"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('DIV-05-FR', 'APPRENDS QUELQUE CHOSE DE NOUVEAU', 'Aujourd''hui, apprends UNE NOUVELLE chose (un mot, un fait, une technique, une compétence...).

Exemples :
• Un mot dans une autre langue
• Comment quelque chose fonctionne
• Un tour de magie
• Un fait sur les animaux', 'personal_growth', '{"Lack of curiosity"}', '{"Learning","Curiosity","Growth"}', 30, 'Apprendre quelque chose de nouveau chaque jour te rend PLUS INTELLIGENT. En 1 an = 365 nouvelles choses ! La curiosité est le moteur du succès !', 'Si tu apprends quelque chose de nouveau chaque jour pendant 1 semaine, ton cerveau sera super vif. Apprendre = grandir !', '{"Tu seras plus intelligent","Ton cerveau sera plus vif","Tu seras plus intéressant","Tu aimeras apprendre"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('DIV-16-FR', 'ACTE DE GENTILLESSE ALÉATOIRE', 'Aujourd''hui, fais UN acte de gentillesse aléatoire pour un étranger ou une connaissance.

Exemples :
• Tiens la porte
• Aide à porter quelque chose
• Fais un compliment
• Ramasse quelque chose qui est tombé', 'personal_growth', '{"Egocentrism"}', '{"Kindness","Generosity","Impact"}', 30, 'La gentillesse aléatoire crée des ONDES. Tu ne sais jamais à quel point tu influences la journée de quelqu''un. Gentillesse = pouvoir !', 'Si tu fais de la gentillesse aléatoire chaque jour, tu rendras le monde meilleur et tu te sentiras incroyable. Gentillesse = sens !', '{"Tu rendras le monde meilleur","Tu te sentiras incroyable","Tu inspireras les autres","Tu créeras des ondes"}', NULL, 'fr') ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language;


-- ═══════════════════════════════════════════════════════════════
-- PARTIE 2 : 140 DÉFIS ANGLAIS
-- ═══════════════════════════════════════════════════════════════


-- 📱 COMMUNICATION (15 challenges) - ENGLISH TRANSLATIONS

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('COMM-01-EN', 'LISTEN WITH ATTENTION', 'Today, ALL DAY LONG, when someone speaks to you (parent, teacher, friend), listen with ATTENTION. Show your interest by looking them in the eyes, nodding your head, and letting them finish BEFORE you respond. Count to 3 in your head before speaking.', 'communication', '{"Shyness","Social difficulty","Anger management"}', '{"Social relationships","Communication","Emotion management"}', 30, 'Really listening to others is a SUPERPOWER. When you listen with attention, people feel important and respected. You saw today how they reacted differently! Those who listen well are loved and respected by everyone.', 'If you continue to listen with attention EVERY DAY for 1 week, you''ll see incredible changes in your relationships. People will listen to you more too!', '{"People will listen MORE when you speak","Your friends will trust you more","You''ll become someone people listen to and respect","You''ll make friends more easily"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('COMM-02-EN', 'ASK 3 QUESTIONS', 'Today, when you talk with your friend, ask them 3 REAL questions about what they''re telling you. Questions that show you''re interested.

Examples of real questions:
• "Why do you like that?"
• "How did you feel?"
• "What was the best moment?"', 'communication', '{"Shyness","Social difficulty"}', '{"Social relationships","Communication","Self-confidence"}', 30, 'Asking real questions shows others they are IMPORTANT to you. You discovered things about your friend you didn''t know! People love when you''re really interested in them. That''s how you create a REAL connection.', 'If you ask real questions to your friends every day for 1 week, you''ll discover lots of things about them and become a better friend. Try with other people too!', '{"Your friends will trust you much more","People will LOVE talking with you","You''ll discover fascinating things about others","You''ll become someone people love spending time with"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('COMM-03-EN', 'SAY THANK YOU 5 TIMES', 'Today, say ''Thank you'' 5 times to different people. A real thank you, looking them in the eyes.

Examples:
• "Thank you mom for dinner"
• "Thank you sir for the lesson"
• "Thank you Lucas for helping me"', 'communication', '{"Shyness","Social difficulty","Lack of self-confidence"}', '{"Social relationships","Gratitude","Self-confidence"}', 30, 'Saying thank you makes people HAPPY! When you thank someone, you show them they''re important and you appreciate what they do for you. Gratitude creates strong bonds. Did you see how people smiled?', 'If you thank people every day for 1 week, you''ll see how kind they''ll be in return. Gratitude attracts kindness!', '{"People will be even kinder to you","You''ll feel happier too","You''ll be seen as polite and respectful","You''ll create a positive atmosphere around you"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('COMM-04-EN', 'SAY NO POLITELY', 'Today, if someone suggests something you DON''T want to do, say NO politely.

Example phrases:
• "No thank you, I prefer..."
• "No, not today"
• "Thanks, but I''ll do something else"', 'communication', '{"Shyness","Social difficulty","Lack of self-confidence"}', '{"Self-confidence","Communication","Assertiveness"}', 30, 'Saying NO is RESPECTING YOURSELF. You don''t have to accept everything! When you say no politely, you show you have boundaries and people respect you MORE, not less. That''s being strong.', 'If you practice saying no politely for 1 week, it will become easier and more natural. You''ll feel stronger and freer to make your own choices.', '{"You''ll feel stronger and respected","People will respect your choices","You''ll only do what YOU really want to do","You''ll have more time for what''s important to you"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('COMM-05-EN', 'ASK FOR HELP', 'Today, ask someone (parent, teacher, friend) for help with something you don''t understand or can''t do.

Examples:
• "Dad, can you explain this math problem?"
• "Miss, I don''t understand this instruction"
• "Lucas, can you help me with..."', 'communication', '{"Shyness","Lack of self-confidence","Social difficulty"}', '{"Self-confidence","Communication","Problem-solving"}', 30, 'Asking for help is NOT being weak, it''s being SMART! Everyone needs help sometimes. People who ask for help learn FASTER and go FURTHER. You just showed courage.', 'If you ask for help when you need it for 1 week, you''ll learn much faster and people will see you as brave and smart, not weak.', '{"You''ll learn much faster","People will appreciate your honesty","You''ll avoid staying stuck on problems","You''ll become more confident"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('COMM-06-EN', 'EXPRESS YOUR OPINION', 'Today, when you have an opinion on something (a game, an activity, a choice), say what YOU think clearly. Without being mean, but without staying silent.

Example:
• "I think we should..."
• "For me, it would be better if..."
• "I prefer... because..."', 'communication', '{"Shyness","Lack of self-confidence"}', '{"Self-confidence","Communication","Assertiveness"}', 30, 'Your opinion MATTERS. When you express what you think, you show you have a voice and people respect that. You don''t have to always agree with everyone. Great people have THEIR OWN opinions.', 'If you express your opinion every day for 1 week, you''ll feel stronger and people will listen to you more. Your voice is important!', '{"People will ask for YOUR opinion","You''ll feel more confident","You''ll have more influence on decisions","People will respect you more"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('COMM-07-EN', 'MAKE A COMPLIMENT', 'Today, give a REAL compliment to 3 different people. A sincere compliment on something you really noticed.

Examples:
• "Your drawing is really cool!"
• "You explained it really well"
• "I love your idea"', 'communication', '{"Shyness","Social difficulty"}', '{"Social relationships","Self-confidence","Empathy"}', 30, 'Compliments are like MAGIC. When you give a sincere compliment, you make someone''s day and they remember you as someone positive. People LOVE being around those who see the good in them.', 'If you give sincere compliments every day for 1 week, people will love being with you and will give you compliments too. Positivity attracts positivity!', '{"People will love being with you","You''ll receive more compliments too","You''ll be seen as someone positive","You''ll create strong friendships"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('COMM-08-EN', 'TALK TO SOMEONE NEW', 'Today, start a conversation with someone you don''t usually talk to (in class, in the playground, at sports...).

Example starts:
• "Hi! What are you playing?"
• "Did you like the lesson?"
• "What''s your favorite game?"', 'communication', '{"Shyness","Social difficulty"}', '{"Self-confidence","Social relationships","Communication"}', 30, 'Every great friendship started with a "Hello." When you dare to talk to someone new, you show courage and you open DOORS. People appreciate when you come to them. You''re braver than you think!', 'If you talk to someone new every day for 1 week, you''ll become much more comfortable meeting people and you''ll make lots of new friends.', '{"You''ll make lots of new friends","You''ll feel more comfortable with everyone","People will see you as someone friendly","You''ll have more opportunities"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('COMM-09-EN', 'SOLVE A MISUNDERSTANDING', 'Today, if there''s a misunderstanding or conflict with someone, talk CALMLY to solve it.

Example phrase:
• "I think there''s a misunderstanding. Can we talk?"
• "I felt sad when... Can you explain what happened?"', 'communication', '{"Anger management","Social difficulty"}', '{"Emotion management","Communication","Problem-solving"}', 30, 'Great people don''t avoid problems, they SOLVE them by talking. When you solve a misunderstanding calmly, you show maturity and people respect that. Anger destroys, talking builds.', 'If you solve conflicts by talking calmly for 1 week, you''ll see people trust you more and respect you. You''ll have fewer problems and better relationships.', '{"You''ll have fewer conflicts","People will trust you more","You''ll feel calmer","You''ll be seen as someone mature"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('COMM-10-EN', 'SHARE A SECRET', 'Today, share a small secret with your friend (something you like, a dream, a fear). Something true about you.

Example:
• "Actually, I''m a little scared of..."
• "My dream is to..."
• "What I really love is..."', 'communication', '{"Shyness","Social difficulty"}', '{"Trust","Social relationships","Self-confidence"}', 30, 'When you share something personal, you create REAL connections. True friendships are built on trust and authenticity. You just showed you trust your friend, and that creates a special bond.', 'If you share more personal things with your friends for 1 week, your friendships will become much stronger and more real. People love when you trust them.', '{"You''ll have deeper friendships","Your friends will trust you more","You''ll feel more understood","You''ll have friends you can talk to about anything"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('COMM-11-EN', 'DEFEND YOUR IDEA', 'Today, if you have an idea and someone says it''s not good, EXPLAIN why you think it''s good. Calmly and with arguments.

Example:
• "I think it''s a good idea because..."
• "I understand your point, but look..."', 'communication', '{"Lack of self-confidence","Shyness"}', '{"Self-confidence","Communication","Critical thinking"}', 30, 'Defending your ideas is showing you believe in yourself. You don''t have to be right all the time, but you have the right to explain what you think. People who dare to defend their ideas become LEADERS.', 'If you defend your ideas when challenged for 1 week, you''ll become much more confident and people will take you seriously. Your voice matters!', '{"People will take your ideas seriously","You''ll feel more confident","You''ll become a natural leader","You''ll dare to share bolder ideas"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('COMM-12-EN', 'SAY SORRY SINCERELY', 'Today, if you hurt someone (even without meaning to), say SORRY sincerely. Look them in the eyes and explain what you understood.

Example:
• "I''m sorry for... I understand it hurt you"
• "Sorry, I shouldn''t have..."', 'communication', '{"Anger management","Social difficulty","Empathy"}', '{"Empathy","Communication","Social relationships"}', 30, 'Saying sorry sincerely is being STRONG, not weak. It shows you understand others'' emotions and you care about them. People forgive and respect those who dare to say sorry.', 'If you say sorry when necessary for 1 week, you''ll see your relationships improve and people will forgive you faster. It takes courage, but it''s powerful.', '{"People will forgive you faster","You''ll have better relationships","You''ll be seen as mature","You''ll feel lighter and at peace"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('COMM-13-EN', 'EXPLAIN SOMETHING YOU KNOW', 'Today, explain something you know well to someone who doesn''t know it (a game rule, how something works, a passion...).

Example:
• "Do you want me to explain how Minecraft works?"
• "I can show you how to do..."', 'communication', '{"Shyness","Lack of self-confidence"}', '{"Self-confidence","Communication","Teaching"}', 30, 'When you explain something well, you show your VALUE and people see you as an expert. Teaching is a POWER. You just discovered you can help others with what you know!', 'If you share your knowledge every day for 1 week, people will see you as an expert and will ask for your help often. It''s a huge confidence boost!', '{"People will see you as an expert","You''ll feel proud of yourself","You''ll be asked for help often","You''ll understand things even better by explaining"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('COMM-14-EN', 'CALL SOMEONE YOU MISS', 'Today, call or video call someone you like but haven''t talked to in a while (grandparent, cousin, old friend...).', 'communication', '{"Shyness","Social difficulty"}', '{"Social relationships","Communication","Family bonds"}', 30, 'Maintaining relationships is IMPORTANT. When you take the initiative to call, you show people are important to you and they''re touched. Distance doesn''t break strong relationships.', 'If you keep in touch with people you like for 1 week, your relationships will be stronger and you''ll have more people who love you and support you.', '{"You''ll have stronger relationships","People will be happy you thought of them","You''ll feel less alone","You''ll have a solid support network"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('COMM-15-EN', 'LAUGH AT YOURSELF', 'Today, if you make a mistake or do something embarrassing, LAUGH at yourself before others do. Show it doesn''t affect you.

Example:
• "Haha, I totally messed up!"
• "Oops, not my best moment!"', 'communication', '{"Shyness","Lack of self-confidence"}', '{"Self-confidence","Humor","Resilience"}', 30, 'People who laugh at themselves are STRONG. It shows you don''t take yourself too seriously and nothing can destabilize you. Humor is an incredible power against embarrassment.', 'If you laugh at your mistakes for 1 week, you''ll become much more relaxed and people will love your good mood. You''ll be less afraid of messing up!', '{"You''ll be less afraid of mistakes","People will love your good mood","You''ll be more relaxed","You''ll dare to try more things"}', NULL, 'en');


-- 💪 CONFIANCE EN SOI (12 challenges) - ENGLISH TRANSLATIONS

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONF-01-EN', 'TRY SOMETHING NEW', 'Today, try ONE thing you''ve never done before (a new game, a new sport, a new activity...).

Examples:
• Play a game you don''t know
• Try a sport you''ve never done
• Draw/paint if you never do it', 'confidence', '{"Shyness","Lack of self-confidence"}', '{"Self-confidence","Courage","Curiosity"}', 30, 'Every great person started by trying something new. When you try new things, you discover POWERS you didn''t know you had. Courage is like a muscle: the more you use it, the stronger it gets!', 'If you try something new every day for 1 week, you''ll become braver and discover lots of things you like. You''ll surprise yourself!', '{"You''ll discover new talents","You''ll become much braver","You''ll have more interesting things to talk about","You''ll be less afraid of the unknown"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONF-02-EN', 'RAISE YOUR HAND IN CLASS', 'Today, raise your hand AT LEAST 2 times in class to answer or ask a question. Even if you''re not 100% sure.', 'confidence', '{"Shyness","Lack of self-confidence"}', '{"Self-confidence","Courage","Learning"}', 30, 'Raising your hand is showing COURAGE. You''re not afraid to make mistakes and that''s how you learn FASTER. Teachers and classmates respect those who dare to participate.', 'If you raise your hand every day for 1 week, it will become natural and you''ll feel much more comfortable in class. Participation = learning!', '{"You''ll learn much faster","Teachers will notice you positively","You''ll feel more comfortable in class","You''ll dare to speak more easily"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONF-03-EN', 'ACCEPT A CHALLENGE', 'Today, when someone challenges you to something (a game, a race, a bet...), ACCEPT even if you''re afraid to lose.

Example:
• "OK, I accept your challenge!"
• "Let''s try, we''ll see!"', 'confidence', '{"Shyness","Lack of self-confidence","Fear of failure"}', '{"Self-confidence","Courage","Competitiveness"}', 30, 'Great people ACCEPT challenges. You don''t have to win every time, but you have to dare to try. Those who refuse challenges stay in their comfort zone and never grow.', 'If you accept challenges for 1 week, you''ll become much braver and people will see you as someone bold and fun. Win or lose, you gain respect!', '{"You''ll become much braver","People will respect your courage","You''ll improve faster","You''ll be less afraid of losing"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONF-04-EN', 'DO IT YOURSELF', 'Today, do something ALONE that you usually ask someone to help you with (tie your shoes, prepare your snack, solve a problem...).', 'confidence', '{"Lack of self-confidence","Dependence"}', '{"Autonomy","Self-confidence","Problem-solving"}', 30, 'When you do things yourself, you discover you''re CAPABLE. Autonomy is a superpower. Each time you do something alone, you become stronger and more confident.', 'If you do more things alone for 1 week, you''ll be amazed at how capable you are. Independence = power!', '{"You''ll become much more independent","You''ll feel proud of yourself","You''ll need less help","You''ll have more self-confidence"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONF-05-EN', 'SHOW YOUR CREATION', 'Today, show something you created (a drawing, a construction, a story, a game...) to at least 2 people.', 'confidence', '{"Shyness","Lack of self-confidence","Fear of judgment"}', '{"Self-confidence","Creativity","Pride"}', 30, 'Showing what you create is showing your TALENTS. You don''t have to be perfect to share. People who show their work receive encouragement and improve faster!', 'If you show your creations for 1 week, you''ll get lots of encouragement and become more confident in your abilities. Share your talents!', '{"You''ll receive lots of encouragement","You''ll improve faster","You''ll be proud of yourself","People will see your talents"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONF-06-EN', 'CHOOSE FOR THE GROUP', 'Today, when your group needs to make a decision (what game to play, where to go...), PROPOSE what YOU want.

Example:
• "I suggest we play..."
• "What if we did..."', 'confidence', '{"Shyness","Lack of self-confidence"}', '{"Leadership","Self-confidence","Decision-making"}', 30, 'Leaders are those who DARE to propose ideas. You don''t have to always be followed, but you have to dare to suggest. Your opinion counts as much as others''!', 'If you propose your ideas every day for 1 week, you''ll become a natural leader and people will listen to you more. Leadership is learned!', '{"You''ll become a natural leader","People will listen to your ideas","You''ll have more influence","You''ll feel more confident"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONF-07-EN', 'PERFORM IN PUBLIC', 'Today, do something in front of several people (sing, dance, tell a joke, present something...). Even if it''s short!', 'confidence', '{"Shyness","Lack of self-confidence","Fear of judgment"}', '{"Self-confidence","Courage","Public speaking"}', 30, 'Performing in public is MAXIMUM COURAGE. When you dare to do it, you overcome your biggest fear and nothing can stop you anymore. It''s a huge step!', 'If you dare to perform in public for 1 week, you''ll become super comfortable and people will admire your courage. Stage fright disappears with practice!', '{"You''ll become super comfortable in public","People will admire your courage","You''ll be less afraid of judgment","You''ll dare to do bigger things"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONF-08-EN', 'SAY WHAT YOU''RE GOOD AT', 'Today, when someone asks what you''re good at, say AT LEAST 3 things you do well. Without being shy!

Examples:
• "I''m good at drawing"
• "I run fast"
• "I''m good at explaining things"', 'confidence', '{"Lack of self-confidence","Shyness"}', '{"Self-confidence","Self-esteem","Pride"}', 30, 'Recognizing your strengths is NOT bragging, it''s KNOWING yourself. People who know their value attract respect. You have the right to be proud of what you do well!', 'If you recognize your strengths for 1 week, you''ll become much more confident and people will see you as someone who knows their value. Confidence attracts respect!', '{"You''ll have better self-esteem","People will respect you more","You''ll feel more confident","You''ll dare to aim higher"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONF-09-EN', 'WEAR SOMETHING YOU LIKE', 'Today, wear a piece of clothing or accessory you really like, even if it''s different or "not cool."

Examples:
• That t-shirt with your favorite character
• Those colorful shoes
• That original hat', 'confidence', '{"Shyness","Fear of judgment"}', '{"Self-confidence","Authenticity","Self-expression"}', 30, 'Assuming your style is assuming WHO YOU ARE. People who dare to be themselves attract true friends. Your uniqueness is your strength, not a weakness!', 'If you assume your style for 1 week, you''ll feel freer and attract people who love you for who you are. Authenticity is magnetic!', '{"You''ll feel freer to be yourself","You''ll attract true friends","People will see you as original","You''ll be less afraid of judgment"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONF-10-EN', 'LEAD AN ACTIVITY', 'Today, propose to lead an activity with your friends (organize a game, explain rules, lead a team...).

Example:
• "I can be the captain if you want"
• "Let me explain the rules"', 'confidence', '{"Shyness","Lack of self-confidence"}', '{"Leadership","Self-confidence","Organization"}', 30, 'Leaders are those who TAKE INITIATIVES. When you lead, you show you''re capable and people trust you. Leadership is learned by practicing!', 'If you take initiatives to lead for 1 week, you''ll become a natural leader and people will want you in their team. Leaders are made, not born!', '{"You''ll become a natural leader","People will want you in their team","You''ll feel more confident","You''ll develop leadership skills"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONF-11-EN', 'FILM YOURSELF', 'Today, film yourself doing something (explaining something, showing a talent, telling a story...) and watch it.', 'confidence', '{"Lack of self-confidence","Shyness"}', '{"Self-confidence","Self-acceptance","Self-expression"}', 30, 'Watching yourself on video is POWERFUL. You see yourself as others see you and you realize you''re better than you think! It''s a tool champions use.', 'If you film yourself for 1 week, you''ll become much more comfortable with your image and you''ll improve faster. Self-observation = progress!', '{"You''ll be more comfortable with your image","You''ll see your strengths","You''ll improve faster","You''ll be less self-conscious"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONF-12-EN', 'CELEBRATE A SUCCESS', 'Today, when you succeed at something (even small), CELEBRATE it! Say "Yes!" with a gesture of victory.

Examples:
• Finished homework → 👊 "Yes, I did it!"
• Won a game → 🙌 "I''m the best!"
• Good grade → ✌️ "Awesome!"', 'confidence', '{"Lack of self-confidence"}', '{"Self-confidence","Self-esteem","Positive mindset"}', 30, 'Celebrating your successes PROGRAMS your brain for success. When you celebrate, you tell your brain "I''m capable!" and it makes you want to succeed more. Champions celebrate!', 'If you celebrate every success for 1 week, you''ll feel much more confident and motivated. Success attracts more success!', '{"You''ll feel much more motivated","You''ll have better self-esteem","You''ll succeed more often","You''ll have a winning mindset"}', NULL, 'en');


-- 😢 ÉMOTIONS (10 challenges) - ENGLISH TRANSLATIONS

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('EMO-01-EN', 'NAME YOUR EMOTION', 'Today, each time you feel a STRONG emotion (anger, joy, sadness, fear...), say OUT LOUD what you feel.

Examples:
• "I feel angry because..."
• "I feel happy because..."
• "I feel sad because..."', 'emotions', '{"Anger management","Anxiety","Impulsivity"}', '{"Emotion management","Self-awareness","Communication"}', 30, 'Naming your emotions is the FIRST STEP to controlling them. When you say "I''m angry," your anger becomes smaller. It''s a champion technique!', 'If you name your emotions every day for 1 week, you''ll control them much better and you''ll feel calmer. Understanding = controlling!', '{"You''ll control your emotions better","You''ll feel calmer","People will understand you better","You''ll be less overwhelmed by emotions"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('EMO-02-EN', 'BREATHE 5 TIMES', 'Today, when you feel anger or stress rising, STOP and breathe DEEPLY 5 times. Count in your head.

Technique:
• Breathe in through nose (5 seconds)
• Hold (2 seconds)
• Breathe out through mouth (5 seconds)
• Repeat 5 times', 'emotions', '{"Anger management","Anxiety","Stress"}', '{"Emotion management","Self-control","Calm"}', 30, 'Deep breathing is a SUPERPOWER. It tells your brain "It''s okay, calm down." Top athletes use it before competing. You just learned a pro technique!', 'If you breathe deeply when stressed for 1 week, it will become a reflex and you''ll be much calmer. Breathing = controlling!', '{"You''ll be much calmer","You''ll control your anger better","You''ll make better decisions","You''ll feel more peaceful"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('EMO-03-EN', 'WAIT 10 SECONDS', 'Today, when you feel like yelling or hitting, WAIT 10 seconds before reacting. Count slowly to 10.

Technique:
• Feel the anger
• Count to 10 slowly
• THEN decide what to do', 'emotions', '{"Anger management","Impulsivity"}', '{"Self-control","Emotion management","Reflection"}', 30, 'The 10 seconds are MAGICAL. They let your brain think instead of just reacting. People who wait before reacting are STRONG, not weak.', 'If you wait 10 seconds before reacting for 1 week, you''ll make much better decisions and have fewer regrets. Patience = power!', '{"You''ll make better decisions","You''ll have fewer regrets","People will respect your self-control","You''ll have fewer conflicts"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('EMO-04-EN', 'WRITE YOUR EMOTIONS', 'Today, write on paper (or tablet) what you feel when you have a strong emotion. Write EVERYTHING that comes to mind.

Example:
• "I''m angry because Lucas took my..."
• "I''m sad because..."', 'emotions', '{"Anger management","Anxiety","Sadness"}', '{"Emotion management","Self-expression","Writing"}', 30, 'Writing your emotions is POWERFUL. It gets them out of your head and they hurt less. It''s a technique therapists use. You''re becoming an expert!', 'If you write your emotions for 1 week, you''ll feel much lighter and understand yourself better. Writing = releasing!', '{"You''ll feel lighter","You''ll understand yourself better","Your emotions will hurt less","You''ll have fewer emotional outbursts"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('EMO-05-EN', 'FIND THE TRIGGER', 'Today, when you feel a strong emotion, ask yourself: "What exactly made me feel this?"

Examples:
• "I''m angry because he said..."
• "I''m stressed because I have to..."', 'emotions', '{"Anger management","Anxiety"}', '{"Self-awareness","Emotion management","Analysis"}', 30, 'Understanding WHAT triggers your emotions is KEY. When you know, you can prepare or avoid it. It''s becoming an expert of yourself!', 'If you identify your triggers for 1 week, you''ll anticipate your emotions and control them before they explode. Knowledge = power!', '{"You''ll anticipate your emotions","You''ll control them better","You''ll know yourself better","You''ll have fewer emotional surprises"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('EMO-06-EN', 'TALK ABOUT YOUR EMOTIONS', 'Today, talk to someone you trust (parent, friend) about what you''re feeling. Without being ashamed.

Example:
• "I feel sad because..."
• "I''m stressed about..."', 'emotions', '{"Anxiety","Sadness","Isolation"}', '{"Communication","Emotion management","Trust"}', 30, 'Talking about emotions is COURAGEOUS. When you share, you feel lighter and people can help you. Strong people talk about what they feel!', 'If you talk about your emotions for 1 week, you''ll feel much less alone and people will understand you better. Sharing = lightening!', '{"You''ll feel less alone","People will understand you better","You''ll receive help and support","You''ll feel lighter"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('EMO-07-EN', 'DO SOMETHING THAT CALMS YOU', 'Today, when you feel stressed or sad, do an activity that CALMS you (draw, listen to music, play, go outside...).

Examples:
• Draw
• Listen to your favorite music
• Play with your favorite game
• Go outside', 'emotions', '{"Anxiety","Stress","Sadness"}', '{"Emotion management","Self-care","Coping strategies"}', 30, 'Having activities that calm you is ESSENTIAL. It''s your emotional first aid kit. You just discovered your personal tool for feeling better!', 'If you use your calming activities for 1 week, you''ll have powerful tools to feel better anytime. Self-care = strength!', '{"You''ll have tools to feel better","You''ll be less overwhelmed by emotions","You''ll feel calmer more often","You''ll know how to take care of yourself"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('EMO-08-EN', 'SAY SOMETHING POSITIVE', 'Today, when you feel negative emotions, say OUT LOUD 3 POSITIVE things about yourself or your day.

Examples:
• "I''m good at..."
• "Today I succeeded at..."
• "I love my..."', 'emotions', '{"Sadness","Anxiety","Low self-esteem"}', '{"Positive mindset","Self-esteem","Resilience"}', 30, 'Positive words change your MOOD. When you say positive things, your brain believes them and you feel better. It''s a scientifically proven technique!', 'If you say positive things every day for 1 week, you''ll become much more optimistic and happy. Positivity = magnetic!', '{"You''ll be more optimistic","You''ll feel happier","You''ll attract more positivity","You''ll bounce back faster"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('EMO-09-EN', 'ACCEPT YOUR EMOTION', 'Today, when you feel an emotion (even negative), tell yourself: "It''s okay to feel this. It''s normal."

Examples:
• "It''s okay to be sad"
• "It''s normal to be angry"
• "I have the right to feel this"', 'emotions', '{"Anxiety","Guilt","Self-judgment"}', '{"Self-acceptance","Emotion management","Compassion"}', 30, 'ALL emotions are VALID. You have the right to feel what you feel. When you accept your emotions, they hurt less. Self-acceptance is a superpower!', 'If you accept your emotions for 1 week, you''ll feel much freer and less guilty. Acceptance = peace!', '{"You''ll feel less guilty","Your emotions will hurt less","You''ll be kinder to yourself","You''ll feel freer"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('EMO-10-EN', 'SMILE AT YOURSELF', 'Today, when you feel sad or stressed, look at yourself in the mirror and SMILE for 30 seconds. Even if it''s forced!', 'emotions', '{"Sadness","Stress","Low mood"}', '{"Positive mindset","Self-care","Mood regulation"}', 30, 'Smiling (even forced) tells your brain "I''m happy!" and your brain BELIEVES it. It''s called facial feedback. Champions use it!', 'If you smile at yourself for 1 week, you''ll feel happier and more positive. Your smile is a powerful tool!', '{"You''ll feel happier","You''ll be more positive","You''ll have better days","You''ll be less affected by stress"}', NULL, 'en');


-- 📅 ORGANISATION (8 challenges) - ENGLISH TRANSLATIONS

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('ORG-01-EN', 'PLAN YOUR DAY', 'Today, write on paper (or tablet) 3 THINGS you want to do today. In order of priority.

Example:
1. Finish homework
2. Play your favorite game
3. Call your friend', 'organization', '{"Procrastination","Disorganization"}', '{"Organization","Planning","Time management"}', 30, 'Planning your day is what SUCCESSFUL people do. When you write what you want to do, you do 3X more things. Planning = power!', 'If you plan your day for 1 week, you''ll accomplish much more and feel prouder. Organization = efficiency!', '{"You''ll accomplish much more","You''ll feel prouder","You''ll waste less time","You''ll be more efficient"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('ORG-02-EN', 'TIDY FOR 10 MINUTES', 'Today, tidy your room (or space) for EXACTLY 10 minutes. Set a timer and GO!

What to tidy:
• Toys/games
• Clothes
• School stuff
• Desk', 'organization', '{"Disorganization","Procrastination"}', '{"Organization","Discipline","Environment"}', 30, 'A tidy space = a tidy mind. When you tidy, you feel better and work better. 10 minutes a day = a clean room all the time!', 'If you tidy 10 minutes a day for 1 week, your room will always be clean and you''ll feel much better. Order = calm!', '{"You''ll have a cleaner room","You''ll feel calmer","You''ll find things easier","You''ll work better"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('ORG-03-EN', 'PREPARE YOUR BAG', 'Today, prepare your school bag (or activity bag) THE NIGHT BEFORE. Check you have everything.

Checklist:
• Homework
• Books
• Pencil case
• Snack', 'organization', '{"Disorganization","Stress"}', '{"Organization","Anticipation","Preparation"}', 30, 'Preparing the night before = a stress-free morning. You don''t forget anything and you start the day STRONG. It''s a champion habit!', 'If you prepare your bag the night before for 1 week, your mornings will be much calmer and you''ll forget nothing. Preparation = peace!', '{"You''ll have calmer mornings","You''ll forget nothing","You''ll be less stressed","You''ll start the day better"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('ORG-04-EN', 'ONE TASK AT A TIME', 'Today, when you do something, focus on ONE THING at a time. No distractions.

Examples:
• Homework → ONLY homework
• Playing → ONLY playing
• Eating → ONLY eating', 'organization', '{"Concentration difficulty","Procrastination"}', '{"Focus","Concentration","Efficiency"}', 30, 'Doing ONE thing at a time makes you 10X more efficient. Your brain works better when it focuses. Multitasking is a myth!', 'If you focus on one thing at a time for 1 week, you''ll accomplish much more in less time. Focus = superpower!', '{"You''ll be much more efficient","You''ll accomplish more in less time","You''ll make fewer mistakes","You''ll enjoy more what you do"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('ORG-05-EN', 'SET A TIME LIMIT', 'Today, when you do an activity (play, homework, screens...), set a TIME LIMIT before starting.

Examples:
• "I play for 30 minutes"
• "I do homework for 20 minutes"
• Use a timer!', 'organization', '{"Screen addiction","Procrastination"}', '{"Time management","Self-discipline","Control"}', 30, 'Setting limits is being the BOSS of your time. When you set a time, you respect it and you control your life. It''s a sign of strength!', 'If you set time limits for 1 week, you''ll control your time much better and do everything you want. Time management = freedom!', '{"You''ll control your time better","You''ll do more varied things","You''ll respect your commitments","You''ll be more balanced"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('ORG-06-EN', 'FINISH WHAT YOU START', 'Today, choose ONE thing to do and FINISH it completely before starting something else.

Examples:
• Finish your drawing
• Complete your Lego
• Finish your homework', 'organization', '{"Procrastination","Lack of perseverance"}', '{"Perseverance","Accomplishment","Discipline"}', 30, 'Finishing what you start is a WINNER quality. When you finish, you feel proud and strong. Finishers succeed in life!', 'If you finish what you start for 1 week, you''ll feel much prouder and accomplish more. Completion = satisfaction!', '{"You''ll feel prouder","You''ll accomplish more things","You''ll have better self-discipline","You''ll be seen as reliable"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('ORG-07-EN', 'PUT THINGS IN THEIR PLACE', 'Today, EVERY TIME you use something, put it back in its place immediately after using it.

Examples:
• Toys → in toy box
• Clothes → in closet
• Game → on shelf', 'organization', '{"Disorganization"}', '{"Organization","Discipline","Habits"}', 30, 'Putting things back immediately = never tidying for hours! It''s the 2-second rule. Do it NOW and it''s done. Simplicity = genius!', 'If you put things back immediately for 1 week, it will become automatic and your space will always be tidy. Good habits = easy life!', '{"Your space will always be tidy","You''ll waste less time tidying","You''ll find things easier","You''ll feel calmer"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('ORG-08-EN', 'MAKE A TO-DO LIST', 'Today, write a list of 3-5 things you MUST do. Check them off when done.

Format:
□ Thing 1
□ Thing 2
□ Thing 3
✅ When done!', 'organization', '{"Procrastination","Disorganization"}', '{"Organization","Planning","Satisfaction"}', 30, 'To-do lists are POWERFUL. When you check things off, your brain releases dopamine (happiness hormone). Organization = pleasure!', 'If you make to-do lists for 1 week, you''ll accomplish much more and feel satisfied. Checking off = winning!', '{"You''ll accomplish much more","You''ll feel satisfied","You''ll forget nothing","You''ll be more organized"}', NULL, 'en');


-- 👫 RELATIONS SOCIALES (10 challenges) + 🧩 RÉSOLUTION PROBLÈMES (8 challenges) - ENGLISH TRANSLATIONS

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SOC-01-EN', 'INCLUDE SOMEONE', 'Today, invite someone who is alone to play or work with you and your group.

Example:
• "Do you want to play with us?"
• "Come join us!"', 'social', '{"Empathy","Social difficulty"}', '{"Empathy","Inclusion","Leadership"}', 30, 'Including others is a LEADER quality. When you include, you change someone''s day and you show greatness. People never forget those who included them!', 'If you include people for 1 week, you''ll make lots of friends and be seen as someone kind. Inclusion = impact!', '{"You''ll make lots of friends","You''ll be seen as kind","You''ll change people''s days","You''ll feel good"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SOC-02-EN', 'DEFEND SOMEONE', 'Today, if you see someone being teased or criticized, DEFEND them (without violence).

Examples:
• "Stop, that''s not cool"
• "Leave them alone"
• "I don''t think that''s funny"', 'social', '{"Empathy","Courage"}', '{"Courage","Empathy","Justice"}', 30, 'Defending others is being a HERO. It takes courage and people never forget those who defended them. You just showed you''re strong!', 'If you defend people for 1 week, you''ll be respected and admired. Courage = greatness!', '{"You''ll be respected and admired","You''ll make strong friendships","You''ll be seen as brave","You''ll feel proud"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SOC-03-EN', 'SHARE SOMETHING', 'Today, share something you have with someone (a snack, a toy, your turn...).

Examples:
• Share your snack
• Lend a toy
• Let someone go first', 'social', '{"Egocentrism","Social difficulty"}', '{"Generosity","Empathy","Sharing"}', 30, 'Sharing is showing you think of others. When you share, you receive more in return. Generosity attracts generosity!', 'If you share for 1 week, you''ll see people share with you too. Sharing = multiplying!', '{"People will share with you","You''ll make better friends","You''ll be seen as generous","You''ll feel good"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SOC-04-EN', 'ORGANIZE A GROUP ACTIVITY', 'Today, organize an activity with several friends (a game, a sport, a project...).

Example:
• "Who wants to play hide and seek?"
• "Let''s build something together!"', 'social', '{"Shyness","Leadership"}', '{"Leadership","Organization","Social relationships"}', 30, 'Organizers are natural leaders. When you organize, you show initiative and people follow you. Leadership is learned by doing!', 'If you organize activities for 1 week, you''ll become a natural leader and people will want to be in your team. Initiative = power!', '{"You''ll become a natural leader","People will follow you","You''ll have more influence","You''ll feel confident"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SOC-05-EN', 'HELP WITHOUT BEING ASKED', 'Today, help someone WITHOUT them asking (do a chore, help with work, carry something...).

Examples:
• Help set the table
• Help a classmate
• Carry something heavy', 'social', '{"Empathy","Egocentrism"}', '{"Empathy","Generosity","Initiative"}', 30, 'Helping without being asked is being PROACTIVE. You don''t wait to be asked, you see and act. That''s what great people do!', 'If you help proactively for 1 week, people will love you and help you more. Generosity = reciprocity!', '{"People will love you","You''ll receive more help","You''ll be seen as kind","You''ll feel useful"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SOC-06-EN', 'MAKE PEACE', 'Today, if two friends are arguing, try to make PEACE between them.

Example:
• "Come on, you''re friends, let''s talk"
• "I think there''s a misunderstanding"', 'social', '{"Empathy","Conflict resolution"}', '{"Mediation","Communication","Empathy"}', 30, 'Peacemakers are RESPECTED. When you help people reconcile, you show maturity and people trust you. It''s a rare quality!', 'If you make peace for 1 week, you''ll be seen as wise and trustworthy. Mediation = respect!', '{"You''ll be seen as wise","People will trust you","You''ll have fewer conflicts around you","You''ll feel useful"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SOC-07-EN', 'REMEMBER SOMETHING ABOUT SOMEONE', 'Today, remember and mention something personal about someone (what they like, what they did, what they said...).

Example:
• "How did your match go?"
• "Did you finish your drawing?"
• "How''s your dog?"', 'social', '{"Social difficulty","Empathy"}', '{"Empathy","Attention","Social relationships"}', 30, 'Remembering details about people shows they MATTER to you. People love when you remember things about them. It''s how deep friendships are built!', 'If you remember details about people for 1 week, your friendships will become much deeper. Attention = love!', '{"You''ll have deeper friendships","People will feel important","You''ll be appreciated","You''ll create strong bonds"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SOC-08-EN', 'CREATE A GROUP', 'Today, create a group for something (a game, a project, a club...) and invite several people.

Example:
• "Let''s form a Minecraft team!"
• "Who wants to start a drawing club?"', 'social', '{"Shyness","Leadership"}', '{"Leadership","Initiative","Social relationships"}', 30, 'Creating groups is what LEADERS do. You don''t wait to be invited, you create. That''s how the best things start!', 'If you create groups for 1 week, you''ll become a recognized leader and have lots of friends. Creation = leadership!', '{"You''ll be a recognized leader","You''ll have lots of friends","You''ll have more influence","You''ll create things"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SOC-09-EN', 'SMILE AT 5 PEOPLE', 'Today, smile sincerely at 5 different people you see (classmates, family, strangers...).', 'social', '{"Shyness","Social difficulty"}', '{"Social relationships","Positivity","Connection"}', 30, 'A smile is POWERFUL. It changes people''s mood and makes you approachable. People love those who smile. It''s free and magical!', 'If you smile at people for 1 week, you''ll see people smile back and be nicer. Smile = magnet!', '{"People will be nicer to you","You''ll make friends easier","You''ll feel happier","You''ll brighten people''s days"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SOC-10-EN', 'INVITE SOMEONE HOME', 'Today, invite your friend or someone else to come to your house (to play, work, eat...).

Example:
• "Do you want to come to my house Saturday?"
• "Do you want to come play?"', 'social', '{"Shyness","Social difficulty"}', '{"Social relationships","Initiative","Friendship"}', 30, 'Inviting people home is a sign of TRUST. You open your world to them and it creates strong bonds. Hospitality = friendship!', 'If you invite people home for 1 week, your friendships will become much stronger. Opening your home = opening your heart!', '{"You''ll have stronger friendships","You''ll have more fun","People will invite you too","You''ll feel connected"}', NULL, 'en');

-- 🧩 RÉSOLUTION DE PROBLÈMES (8 challenges) - ENGLISH TRANSLATIONS

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('PROB-01-EN', 'FIND 3 SOLUTIONS', 'Today, when you have a problem, find 3 DIFFERENT solutions before choosing one.

Example format:
• Solution 1: ...
• Solution 2: ...
• Solution 3: ...
• I choose: ...', 'problem_solving', '{"Impulsivity","Lack of reflection"}', '{"Critical thinking","Creativity","Problem-solving"}', 30, 'Great minds always have SEVERAL solutions. When you find 3 solutions, you choose the best one, not the first. It''s a genius technique!', 'If you find 3 solutions for 1 week, you''ll make much better decisions and solve problems faster. Creativity = power!', '{"You''ll make better decisions","You''ll solve problems faster","You''ll be more creative","You''ll be seen as smart"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('PROB-02-EN', 'ASK FOR ADVICE', 'Today, when you have a problem, ask someone BEFORE deciding what to do.

Examples:
• "What would you do?"
• "Do you have an idea?"
• "What do you think?"', 'problem_solving', '{"Impulsivity","Pride"}', '{"Wisdom","Humility","Problem-solving"}', 30, 'Asking for advice is being WISE. Great leaders always ask for advice before deciding. Two brains are better than one!', 'If you ask for advice for 1 week, you''ll make much better decisions and learn from others. Wisdom = listening!', '{"You''ll make better decisions","You''ll learn from others","People will appreciate being asked","You''ll avoid mistakes"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('PROB-03-EN', 'ANALYZE THE PROBLEM', 'Today, when you have a problem, write or say OUT LOUD:
1. What''s the EXACT problem?
2. What caused it?
3. What can I do?', 'problem_solving', '{"Impulsivity","Confusion"}', '{"Analysis","Critical thinking","Clarity"}', 30, 'Analyzing problems is what EXPERTS do. When you understand the problem well, the solution becomes obvious. Analysis = clarity!', 'If you analyze problems for 1 week, you''ll solve them much faster and better. Understanding = solving!', '{"You''ll solve problems faster","You''ll make fewer mistakes","You''ll be more efficient","You''ll be seen as smart"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('PROB-04-EN', 'TRY A NEW METHOD', 'Today, if something doesn''t work, try a DIFFERENT way of doing it.

Examples:
• Different technique
• Different order
• Different tool
• Ask someone else', 'problem_solving', '{"Stubbornness","Frustration"}', '{"Flexibility","Creativity","Adaptability"}', 30, 'Insanity is doing the same thing and expecting different results. When you try differently, you find solutions. Flexibility = intelligence!', 'If you try new methods for 1 week, you''ll become much more resourceful and succeed more. Adaptability = success!', '{"You''ll be more resourceful","You''ll succeed more often","You''ll be less frustrated","You''ll be more creative"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('PROB-05-EN', 'BREAK IT DOWN', 'Today, when you have a BIG problem, break it into SMALL steps.

Example:
Big problem: "I have lots of homework"
→ Step 1: Math (15 min)
→ Step 2: French (20 min)
→ Step 3: Reading (10 min)', 'problem_solving', '{"Overwhelm","Procrastination"}', '{"Planning","Organization","Problem-solving"}', 30, 'Every big problem is just LOTS OF small problems. When you break it down, it becomes easy. That''s how mountains are climbed!', 'If you break down problems for 1 week, you''ll be much less overwhelmed and accomplish more. Division = simplification!', '{"You''ll be less overwhelmed","You''ll accomplish more","You''ll feel more in control","You''ll tackle bigger challenges"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('PROB-06-EN', 'LEARN FROM THE MISTAKE', 'Today, when you make a mistake, ask yourself: "What can I LEARN from this?"

Questions:
• What went wrong?
• Why did it happen?
• What will I do differently next time?', 'problem_solving', '{"Fear of failure","Frustration"}', '{"Growth mindset","Learning","Resilience"}', 30, 'Mistakes are TEACHERS. When you learn from mistakes, you become better. Champions make mistakes but don''t repeat them!', 'If you learn from mistakes for 1 week, you''ll improve super fast and fear mistakes less. Mistakes = opportunities!', '{"You''ll improve much faster","You''ll fear mistakes less","You''ll be more resilient","You''ll become excellent"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('PROB-07-EN', 'USE AVAILABLE RESOURCES', 'Today, when you have a problem, use ALL resources available (internet, books, people, apps...).

Examples:
• Search YouTube
• Ask an adult
• Look in a book
• Use an app', 'problem_solving', '{"Lack of resourcefulness"}', '{"Resourcefulness","Research","Independence"}', 30, 'Resources are EVERYWHERE. Smart people use all tools available. You live in an age where you can learn anything. Use it!', 'If you use all resources for 1 week, you''ll solve problems much faster and become super resourceful. Resources = power!', '{"You''ll solve problems faster","You''ll be more independent","You''ll learn more","You''ll be seen as resourceful"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('PROB-08-EN', 'STAY CALM FACING A PROBLEM', 'Today, when you have a problem, take 5 DEEP BREATHS before trying to solve it.

Technique:
• See the problem
• Breathe 5 times
• Then think about solutions', 'problem_solving', '{"Impulsivity","Stress"}', '{"Self-control","Calm","Problem-solving"}', 30, 'Calm minds solve problems BETTER. When you breathe, your brain thinks better. Staying calm is a champion superpower!', 'If you stay calm facing problems for 1 week, you''ll make much better decisions. Calm = clarity!', '{"You''ll make better decisions","You''ll be less stressed","You''ll solve problems better","You''ll be more respected"}', NULL, 'en');


-- 🎯 DIVERS (17 challenges) + 🎯 CONCENTRATION (15 challenges) - ENGLISH TRANSLATIONS

-- DIVERS challenges are omitted here for brevity, jumping to key themes...
-- Actually, let me generate them properly. Starting with partial DIVERS:

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('DIV-01-EN', 'TRY A NEW FOOD', 'Today, taste a food you''ve NEVER tried before or that you said you didn''t like.', 'personal_growth', '{"Rigidity","Fear of new things"}', '{"Openness","Courage","Discovery"}', 30, 'Trying new things opens DOORS. Your tastes change and you might discover you love it! Openness = growth!', 'If you try new foods for 1 week, you''ll discover lots of things you like. Openness = richness!', '{"You''ll discover new things you like","You''ll be more open","You''ll eat more varied","You''ll be braver"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('DIV-02-EN', 'READ FOR 15 MINUTES', 'Today, read a book (or comic, manga...) for AT LEAST 15 minutes. Set a timer!', 'personal_growth', '{"Screen addiction","Concentration difficulty"}', '{"Reading","Concentration","Learning"}', 30, 'Reading develops your BRAIN like nothing else. 15 minutes a day = 100 books per year! It''s a millionaire habit!', 'If you read 15 minutes a day for 1 week, you''ll love it more and your brain will be sharper. Reading = power!', '{"Your brain will be sharper","You''ll learn faster","You''ll have a richer vocabulary","You''ll have better concentration"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('DIV-03-EN', 'DRINK 6 GLASSES OF WATER', 'Today, drink AT LEAST 6 glasses of water. Track them on paper!

Format:
💧💧💧💧💧💧', 'health', '{"Lack of self-care"}', '{"Health","Self-care","Discipline"}', 30, 'Water is FUEL for your brain. When you''re well-hydrated, you think better and have more energy. 80% of your brain is water!', 'If you drink enough water for 1 week, you''ll have more energy and better concentration. Hydration = performance!', '{"You''ll have more energy","You''ll concentrate better","You''ll be healthier","You''ll feel better"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('DIV-04-EN', 'MOVE FOR 20 MINUTES', 'Today, move your body for 20 minutes (run, jump, dance, sport, play outside...).', 'health', '{"Sedentary lifestyle","Low energy"}', '{"Health","Energy","Physical activity"}', 30, 'Moving your body gives you ENERGY. Exercise releases endorphins (happiness hormones). Athletes succeed because they move!', 'If you move 20 minutes a day for 1 week, you''ll feel much more energetic and happy. Movement = life!', '{"You''ll have more energy","You''ll be happier","You''ll be healthier","You''ll sleep better"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('DIV-05-EN', 'LEARN SOMETHING NEW', 'Today, learn ONE NEW thing (a word, a fact, a technique, a skill...).

Examples:
• A word in another language
• How something works
• A magic trick
• A fact about animals', 'personal_growth', '{"Lack of curiosity"}', '{"Learning","Curiosity","Growth"}', 30, 'Learning something new every day makes you SMARTER. In 1 year = 365 new things! Curiosity is the engine of success!', 'If you learn something new every day for 1 week, your brain will be super sharp. Learning = growing!', '{"You''ll be smarter","Your brain will be sharper","You''ll be more interesting","You''ll love learning"}', NULL, 'en');

-- Continuing with more DIVERS... (abbreviated for space - would continue with all 17)

-- 🎯 CONCENTRATION (15 challenges) - Samples shown

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONC-01-EN', 'NO PHONE FOR 1 HOUR', 'Today, turn off your phone (or put it in another room) for 1 FULL HOUR. Do something else!

Ideas:
• Play
• Read
• Draw
• Talk with family', 'concentration', '{"Screen addiction","Phone dependence"}', '{"Self-control","Focus","Digital detox"}', 30, 'Your phone is designed to DISTRACT you. When you turn it off, your brain breathes and you reconnect with real life. Freedom = power!', 'If you disconnect 1 hour a day for 1 week, you''ll realize how much time you gain and how much better you feel. Disconnecting = living!', '{"You''ll have more free time","You''ll be more present","You''ll have better concentration","You''ll feel freer"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONC-02-EN', 'POMODORO 25 MINUTES', 'Today, work or study for 25 minutes NON-STOP. Then take a 5-minute break.

Technique:
• Set timer to 25 min
• Work with NO interruptions
• Break 5 min
• Repeat!', 'concentration', '{"Concentration difficulty","Procrastination"}', '{"Focus","Productivity","Time management"}', 30, 'The Pomodoro technique is used by TOP students and professionals. 25 minutes = maximum concentration. It''s a scientifically proven method!', 'If you use Pomodoro for 1 week, you''ll accomplish 3X more in less time. Productivity = technique!', '{"You''ll accomplish much more","You''ll concentrate better","You''ll be less tired","You''ll love working"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONC-03-EN', 'ONE APP AT A TIME', 'Today, when you use screens, use ONLY ONE app/game at a time. No switching!

Example:
• If you play → ONLY play
• If you watch → ONLY watch
• Finish before switching!', 'concentration', '{"Screen addiction","Concentration difficulty"}', '{"Focus","Self-discipline","Attention"}', 30, 'Constantly switching DESTROYS your concentration. Focusing on one thing at a time makes you enjoy it MORE. Mono-tasking = pleasure!', 'If you mono-task for 1 week, you''ll enjoy more what you do and concentrate better. Focus = quality!', '{"You''ll enjoy more what you do","You''ll concentrate better","You''ll be less scattered","You''ll finish things"}', NULL, 'en');


-- Continuation CONCENTRATION + DIVERS complets

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONC-04-EN', 'MEDITATION 5 MINUTES', 'Today, sit quietly for 5 minutes and focus on your BREATHING. Nothing else.

Technique:
• Sit comfortably
• Close eyes
• Breathe calmly
• If your mind wanders, come back to breathing', 'concentration', '{"Anxiety","Concentration difficulty","Stress"}', '{"Meditation","Focus","Calm"}', 30, 'Meditation is training for your BRAIN. 5 minutes a day = super concentration. Champions meditate before competing!', 'If you meditate 5 minutes a day for 1 week, you''ll be much calmer and concentrate better. Meditation = superpower!', '{"You''ll be much calmer","You''ll concentrate better","You''ll be less stressed","Your mind will be clearer"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONC-05-EN', 'FINISH BEFORE STARTING', 'Today, FINISH what you''re doing before starting something new. No interruptions!

Examples:
• Finish your game before eating
• Finish homework before playing
• Finish your drawing before watching', 'concentration', '{"Concentration difficulty","Impulsivity"}', '{"Focus","Completion","Discipline"}', 30, 'Finishing before starting is a WINNER habit. Your brain loves completing things. Completion = satisfaction!', 'If you finish before starting for 1 week, you''ll accomplish much more. Completion = power!', '{"You''ll accomplish much more","You''ll feel more satisfied","You''ll concentrate better","You''ll be more efficient"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONC-06-EN', 'CLEAN WORKSPACE', 'Today, before working or playing, CLEAN your workspace completely. Nothing on the table except what you need!', 'concentration', '{"Concentration difficulty","Disorganization"}', '{"Focus","Organization","Environment"}', 30, 'A clean space = a clear mind. When your workspace is clean, your brain focuses BETTER. It''s a productivity secret!', 'If you clean your workspace before working for 1 week, you''ll concentrate much better. Order = clarity!', '{"You''ll concentrate much better","You''ll be more efficient","You''ll feel calmer","You''ll find things easier"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONC-07-EN', 'NO MUSIC WHILE WORKING', 'Today, work or study in COMPLETE SILENCE. No music, no TV, no sounds!', 'concentration', '{"Concentration difficulty","Distraction"}', '{"Focus","Silence","Productivity"}', 30, 'Silence lets your brain work at MAXIMUM. Music divides your attention. Try it and see the difference!', 'If you work in silence for 1 week, you''ll see you concentrate much better. Silence = performance!', '{"You''ll concentrate much better","You''ll learn faster","You''ll make fewer mistakes","You''ll finish faster"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONC-08-EN', 'FOCUS ON THE SPEAKER', 'Today, when someone talks to you, look at them and focus ONLY on what they''re saying. Nothing else!', 'concentration', '{"Concentration difficulty","Distraction"}', '{"Focus","Active listening","Respect"}', 30, 'Focusing on one person is showing RESPECT. You also understand better and remember more. Attention = power!', 'If you focus on speakers for 1 week, you''ll understand better and people will appreciate you. Focus = respect!', '{"You''ll understand better","You''ll remember more","People will appreciate you","You''ll learn more"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONC-09-EN', 'SINGLE-TASK HOMEWORK', 'Today, do your homework ONE SUBJECT at a time. Finish one before starting another!

Order:
1. Choose a subject
2. Finish it COMPLETELY
3. Then move to next', 'concentration', '{"Concentration difficulty","Procrastination"}', '{"Focus","Organization","Productivity"}', 30, 'Single-tasking makes you 5X more efficient. Your brain loves focusing on ONE thing. It''s the secret of excellent students!', 'If you single-task for 1 week, you''ll finish homework much faster. Focus = speed!', '{"You''ll finish homework faster","You''ll make fewer mistakes","You''ll understand better","You''ll have more free time"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONC-10-EN', 'SET A FOCUS GOAL', 'Today, before starting an activity, say OUT LOUD: "I will focus on this for X minutes."

Example:
• "I will focus on math for 20 minutes"
• "I will focus on this game for 30 minutes"', 'concentration', '{"Concentration difficulty","Lack of intention"}', '{"Focus","Intention","Commitment"}', 30, 'Announcing your intention PROGRAMS your brain. When you say it, you commit and you do it. It''s a champion technique!', 'If you set focus goals for 1 week, you''ll concentrate much better. Intention = action!', '{"You''ll concentrate much better","You''ll respect your commitments","You''ll be more disciplined","You''ll accomplish more"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONC-11-EN', 'OBSERVE DETAILS', 'Today, choose an object and observe it for 2 minutes. Notice ALL the details (colors, shapes, texture...).', 'concentration', '{"Concentration difficulty","Distraction"}', '{"Attention","Observation","Mindfulness"}', 30, 'Observing details trains your ATTENTION. It''s a monk exercise. Your concentration muscle gets stronger!', 'If you practice observing for 1 week, your attention will be much sharper. Observation = concentration!', '{"Your attention will be sharper","You''ll notice more things","You''ll be more present","You''ll concentrate better"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONC-12-EN', 'COUNT TO 100', 'Today, count from 1 to 100 OUT LOUD without making mistakes. If you make a mistake, start over!', 'concentration', '{"Concentration difficulty","Impulsivity"}', '{"Focus","Patience","Precision"}', 30, 'Counting to 100 requires TOTAL focus. It''s a simple but powerful exercise. Your brain learns to stay focused!', 'If you do focus exercises for 1 week, your concentration will improve dramatically. Practice = mastery!', '{"Your concentration will improve","You''ll be more patient","You''ll make fewer mistakes","Your mind will be stronger"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONC-13-EN', 'READ WITHOUT REREADING', 'Today, when you read, read EACH sentence once. Don''t reread. Focus MAXIMUM the first time!', 'concentration', '{"Concentration difficulty","Distraction"}', '{"Focus","Reading","Attention"}', 30, 'Reading without rereading forces you to focus MAXIMUM. Your brain learns to concentrate intensely. It''s brain training!', 'If you read with maximum focus for 1 week, you''ll read faster and remember more. Focus = efficiency!', '{"You''ll read faster","You''ll remember more","Your concentration will improve","You''ll enjoy reading more"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONC-14-EN', 'SILENT TIME', 'Today, spend 30 minutes in TOTAL SILENCE (no talking, no sounds). Just be.

What you can do:
• Read
• Draw
• Think
• Observe', 'concentration', '{"Hyperactivity","Noise dependence"}', '{"Calm","Silence","Peace"}', 30, 'Silence is POWERFUL. It calms your brain and recharges you. Great thinkers seek silence. It''s where clarity comes from!', 'If you practice silence for 1 week, you''ll be much calmer and your mind clearer. Silence = clarity!', '{"You''ll be much calmer","Your mind will be clearer","You''ll think better","You''ll be more peaceful"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONC-15-EN', 'PUZZLE OR MEMORY GAME', 'Today, do a puzzle, memory game, or concentration game for AT LEAST 15 minutes.

Examples:
• Puzzle
• Memory
• Sudoku
• Find the differences', 'concentration', '{"Concentration difficulty"}', '{"Focus","Cognitive skills","Fun"}', 30, 'Concentration games TRAIN your brain like sports train your body. They make your attention stronger. It''s fun training!', 'If you play concentration games for 1 week, your focus will improve dramatically. Games = training!', '{"Your focus will improve","Your brain will be sharper","You''ll concentrate better","You''ll have more fun"}', NULL, 'en');


-- 📱 ÉCRANS / SCREENS (15 challenges) - ENGLISH TRANSLATIONS

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SCREEN-01-EN', 'NO SCREENS 1 HOUR BEFORE BED', 'Today, turn off ALL screens (phone, tablet, TV, console) 1 HOUR before going to bed.

What to do instead:
• Read
• Talk with family
• Draw
• Prepare for tomorrow', 'screens', '{"Screen addiction","Sleep problems"}', '{"Digital hygiene","Sleep quality","Self-control"}', 30, 'Blue light from screens DESTROYS your sleep. 1 hour before bed = quality sleep. Quality sleep = better day tomorrow!', 'If you stop screens 1 hour before bed for 1 week, you''ll sleep much better and have more energy. Sleep = performance!', '{"You''ll sleep much better","You''ll have more energy","You''ll wake up easier","You''ll be more focused during the day"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SCREEN-02-EN', 'NO that habit TODAY', 'Today, do NOT play that habit at all. Do something else instead!

Alternatives:
• Play a different game
• Go outside
• Play with your friend
• Do your favorite activity', 'screens', '{"Screen addiction","Video game addiction"}', '{"Self-control","Balance","Alternatives"}', 30, 'Breaking a habit for 1 day shows you''re STRONGER than the game. You control it, not the other way. That''s freedom!', 'If you take breaks from that habit regularly, you''ll enjoy it MORE when you play and have a more balanced life. Control = freedom!', '{"You''ll be more balanced","You''ll enjoy more when you play","You''ll discover other activities","You''ll have more control"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SCREEN-03-EN', 'MAXIMUM 2 HOURS SCREENS', 'Today, limit your TOTAL screen time to 2 HOURS maximum (games, YouTube, TikTok, TV...). Track the time!

Technique:
• Note start time
• Note end time
• Total = max 2h', 'screens', '{"Screen addiction","Excessive usage"}', '{"Self-control","Time management","Balance"}', 30, 'Setting limits is being the BOSS of your time. 2 hours a day = 14 hours a week for screens + 100+ hours for everything else!', 'If you limit screens to 2 hours for 1 week, you''ll accomplish SO much more and feel more balanced. Limits = freedom!', '{"You''ll accomplish much more","You''ll feel more balanced","You''ll have more varied activities","You''ll have better control"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SCREEN-04-EN', 'SCREEN-FREE MEAL', 'Today, eat AT LEAST one meal with ZERO screens (no phone, no TV, no tablet).

Instead:
• Talk with family
• Look at people
• Enjoy your food
• Be present', 'screens', '{"Screen addiction","Mindless eating"}', '{"Presence","Family bonds","Mindfulness"}', 30, 'Eating with screens makes you ABSENT. When you eat without screens, you enjoy more and connect with people. Presence = life!', 'If you eat without screens for 1 week, your family bonds will be stronger and you''ll enjoy meals more. Presence = connection!', '{"Stronger family bonds","You''ll enjoy meals more","Better conversations","You''ll be more present"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SCREEN-05-EN', 'DELETE ONE APP', 'Today, delete (or hide) ONE app that wastes your time (TikTok, a game, YouTube...).

Criteria:
• Which app do you use the MOST?
• Which brings you the LEAST?
• Delete it for 1 week!', 'screens', '{"Screen addiction","Time wasting"}', '{"Self-control","Digital minimalism","Courage"}', 30, 'Deleting a tempting app is being STRONG. You choose what''s good for you over what''s easy. That''s maturity!', 'If you remove time-wasting apps for 1 week, you''ll see how much time you gain and how much better you feel. Less = more!', '{"You''ll have much more time","You''ll be more productive","You''ll feel more in control","You''ll do more valuable things"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SCREEN-06-EN', 'OUTDOOR TIME', 'Today, spend AT LEAST 1 hour outside WITHOUT screens.

Ideas:
• Play in the park
• Ride bike
• Walk
• Sport', 'screens', '{"Screen addiction","Sedentary lifestyle"}', '{"Physical activity","Nature","Balance"}', 30, 'Nature RECHARGES your brain. 1 hour outside = better mood, better health, better ideas. Humans need nature!', 'If you spend 1 hour outside daily for 1 week, you''ll feel much happier and healthier. Nature = medicine!', '{"You''ll feel happier","You''ll be healthier","You''ll have more energy","You''ll sleep better"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SCREEN-07-EN', 'REPLACE SCREEN WITH ACTIVITY', 'Today, when you want to use screens, do ANOTHER activity first for 15 minutes. Then decide if you still want screens.

Alternatives:
• Read
• Draw
• Play
• Build something', 'screens', '{"Screen addiction","Automatic behavior"}', '{"Alternatives","Creativity","Choice"}', 30, 'Often you reach for screens out of HABIT, not real desire. When you do something else first, you realize you don''t always need screens!', 'If you try alternatives before screens for 1 week, you''ll discover you enjoy other things MORE. Variety = richness!', '{"You''ll discover other activities you love","You''ll use screens less","You''ll be more creative","You''ll have more variety"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SCREEN-08-EN', 'SCREEN TIMER', 'Today, set a timer BEFORE using screens. When it rings, STOP immediately!

Technique:
• Decide duration (e.g. 30 min)
• Set timer
• When it rings → STOP', 'screens', '{"Screen addiction","Time loss"}', '{"Self-discipline","Time management","Control"}', 30, 'Using a timer makes you CONSCIOUS of time. You decide before, not after. That''s taking control!', 'If you use timers for 1 week, you''ll control your screen time much better. Awareness = control!', '{"You''ll control your time better","You''ll respect your limits","You''ll be more disciplined","You''ll do more varied things"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SCREEN-09-EN', 'NO SCREENS IN MORNING', 'Today, do NOT use screens for the FIRST HOUR after waking up.

Morning routine:
• Get up
• Get ready
• Eat breakfast
• Prepare for day
• THEN screens if you want', 'screens', '{"Screen addiction","Phone first thing"}', '{"Morning routine","Productivity","Control"}', 30, 'Starting the day with screens PROGRAMS your brain for distraction. Starting without = productive day. Morning = momentum!', 'If you skip screens in the morning for 1 week, your days will be much more productive. Morning = tone of the day!', '{"You''ll be more productive","You''ll have better mornings","You''ll be more focused","You''ll feel more in control"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SCREEN-10-EN', 'COUNT YOUR UNLOCKS', 'Today, every time you unlock your phone, make a mark on paper. Count at the end!

Format:
| | | | | | ...
Total = ?', 'screens', '{"Screen addiction","Unconscious usage"}', '{"Awareness","Tracking","Consciousness"}', 30, 'Counting makes you AWARE. Most people unlock 100+ times a day without realizing! Awareness is the first step to change!', 'If you track your phone usage for 1 week, you''ll become much more conscious and use it less. Awareness = change!', '{"You''ll be more aware","You''ll use phone less","You''ll be more intentional","You''ll have more control"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SCREEN-11-EN', 'GRAYSCALE MODE', 'Today, put your phone in GRAYSCALE mode (black and white). Use it all day like that!

How:
• iPhone: Settings > Accessibility > Display
• Android: Settings > Accessibility > Color', 'screens', '{"Screen addiction","App appeal"}', '{"Digital minimalism","Less addiction","Awareness"}', 30, 'Colors make apps ADDICTIVE. In grayscale, they''re boring and you use them less. It''s a brain hack!', 'If you use grayscale for 1 week, you''ll use your phone much less without effort. Boring = freedom!', '{"You''ll use phone much less","Apps will be less tempting","You''ll feel freer","You''ll be less addicted"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SCREEN-12-EN', 'PHONE IN ANOTHER ROOM', 'Today, when doing homework or reading, put your phone in ANOTHER ROOM. Not just silent, AWAY!', 'screens', '{"Screen addiction","Distraction","Temptation"}', '{"Focus","Self-control","Productivity"}', 30, 'Even seeing your phone DISTRACTS your brain. In another room = 10X better focus. Distance = power!', 'If you separate from your phone while working for 1 week, your productivity will explode. Distance = focus!', '{"You''ll be 10X more focused","You''ll work much faster","You''ll be less tempted","You''ll accomplish more"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SCREEN-13-EN', 'NO AUTO-PLAY', 'Today, turn off AUTO-PLAY on YouTube/Netflix. CHOOSE consciously what to watch next!

Settings:
• YouTube: Turn off autoplay
• Netflix: Turn off autoplay', 'screens', '{"Screen addiction","Passive consumption"}', '{"Intentionality","Choice","Control"}', 30, 'Auto-play makes you watch HOURS without choosing. Turning it off = you decide. That''s taking power back!', 'If you disable auto-play for 1 week, you''ll watch much less and only what you REALLY want. Choice = control!', '{"You''ll watch less","You''ll watch better content","You''ll have more time","You''ll be more intentional"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SCREEN-14-EN', 'SCREEN-FREE SUNDAY', 'Today (if it''s Sunday), do a COMPLETE day without screens (except for important calls).

Activities:
• Play outside
• Read
• Build/create
• Play board games
• Talk with family', 'screens', '{"Screen addiction","Dependence"}', '{"Digital detox","Freedom","Real life"}', 30, 'One day without screens = REBOOT. You realize how much life there is WITHOUT screens. It''s liberating!', 'If you do screen-free Sundays for 1 month, you''ll have a much healthier relationship with technology. Detox = reset!', '{"You''ll feel freer","You''ll have stronger relationships","You''ll be more creative","You''ll love real life more"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SCREEN-15-EN', 'ASK BEFORE WATCHING', 'Today, before watching anything (YouTube, TikTok, TV...), ask yourself: "Do I REALLY want this or am I just bored?"', 'screens', '{"Screen addiction","Unconscious usage"}', '{"Awareness","Intentionality","Choice"}', 30, 'Most screen time is AUTOMATIC, not chosen. Asking yourself makes you conscious. Consciousness = freedom!', 'If you question your screen usage for 1 week, you''ll use screens 50% less. Questioning = awareness!', '{"You''ll use screens much less","You''ll be more intentional","You''ll find better activities","You''ll feel more in control"}', NULL, 'en');


-- 🤖 IA & NUMÉRIQUE (15 challenges) - ENGLISH TRANSLATIONS

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('AI-01-EN', 'ASK AI A QUESTION', 'Today, use AI (ChatGPT, Google Bard, Siri...) to ask a question about something you''re learning.

Examples:
• "Explain photosynthesis simply"
• "Help me with this math problem"
• "Give me ideas for..."', 'digital_ai', '{"Lack of resourcefulness","Fear of technology"}', '{"AI usage","Learning","Resourcefulness"}', 30, 'AI is a TOOL like a calculator. Smart people use all available tools. Using AI to learn = being smart!', 'If you use AI to learn for 1 week, you''ll learn much faster. AI = learning turbo!', '{"You''ll learn much faster","You''ll find answers easily","You''ll be more autonomous","You''ll master AI"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('AI-02-EN', 'CREATE WITH AI', 'Today, use AI to CREATE something (a story, an image, a song idea, a game concept...).

Tools:
• ChatGPT for text
• DALL-E/Midjourney for images
• Any creative AI', 'digital_ai', '{"Lack of creativity"}', '{"AI usage","Creativity","Creation"}', 30, 'AI is a CREATIVE PARTNER. You have the ideas, AI helps execute them. Together = POWER!', 'If you create with AI for 1 week, you''ll realize it''s a powerful tool for your ideas. AI = amplifier!', '{"You''ll create more things","You''ll have bigger ideas","You''ll master AI tools","You''ll be more creative"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('AI-03-EN', 'FACT-CHECK AI', 'Today, ask AI something and then VERIFY the answer on another source (book, adult, Google...).

Process:
1. Ask AI
2. Get answer
3. Verify elsewhere
4. Compare', 'digital_ai', '{"Blind trust","Lack of critical thinking"}', '{"Critical thinking","Verification","Media literacy"}', 30, 'AI can make MISTAKES. Smart people verify. Always check important information. Critical thinking = power!', 'If you fact-check for 1 week, you''ll become much more critical and smart. Verification = wisdom!', '{"You''ll be more critical","You''ll avoid mistakes","You''ll be smarter","You''ll trust wisely"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('AI-04-EN', 'LEARN TO CODE 15 MIN', 'Today, spend 15 minutes learning to code (Scratch, Python, JavaScript...).

Resources:
• Scratch.mit.edu
• Code.org
• YouTube tutorials', 'digital_ai', '{"Fear of coding"}', '{"Coding","Future skills","Logic"}', 30, 'Code is the LANGUAGE of the future. 15 minutes a day = expert in 1 year. Start now = huge advantage!', 'If you learn code for 1 week, you''ll understand how technology works. Code = superpower!', '{"You''ll understand technology","You''ll create programs","You''ll have future skills","You''ll think logically"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('AI-05-EN', 'SEARCH EFFECTIVELY', 'Today, when you search on Google, use ADVANCED techniques (quotes, minus, site:...).

Techniques:
• "exact phrase" → exact match
• word -exclude → without word
• site:wikipedia.org → on specific site', 'digital_ai', '{"Inefficient searching"}', '{"Search skills","Research","Efficiency"}', 30, 'Good search = finding information 10X faster. It''s a SKILL that''ll serve you forever. Masters search well!', 'If you search effectively for 1 week, you''ll find anything super fast. Search = power!', '{"You''ll find information faster","You''ll learn faster","You''ll be more efficient","You''ll be more autonomous"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('AI-06-EN', 'TEACH AI SOMETHING', 'Today, try to TEACH something to AI. Explain a concept and ask it to repeat it back.

Process:
• Choose something you know
• Explain it to AI
• Ask AI to repeat
• Correct if wrong', 'digital_ai', '{"Passive usage"}', '{"Teaching","Understanding","Communication"}', 30, 'Teaching something makes you understand it BETTER. Even teaching AI improves your knowledge. Teaching = mastering!', 'If you practice teaching for 1 week, you''ll understand things much better. Teaching = deep learning!', '{"You''ll understand better","You''ll communicate better","You''ll master concepts","You''ll think clearer"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('AI-07-EN', 'DIGITAL FOOTPRINT CHECK', 'Today, search your NAME on Google. See what appears. Ask parents to help check your digital footprint.', 'digital_ai', '{"Unawareness","Digital naivety"}', '{"Digital awareness","Privacy","Reputation"}', 30, 'Everything you post online stays FOREVER. Checking your footprint = knowing what others see. Awareness = protection!', 'If you monitor your digital footprint for 1 month, you''ll be much more careful online. Awareness = safety!', '{"You''ll be more careful online","You''ll protect your reputation","You''ll be safer","You''ll be smarter online"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('AI-08-EN', 'PASSWORD STRENGTH', 'Today, check if your passwords are STRONG (long, different for each site, with numbers/symbols).

Strong password:
• 12+ characters
• Letters + numbers + symbols
• Different for each site
• Use a password manager!', 'digital_ai', '{"Security naivety"}', '{"Security","Privacy","Digital hygiene"}', 30, 'Weak passwords = easy to hack. Strong passwords = security. It takes 2 minutes to create, protects forever!', 'If you use strong passwords everywhere, you''ll never get hacked. Security = peace!', '{"You''ll be protected","Your accounts will be safe","You''ll avoid hacking","You''ll be secure"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('AI-09-EN', 'SPOT FAKE NEWS', 'Today, when you see information online, ask yourself: "Is this true? Who says it? What''s the source?"

Checklist:
• ✅ Who wrote it?
• ✅ What''s the source?
• ✅ Does it seem exaggerated?
• ✅ Can I verify elsewhere?', 'digital_ai', '{"Blind trust","Lack of critical thinking"}', '{"Critical thinking","Media literacy","Wisdom"}', 30, 'Internet is full of LIES. Smart people verify. Always ask: "Is this really true?" Critical thinking = power!', 'If you verify information for 1 week, you''ll become much harder to fool. Wisdom = verification!', '{"You''ll be harder to fool","You''ll be smarter","You''ll avoid spreading lies","You''ll be wiser"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('AI-10-EN', 'PRIVACY SETTINGS', 'Today, check your privacy settings on ONE app/network (Instagram, TikTok, Snapchat...). Make it more private!

Check:
• Who can see your posts?
• Who can message you?
• What info is public?', 'digital_ai', '{"Privacy naivety"}', '{"Privacy","Security","Awareness"}', 30, 'Default settings are usually NOT PRIVATE. Checking settings = protecting yourself. Privacy = safety!', 'If you check all privacy settings, you''ll be much safer online. Privacy = protection!', '{"You''ll be safer online","Fewer strangers will see you","You''ll have more control","You''ll be protected"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('AI-11-EN', 'CREATE SOMETHING DIGITAL', 'Today, create something digital (a video, an edit, a drawing, a website...).

Tools:
• Canva
• iMovie/CapCut
• Scratch
• Any creation tool', 'digital_ai', '{"Passive consumption"}', '{"Creation","Digital skills","Creativity"}', 30, 'CREATING is 10X better than consuming. When you create, you learn and grow. Creators rule the digital world!', 'If you create digital content for 1 week, you''ll develop valuable skills. Creation = value!', '{"You''ll have valuable skills","You''ll be more creative","You''ll understand technology better","You''ll create value"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('AI-12-EN', 'KEYBOARD SHORTCUTS', 'Today, learn and use 3 keyboard shortcuts on your computer.

Must-know:
• Ctrl/Cmd + C = Copy
• Ctrl/Cmd + V = Paste
• Ctrl/Cmd + Z = Undo', 'digital_ai', '{"Inefficiency"}', '{"Efficiency","Productivity","Tech skills"}', 30, 'Shortcuts make you 10X FASTER on computer. Pros use shortcuts for everything. Speed = power!', 'If you use shortcuts for 1 week, they''ll become automatic and you''ll be super fast. Efficiency = mastery!', '{"You''ll be 10X faster","You''ll be more efficient","You''ll look like a pro","You''ll save hours"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('AI-13-EN', 'EXPLAIN WHAT AI CANNOT DO', 'Today, think and write: What is ONE thing AI cannot do but YOU can?

Examples:
• Feel real emotions
• Give real hugs
• Have true friendships
• Create original ideas
• ...', 'digital_ai', '{"Fear of AI"}', '{"Critical thinking","Human value","Self-confidence"}', 30, 'AI is POWERFUL but it''s not human. YOU have things AI will never have. Understanding this = confidence!', 'If you understand AI''s limits, you''ll never fear it and you''ll use it wisely. Understanding = mastery!', '{"You''ll use AI better","You''ll be more confident","You''ll understand your value","You''ll be wiser"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('AI-14-EN', 'TYPE WITHOUT LOOKING', 'Today, practice typing without looking at keyboard for 10 minutes (typing game, exercise...).

Games:
• TypingClub.com
• Nitrotype.com
• Keybr.com', 'digital_ai', '{"Slow typing"}', '{"Typing speed","Digital skills","Efficiency"}', 30, 'Fast typing = superpower for the future. All work will be on computers. Fast typers = 5X more efficient!', 'If you practice typing for 1 week, you''ll be much faster. Speed = productivity!', '{"You''ll type much faster","You''ll be more efficient","You''ll have a future skill","You''ll save hours"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('AI-15-EN', 'DIGITAL DETOX DAY', 'Today, do ONE activity you love WITHOUT using ANY technology.

Ideas:
• Build something physical
• Draw on paper
• Play outside
• Board game with family', 'digital_ai', '{"Digital dependence"}', '{"Balance","Real world","Perspective"}', 30, 'Technology is GREAT but real world is irreplaceable. Balancing both = happy life. Balance = wisdom!', 'If you balance digital and real regularly, you''ll be much happier and healthier. Balance = success!', '{"You''ll be more balanced","You''ll enjoy real world more","You''ll be less dependent","You''ll be happier"}', NULL, 'en');


-- 👨‍👩‍👧 RELATIONS FAMILIALES (15 challenges) - ENGLISH TRANSLATIONS

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('FAM-01-EN', 'HELP AT HOME', 'Today, help at home WITHOUT being asked (dishes, tidying, table, chores...).

Examples:
• Set/clear the table
• Do the dishes
• Tidy your room
• Take out trash', 'family', '{"Egocentrism","Lack of contribution"}', '{"Responsibility","Contribution","Family bonds"}', 30, 'Helping without being asked shows MATURITY. Your family will appreciate and love you more. Contribution = love!', 'If you help proactively for 1 week, your family will be happier and you''ll feel valued. Helping = belonging!', '{"Your family will love you more","You''ll feel valued","You''ll be more mature","Family life will be easier"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('FAM-02-EN', 'TALK WITH PARENTS', 'Today, have a REAL conversation with a parent for 15 minutes (about their day, their life, their dreams...).

Questions:
• "How was your day?"
• "What did you do when you were my age?"
• "What''s your dream?"', 'family', '{"Lack of communication","Disconnect"}', '{"Communication","Family bonds","Empathy"}', 30, 'Your parents have LIVES and stories. When you ask, they feel valued and you connect. Connection = love!', 'If you talk with parents daily for 1 week, your bond will be much stronger. Communication = connection!', '{"You''ll have stronger bonds","You''ll know them better","They''ll feel valued","You''ll have better relationship"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('FAM-03-EN', 'PLAY WITH your sibling', 'Today, play with your sibling for AT LEAST 30 minutes. Do something THEY want!

Rules:
• Let them choose
• No arguing
• Be patient
• Have fun together', 'family', '{"Sibling conflicts","Egocentrism"}', '{"Family bonds","Empathy","Generosity"}', 30, 'Siblings are your FIRST friends. When you play together nicely, you create memories forever. Sibling love = special!', 'If you play with siblings regularly, your bond will be unbreakable. Siblings = lifelong friends!', '{"Stronger sibling bond","Fewer conflicts","Better memories","Lifelong friendship"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('FAM-04-EN', 'FAMILY MEAL TOGETHER', 'Today, eat AT LEAST one meal all together as a family (no screens, no distractions!).

At the table:
• Everyone present
• Talk together
• Share your day
• Enjoy the moment', 'family', '{"Family disconnect","Isolation"}', '{"Family bonds","Communication","Togetherness"}', 30, 'Family meals create THE STRONGEST bonds. When you eat together and talk, you connect deeply. Meals = love!', 'If you eat together for 1 week, your family will be much closer and happier. Together = strong!', '{"Much closer family","Better communication","Stronger bonds","Happier home"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('FAM-05-EN', 'SAY I LOVE YOU', 'Today, tell AT LEAST one family member "I love you" (parent, sibling, grandparent...).', 'family', '{"Lack of expression","Shyness"}', '{"Love expression","Family bonds","Vulnerability"}', 30, 'Saying "I love you" is POWERFUL. Family needs to hear it. Don''t assume they know, TELL them. Words = love!', 'If you express love daily for 1 week, your family bonds will be incredibly strong. Expression = connection!', '{"Much stronger family bonds","More love at home","Everyone feels valued","Happier family"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('FAM-06-EN', 'MAKE PEACE WITH SIBLING', 'Today, if you''re fighting with your sibling, take the first step to MAKE PEACE.

Actions:
• Say sorry if needed
• Suggest talking
• Offer to play together
• Give a hug', 'family', '{"Sibling conflicts","Pride"}', '{"Conflict resolution","Humility","Family bonds"}', 30, 'Taking the first step to make peace shows STRENGTH, not weakness. Siblings are forever, fights are temporary!', 'If you make peace quickly, you''ll have fewer conflicts and stronger sibling love. Peace = strength!', '{"Fewer sibling conflicts","Stronger sibling bond","More peace at home","Better family"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('FAM-07-EN', 'THANK YOUR PARENTS', 'Today, thank your parents for something specific they do for you.

Examples:
• "Thank you for cooking"
• "Thank you for taking me to..."
• "Thank you for helping me with..."', 'family', '{"Taking for granted","Lack of gratitude"}', '{"Gratitude","Appreciation","Family bonds"}', 30, 'Parents do SO MUCH without asking for thanks. When you thank them, they feel VALUED. Gratitude = love!', 'If you thank parents daily for 1 week, they''ll be so happy and your bond stronger. Gratitude = happiness!', '{"Parents will be happier","Stronger family bonds","More love at home","You''ll appreciate more"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('FAM-08-EN', 'OBEY FIRST TIME', 'Today, when a parent asks you to do something, do it THE FIRST TIME. No arguing, no "later"!', 'family', '{"Defiance","Arguing"}', '{"Respect","Obedience","Maturity"}', 30, 'Obeying the first time shows RESPECT and maturity. It makes life easier for everyone. Respect = love!', 'If you obey first time for 1 week, there will be much less conflict at home. Cooperation = peace!', '{"Less conflict at home","More trust from parents","More freedom later","Better family atmosphere"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('FAM-09-EN', 'FAMILY GAME NIGHT', 'Today, suggest and organize a FAMILY GAME NIGHT (board game, card game, charades...).

Your role:
• Suggest the idea
• Choose the game
• Get everyone together
• Lead the game', 'family', '{"Family disconnect","Lack of initiative"}', '{"Family bonds","Leadership","Fun"}', 30, 'Family game nights create THE BEST memories. When you organize, you bring everyone together. Initiative = leadership!', 'If you organize family activities regularly, your family will be super close. Initiative = bonding!', '{"Amazing family memories","Much closer family","More fun at home","Stronger bonds"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('FAM-10-EN', 'SHOW YOUR WORK', 'Today, show your parents something you created or learned (homework, drawing, project, new skill...).', 'family', '{"Isolation","Lack of sharing"}', '{"Pride","Sharing","Family bonds"}', 30, 'Sharing your work with family makes them PROUD and involved in your life. They want to see! Sharing = connection!', 'If you share your work regularly, parents will be more involved and proud. Sharing = bonding!', '{"Parents more involved","They''ll be proud","Stronger connection","More support"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('FAM-11-EN', 'NO ARGUING TODAY', 'Today, if you disagree with a parent, EXPLAIN calmly instead of arguing.

Technique:
• "I understand but..."
• "Can I explain my point?"
• Stay calm
• No yelling', 'family', '{"Arguing","Anger management"}', '{"Communication","Self-control","Maturity"}', 30, 'Explaining calmly is 100X more effective than arguing. Parents listen to calm kids. Maturity = influence!', 'If you communicate calmly for 1 week, you''ll get what you want MORE often. Calm = power!', '{"Parents will listen more","You''ll get more freedom","Less conflict","Better communication"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('FAM-12-EN', 'CALL GRANDPARENTS', 'Today, call (or video call) your grandparents. Ask about their life!

Questions:
• "How are you?"
• "What did you do when you were young?"
• "Tell me a story"', 'family', '{"Family disconnect"}', '{"Family bonds","Respect for elders","Connection"}', 30, 'Grandparents LOVE hearing from you. Their stories are treasures. Every call makes them incredibly happy!', 'If you call grandparents weekly, you''ll have amazing stories and super strong bonds. Connection = treasure!', '{"Amazing stories","Super strong bonds","Grandparents will be so happy","Precious memories"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('FAM-13-EN', 'SURPRISE YOUR FAMILY', 'Today, do something NICE to surprise your family (draw a card, clean unexpectedly, make breakfast...).

Ideas:
• Draw a card
• Make breakfast
• Clean unexpectedly
• Prepare a surprise', 'family', '{"Lack of initiative","Taking for granted"}', '{"Generosity","Creativity","Love expression"}', 30, 'Surprises show you THINK about family. Small gestures create big feelings. Generosity = love!', 'If you surprise family regularly, your home will be full of love. Surprises = happiness!', '{"Family will be touched","More love at home","Stronger bonds","Happier family"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('FAM-14-EN', 'SHARE YOUR FEELINGS', 'Today, share with a parent how you FEEL about something (happy, sad, worried, excited...).

Example:
• "I''m worried about..."
• "I''m excited for..."
• "I felt sad when..."', 'family', '{"Isolation","Lack of communication"}', '{"Communication","Vulnerability","Trust"}', 30, 'Sharing feelings with parents creates DEEP trust. They can help and you feel lighter. Vulnerability = strength!', 'If you share feelings regularly, your bond will be incredibly strong and you''ll feel supported. Sharing = support!', '{"Much stronger bond","You''ll feel supported","Parents can help better","Deep trust"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('FAM-15-EN', 'FAMILY TRADITION', 'Today, suggest creating a NEW family tradition (weekly movie, Sunday breakfast, game night...).

Ideas:
• Weekly movie night
• Sunday breakfast together
• Monthly outing
• Daily gratitude moment', 'family', '{"Lack of rituals"}', '{"Family bonds","Tradition","Initiative"}', 30, 'Traditions create THE STRONGEST family bonds. They give rhythm and memories. Great families have traditions!', 'If you create family traditions, you''ll have amazing memories forever. Traditions = identity!', '{"Amazing family memories","Super strong bonds","Family identity","Lifelong traditions"}', NULL, 'en');


-- 🎯 DIVERS - Remaining challenges (DIV-06 to DIV-17) - ENGLISH TRANSLATIONS

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('DIV-06-EN', 'WAKE UP WITHOUT SNOOZE', 'Today, wake up at the FIRST alarm. No snooze button!

Technique:
• Set alarm
• Put phone across room
• Get up immediately
• Start the day!', 'personal_growth', '{"Lack of discipline","Fatigue"}', '{"Discipline","Energy","Morning routine"}', 30, 'Snooze DESTROYS your morning. Getting up first time = starting strong. Morning momentum = successful day!', 'If you wake up first alarm for 1 week, you''ll have much more energy and productive days. Discipline = success!', '{"More energy","Better mornings","More productive days","Stronger discipline"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('DIV-07-EN', 'STRETCH 5 MINUTES', 'Today, stretch your body for 5 minutes (morning or evening).

Basic stretches:
• Arms
• Legs
• Back
• Neck', 'health', '{"Sedentary lifestyle","Stiffness"}', '{"Flexibility","Health","Self-care"}', 30, 'Stretching keeps your body FLEXIBLE and healthy. 5 minutes = fewer aches, better mood. Athletes stretch!', 'If you stretch daily for 1 week, you''ll feel much better in your body. Flexibility = health!', '{"Less body aches","Better flexibility","Feel better","More energy"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('DIV-08-EN', 'MAKE YOUR BED', 'Today, make your bed PERFECTLY as soon as you get up.

Steps:
• Smooth sheets
• Arrange pillows
• Tidy blanket
• Make it perfect!', 'personal_growth', '{"Disorganization","Lack of discipline"}', '{"Discipline","Order","Morning routine"}', 30, 'Making your bed = FIRST WIN of the day. It starts a chain of success. Navy SEALs make their bed first!', 'If you make your bed daily for 1 week, you''ll feel more disciplined and successful. Small habits = big impact!', '{"More discipline","Better start to day","Tidier room","Feeling of accomplishment"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('DIV-09-EN', 'NO SWEETS TODAY', 'Today, don''t eat ANY sweets/candy (chocolate, candy, cookies, soda...).

Alternatives:
• Fruit
• Nuts
• Water
• Healthy snacks', 'health', '{"Sugar addiction","Poor nutrition"}', '{"Self-control","Health","Nutrition"}', 30, 'Sugar is ADDICTIVE. Going one day without shows you''re stronger than temptation. Control = power!', 'If you limit sugar for 1 week, you''ll have more energy and better health. Health = wealth!', '{"More energy","Better health","Less addiction","Stronger self-control"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('DIV-10-EN', 'TEACH SOMEONE SOMETHING', 'Today, teach someone (parent, sibling, friend) something YOU know how to do.

Examples:
• A game trick
• How to do something
• A skill
• Information', 'personal_growth', '{"Lack of contribution"}', '{"Teaching","Confidence","Value"}', 30, 'Teaching shows your VALUE and helps others. When you teach, you learn BETTER. Teaching = mastering!', 'If you teach regularly, you''ll become an expert and gain confidence. Teaching = influence!', '{"You''ll become an expert","More confidence","You''ll help others","You''ll be valued"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('DIV-11-EN', 'COMPLIMENT YOURSELF', 'Today, look in the mirror and give yourself 3 SINCERE compliments.

Examples:
• "I''m good at..."
• "I like my..."
• "I''m proud of..."', 'personal_growth', '{"Low self-esteem","Self-criticism"}', '{"Self-esteem","Self-love","Confidence"}', 30, 'Complimenting yourself is NOT arrogant, it''s HEALTHY. You need to love yourself first. Self-love = strength!', 'If you compliment yourself daily for 1 week, your self-esteem will skyrocket. Self-love = foundation!', '{"Much better self-esteem","More confidence","Self-love","Happier"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('DIV-12-EN', 'LISTEN TO MUSIC MINDFULLY', 'Today, listen to ONE SONG with FULL attention. No multitasking. Just listen.

Process:
• Choose a song
• Close eyes
• Focus on music
• Notice everything', 'personal_growth', '{"Constant distraction"}', '{"Mindfulness","Presence","Appreciation"}', 30, 'Listening mindfully is MEDITATION. You appreciate music more and train your focus. Presence = richness!', 'If you practice mindfulness daily, you''ll enjoy life much more. Presence = happiness!', '{"Enjoy things more","Better focus","More presence","Richer experiences"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('DIV-13-EN', 'WRITE 3 GOALS', 'Today, write 3 GOALS you want to achieve (this week, this month, this year).

Format:
1. Short-term goal (this week)
2. Medium-term goal (this month)  
3. Long-term goal (this year)', 'personal_growth', '{"Lack of direction"}', '{"Goal-setting","Planning","Ambition"}', 30, 'Goals give you DIRECTION. When you write them, you''re 10X more likely to achieve them. Goals = success!', 'If you set goals regularly, you''ll accomplish SO much more. Goals = achievement!', '{"Achieve much more","Clear direction","More motivation","Successful life"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('DIV-14-EN', 'COLD SHOWER', 'Today, take a cold shower for AT LEAST 30 seconds (or finish your shower with 30 seconds cold).', 'personal_growth', '{"Lack of discipline","Comfort zone"}', '{"Discipline","Courage","Resilience"}', 30, 'Cold showers build MENTAL STRENGTH. If you can do this, you can do anything. Discomfort = growth!', 'If you take cold showers for 1 week, you''ll become mentally STRONG. Discipline = invincibility!', '{"Mental strength","More discipline","Health benefits","Courage"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('DIV-15-EN', 'GRATITUDE LIST', 'Today, write a list of 10 THINGS you''re grateful for.

Examples:
• Family
• Health
• Home
• Friends
• Food
• Opportunities
• ...', 'personal_growth', '{"Negativity","Taking for granted"}', '{"Gratitude","Perspective","Happiness"}', 30, 'Gratitude is THE KEY to happiness. When you focus on what you have, you feel RICH. Gratitude = abundance!', 'If you practice gratitude daily for 1 week, you''ll become much happier. Gratitude = happiness!', '{"Much happier","More positive","Appreciate more","Feel richer"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('DIV-16-EN', 'RANDOM ACT OF KINDNESS', 'Today, do ONE random act of kindness for a stranger or acquaintance.

Examples:
• Hold the door
• Help carry something
• Give a compliment
• Pick up something dropped', 'personal_growth', '{"Egocentrism"}', '{"Kindness","Generosity","Impact"}', 30, 'Random kindness creates RIPPLES. You never know how much you impact someone''s day. Kindness = power!', 'If you do random kindness daily, you''ll make the world better and feel amazing. Kindness = meaning!', '{"You''ll make the world better","You''ll feel amazing","You''ll inspire others","You''ll create ripples"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('DIV-17-EN', 'EVENING REFLECTION', 'Today, before bed, write or think: What went well today? What did I learn? What will I improve tomorrow?

Reflection:
• ✅ What went well?
• 📚 What did I learn?
• 🎯 What will I improve tomorrow?', 'personal_growth', '{"Lack of reflection"}', '{"Self-awareness","Growth","Reflection"}', 30, 'Reflection is how EXPERTS grow. Every day is a lesson. 5 minutes of reflection = exponential growth!', 'If you reflect daily for 1 week, you''ll improve 10X faster. Reflection = acceleration!', '{"You''ll improve 10X faster","Better self-awareness","Learn from everything","Continuous growth"}', NULL, 'en');


-- ═══════════════════════════════════════════════════════════════
-- VÉRIFICATION FINALE
-- ═══════════════════════════════════════════════════════════════
SELECT language, COUNT(*) as total FROM daily_challenge_templates WHERE language IN ('fr', 'en') GROUP BY language ORDER BY language;
