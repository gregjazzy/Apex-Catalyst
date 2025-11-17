DELETE FROM daily_challenges 
WHERE template_id IN (
    SELECT id FROM daily_challenge_templates WHERE language = 'fr'
);

DELETE FROM daily_challenge_templates 
WHERE language = 'fr';

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('COMM-01-FR', 'ÉCOUTE AVEC ATTENTION', 'Aujourd''hui, TOUTE LA JOURNÉE, quand quelqu''un te parle (parent, prof, ami), écoute avec ATTENTION. Montre ton intérêt en le regardant dans les yeux, en hochant la tête, et en le laissant finir AVANT de répondre. Compte jusqu''à 3 dans ta tête avant de parler.', 'communication', '{"Shyness","Social difficulty","Anger management"}', '{"Social relationships","Communication","Emotion management"}', 30, 'Vraiment écouter les autres est un SUPER-POUVOIR. Quand tu écoutes avec attention, les gens se sentent importants et respectés. Tu as vu aujourd''hui comme ils ont réagi différemment ! Ceux qui écoutent bien sont aimés et respectés par tous.', 'Si tu continues à écouter avec attention CHAQUE JOUR pendant 1 semaine, tu verras des changements incroyables dans tes relations. Les gens t''écouteront aussi plus !', '{"Les gens t''écouteront PLUS quand tu parles","Tes amis te feront plus confiance","Tu deviendras quelqu''un qu''on écoute et qu''on respecte","Tu te feras des amis plus facilement"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('COMM-02-FR', 'POSE 3 QUESTIONS', 'Aujourd''hui, quand tu parles avec {best_friend}, pose-lui 3 VRAIES questions sur ce qu''il/elle te raconte. Des questions qui montrent que tu es intéressé.

Exemples de vraies questions :
• "Pourquoi tu aimes ça ?"
• "Comment tu t''es senti ?"
• "C''était quoi le meilleur moment ?"', 'communication', '{"Shyness","Social difficulty"}', '{"Social relationships","Communication","Self-confidence"}', 30, 'Poser de vraies questions montre aux autres qu''ils sont IMPORTANTS pour toi. Tu as découvert des choses sur ton ami que tu ne savais pas ! Les gens adorent quand on s''intéresse vraiment à eux. C''est comme ça qu''on crée un VRAI lien.', 'Si tu poses de vraies questions à tes amis chaque jour pendant 1 semaine, tu vas découvrir plein de choses sur eux et devenir un meilleur ami. Essaie avec d''autres personnes aussi !', '{"Tes amis te feront beaucoup plus confiance","Les gens ADORENT parler avec toi","Tu découvriras des choses fascinantes sur les autres","Tu deviendras quelqu''un avec qui on aime passer du temps"}', '{"{best_friend}"}', 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('COMM-03-FR', 'DIS MERCI 5 FOIS', 'Aujourd''hui, dis "Merci" 5 fois à différentes personnes. Un vrai merci, en les regardant dans les yeux.

Exemples :
• "Merci maman pour le dîner"
• "Merci monsieur pour la leçon"
• "Merci Lucas de m''avoir aidé"', 'communication', '{"Shyness","Social difficulty","Lack of self-confidence"}', '{"Social relationships","Gratitude","Self-confidence"}', 30, 'Dire merci rend les gens HEUREUX ! Quand tu remercies quelqu''un, tu lui montres qu''il est important et que tu apprécies ce qu''il fait pour toi. La gratitude crée des liens forts. Tu as vu comme les gens ont souri ?', 'Si tu remercies les gens chaque jour pendant 1 semaine, tu verras comme ils seront gentils en retour. La gratitude attire la gentillesse !', '{"Les gens seront encore plus gentils avec toi","Tu te sentiras plus heureux toi aussi","On te verra comme quelqu''un de poli et respectueux","Tu créeras une atmosphère positive autour de toi"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('COMM-04-FR', 'DIS NON POLIMENT', 'Aujourd''hui, si quelqu''un te propose quelque chose que tu ne veux PAS faire, dis NON poliment.

Phrases exemples :
• "Non merci, je préfère..."
• "Non, pas aujourd''hui"
• "Merci, mais je vais faire autre chose"', 'communication', '{"Shyness","Social difficulty","Lack of self-confidence"}', '{"Self-confidence","Communication","Assertiveness"}', 30, 'Dire NON, c''est SE RESPECTER. Tu n''es pas obligé d''accepter tout ! Quand tu dis non poliment, tu montres que tu as des limites et les gens te respectent PLUS, pas moins. Ça c''est être fort.', 'Si tu t''entraînes à dire non poliment pendant 1 semaine, ça deviendra plus facile et naturel. Tu te sentiras plus fort et libre de faire tes propres choix.', '{"Tu te sentiras plus fort et respecté","Les gens respecteront tes choix","Tu feras seulement ce que TU veux vraiment faire","Tu auras plus de temps pour ce qui est important pour toi"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('COMM-05-FR', 'DEMANDE DE L''AIDE', 'Aujourd''hui, demande à quelqu''un (parent, prof, ami) de l''aide pour quelque chose que tu ne comprends pas ou que tu n''arrives pas à faire.

Exemples :
• "Papa, tu peux m''expliquer ce problème de maths ?"
• "Madame, je ne comprends pas cette consigne"
• "Lucas, tu peux m''aider pour..."', 'communication', '{"Shyness","Lack of self-confidence","Social difficulty"}', '{"Self-confidence","Communication","Problem-solving"}', 30, 'Demander de l''aide ce n''est PAS être faible, c''est être INTELLIGENT ! Tout le monde a besoin d''aide parfois. Ceux qui demandent de l''aide apprennent PLUS VITE et vont PLUS LOIN. Tu viens de montrer du courage.', 'Si tu demandes de l''aide quand tu en as besoin pendant 1 semaine, tu apprendras beaucoup plus vite et les gens te verront comme courageux et intelligent, pas faible.', '{"Tu apprendras beaucoup plus vite","Les gens apprécieront ton honnêteté","Tu éviteras de rester bloqué sur des problèmes","Tu deviendras plus confiant"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('COMM-06-FR', 'EXPRIME TON AVIS', 'Aujourd''hui, quand tu as un avis sur quelque chose (un jeu, une activité, un choix), dis ce que TOI tu penses clairement. Sans être méchant, mais sans rester silencieux non plus.

Exemple :
• "Moi je pense que..."
• "Mon avis c''est..."
• "Je préférerais qu''on..."', 'communication', '{"Shyness","Lack of self-confidence"}', '{"Self-confidence","Communication","Assertiveness"}', 30, 'Ton opinion COMPTE ! Quand tu exprimes ton avis clairement et gentiment, tu montres que tu existes et que tu as de la valeur. Les gens respectent ceux qui ont des opinions, même si elles sont différentes.', 'Si tu exprimes ton avis chaque jour pendant 1 semaine, tu deviendras plus confiant et les gens commenceront à te demander ce que tu penses.', '{"Les gens te demanderont ce que tu penses","Tu te sentiras plus confiant","Tu influenceras les décisions","On te verra comme quelqu''un d''intéressant"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('COMM-07-FR', 'COMPLIMENTE 3 PERSONNES', 'Aujourd''hui, fais un VRAI compliment à 3 personnes différentes. Un compliment sincère sur quelque chose que tu apprécies chez elles.

Exemples :
• "J''aime bien comment tu..."
• "Tu es vraiment doué pour..."
• "C''était gentil quand tu..."', 'communication', '{"Shyness","Social difficulty"}', '{"Social relationships","Self-confidence","Empathy"}', 30, 'Les compliments sincères créent de la MAGIE ! Quand tu remarques et dis quelque chose de gentil sur quelqu''un, cette personne se sent bien et t''apprécie plus. La gentillesse attire la gentillesse. Tu as vu les sourires ?', 'Si tu fais des compliments sincères chaque jour pendant 1 semaine, tu vas créer une atmosphère super positive autour de toi et attirer plein d''amis.', '{"Les gens t''aimeront et te feront confiance","Tu créeras une atmosphère positive","Tu remarqueras plus facilement le bon chez les autres","Tu deviendras quelqu''un qu''on aime côtoyer"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('COMM-08-FR', 'PRÉSENTE-TOI À QUELQU''UN DE NOUVEAU', 'Aujourd''hui, présente-toi à quelqu''un que tu ne connais pas (à l''école, au parc, dans une activité). Dis simplement "Salut, je m''appelle..." et pose une question.

Exemples :
• "Salut, je m''appelle... Et toi ?"
• "Tu es dans quelle classe ?"
• "Tu aimes ce jeu ?"', 'communication', '{"Shyness","Social difficulty"}', '{"Self-confidence","Social relationships","Communication"}', 30, 'Faire le premier pas pour rencontrer quelqu''un est un SUPER COURAGE ! La plupart des gens sont contents qu''on vienne leur parler. Tous les amis qu''on a, on les a rencontrés un jour pour la première fois. Tu viens de montrer que tu es courageux !', 'Si tu te présentes à une nouvelle personne chaque jour pendant 1 semaine, tu auras plein de nouvelles connaissances et ce sera de plus en plus facile.', '{"Tu te feras de nouveaux amis facilement","Tu seras moins timide","Tu auras plus de possibilités et d''opportunités","Tu deviendras quelqu''un d''ouvert et sociable"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('COMM-09-FR', 'RÉSOUS UN MALENTENDU', 'Aujourd''hui, s''il y a un malentendu ou conflit avec {best_friend} ou quelqu''un d''autre, parle CALMEMENT pour le résoudre.

Phrase exemple :
• "Je pense qu''il y a un malentendu. On peut parler ?"
• "Je me suis senti triste quand... Tu peux expliquer ce qui s''est passé ?"', 'communication', '{"Anger management","Social difficulty"}', '{"Emotion management","Communication","Problem-solving"}', 30, 'Résoudre les conflits en parlant calmement est une compétence SUPER IMPORTANTE ! Au lieu de rester fâché ou d''éviter le problème, tu as pris le courage de parler. C''est comme ça qu''on crée des relations solides et durables.', 'Si tu résous les conflits calmement pendant 1 semaine, tu verras que la plupart des problèmes viennent de malentendus et qu''on peut les régler en parlant.', '{"Tu auras moins de conflits","Les gens te verront comme mature et intelligent","Tes amitiés seront plus fortes","Tu seras moins stressé"}', '{"{best_friend}"}', 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('COMM-10-FR', 'PARTAGE UNE HISTOIRE DRÔLE', 'Aujourd''hui, raconte une histoire drôle ou rigolote qui t''est arrivée à {best_friend} ou à ta famille. Quelque chose qui va les faire rire ou sourire.', 'communication', '{"Shyness","Social difficulty"}', '{"Social relationships","Self-confidence","Communication"}', 30, 'Faire rire les gens crée des liens SUPER FORTS ! Quand tu partages des moments drôles, tu crées de la joie autour de toi et les gens adorent être avec toi. L''humour et les histoires rapprochent les gens.', 'Si tu partages des histoires amusantes chaque jour pendant 1 semaine, tu deviendras quelqu''un qu''on aime avoir autour et tu te sentiras plus confiant pour parler.', '{"Les gens aimeront passer du temps avec toi","Tu te sentiras plus à l''aise pour parler","Tu créeras des souvenirs positifs","Tu deviendras quelqu''un de drôle et apprécié"}', '{"{best_friend}"}', 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('COMM-11-FR', 'INVITE {best_friend} À JOUER', 'Aujourd''hui, invite {best_friend} à faire une activité ensemble (jouer, faire du sport, dessiner...). Prends l''initiative !', 'communication', '{"Shyness","Social difficulty"}', '{"Social relationships","Self-confidence","Initiative"}', 30, 'Prendre l''initiative d''inviter quelqu''un montre que tu es une personne ACTIVE qui crée des opportunités ! Les gens apprécient qu''on pense à eux et qu''on veuille passer du temps ensemble. C''est toi qui as créé ce moment !', 'Si tu prends l''initiative d''inviter des amis chaque semaine pendant 1 mois, tu auras une vie sociale super active et beaucoup d''amis qui t''apprécient.', '{"Tu auras plus d''amis proches","Les gens penseront à t''inviter aussi","Tu passeras moins de temps seul","Tu créeras de super souvenirs"}', '{"{best_friend}"}', 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('COMM-12-FR', 'APPELLE UN AMI AU LIEU DE TEXTER', 'Aujourd''hui, appelle {best_friend} au téléphone au lieu d''envoyer des messages. Parle vraiment avec ta voix !', 'communication', '{"Technology addiction","Shyness"}', '{"Communication","Social relationships","Self-confidence"}', 30, 'Parler vraiment avec sa voix crée une connection beaucoup plus FORTE que les messages ! Tu entends les émotions, tu peux rire ensemble, c''est VIVANT. Les vraies relations se construisent avec de vraies conversations.', 'Si tu appelles tes amis au lieu de texter pendant 1 semaine, tu verras comme vos amitiés deviennent plus profondes et vraies.', '{"Tes amitiés seront plus profondes et vraies","Tu seras plus à l''aise pour parler","Tu développeras de meilleures compétences sociales","Tu te sentiras moins seul"}', '{"{best_friend}"}', 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('COMM-13-FR', 'DÉFENDS QUELQU''UN', 'Aujourd''hui, si tu vois quelqu''un se faire embêter ou critiquer injustement, défends cette personne gentiment mais fermement.

Exemple :
• "Ce n''est pas gentil de dire ça"
• "Arrête, laisse-le tranquille"', 'communication', '{"Social difficulty","Lack of self-confidence"}', '{"Empathy","Courage","Social relationships"}', 30, 'Défendre quelqu''un qui en a besoin est un acte de VRAI COURAGE ! Tu as montré que tu es quelqu''un de bien qui se lève pour ce qui est juste. Les gens ont besoin de personnes comme toi dans leur vie.', 'Si tu défends les autres quand c''est nécessaire pendant 1 semaine, tu développeras un courage incroyable et les gens te respecteront énormément.', '{"Les gens te respecteront et te feront confiance","Tu développeras un courage immense","Tu seras vu comme un vrai ami","Tu créeras un environnement plus juste"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('COMM-14-FR', 'EXCUSE-TOI SINCÈREMENT', 'Aujourd''hui, si tu as fait quelque chose de pas gentil ou blessant, va voir la personne et excuse-toi SINCÈREMENT.

Phrase :
• "Je suis désolé pour... C''était pas gentil de ma part"', 'communication', '{"Anger management","Social difficulty"}', '{"Empathy","Social relationships","Emotion management"}', 30, 'S''excuser sincèrement quand on a fait une erreur est une GRANDE FORCE ! Ça montre que tu es mature et que tu te soucies des autres. Les gens respectent énormément ceux qui savent reconnaître leurs erreurs.', 'Si tu t''excuses sincèrement quand nécessaire pendant 1 semaine, tu verras que tes relations deviennent plus fortes et honnêtes.', '{"Tes amitiés seront plus solides et honnêtes","Les gens te feront plus confiance","Tu te sentiras mieux avec toi-même","Tu développeras une vraie maturité"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('COMM-15-FR', 'PARLE À UN ADULTE DE CONFIANCE', 'Aujourd''hui, parle à un adulte de confiance (parent, grand-parent, prof) d''une chose qui te préoccupe ou te tracasse.', 'communication', '{"Anxiety","Lack of self-confidence","Shyness"}', '{"Emotion management","Communication","Well-being"}', 30, 'Parler de ce qui te préoccupe à un adulte de confiance est SUPER INTELLIGENT ! Tu n''es pas seul et les adultes ont souvent des solutions ou peuvent t''aider à te sentir mieux. C''est ça demander du soutien quand on en a besoin.', 'Si tu parles à un adulte de confiance quand quelque chose te tracasse pendant 1 semaine, tu te sentiras beaucoup moins seul et stressé.', '{"Tu te sentiras moins seul avec tes problèmes","Tu trouveras des solutions plus facilement","Tu développeras des relations de confiance","Tu géreras mieux ton stress"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONF-01-FR', 'ESSAIE QUELQUE CHOSE DE NOUVEAU', 'Aujourd''hui, essaie UNE chose que tu n''as jamais faite avant (un nouveau jeu, un nouveau sport, une nouvelle activité...).

Exemples :
• Joue à un jeu que tu ne connais pas
• Essaie un sport que tu n''as jamais fait
• Dessine/peins si tu ne le fais jamais', 'confidence', '{"Shyness","Lack of self-confidence"}', '{"Self-confidence","Courage","Curiosity"}', 30, 'Toutes les personnes géniales ont commencé par essayer quelque chose de nouveau. Quand tu essaies de nouvelles choses, tu découvres des POUVOIRS que tu ne savais pas que tu avais. Le courage est comme un muscle : plus tu l''utilises, plus il devient fort !', 'Si tu essaies quelque chose de nouveau chaque jour pendant 1 semaine, tu deviendras plus courageux et tu découvriras plein de choses que tu aimes. Tu vas te surprendre toi-même !', '{"Tu découvriras de nouveaux talents","Tu deviendras beaucoup plus courageux","Tu auras plus de choses intéressantes à raconter","Tu auras moins peur de l''inconnu"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONF-02-FR', 'LÈVE TA MAIN EN CLASSE', 'Aujourd''hui, lève ta main AU MOINS 2 fois en classe pour répondre ou poser une question. Même si tu n''es pas sûr à 100%.', 'confidence', '{"Shyness","Lack of self-confidence"}', '{"Self-confidence","Courage","Learning"}', 30, 'Lever ta main, c''est montrer du COURAGE. Tu n''as pas peur de te tromper et c''est comme ça qu''on apprend PLUS VITE. Les profs et les camarades respectent ceux qui osent participer.', 'Si tu lèves ta main chaque jour pendant 1 semaine, ça deviendra naturel et tu te sentiras beaucoup plus à l''aise en classe. Participation = apprentissage !', '{"Tu apprendras beaucoup plus vite","Les profs te remarqueront positivement","Tu te sentiras plus à l''aise en classe","Tu oseras parler plus facilement"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONF-03-FR', 'ACCEPTE UN DÉFI', 'Aujourd''hui, quand quelqu''un te met au défi de faire quelque chose (un jeu, une course, un pari...), ACCEPTE même si tu as peur de perdre.

Exemple :
• "OK, j''accepte ton défi !"
• "On essaie, on verra !"', 'confidence', '{"Shyness","Lack of self-confidence","Fear of failure"}', '{"Self-confidence","Courage","Competitiveness"}', 30, 'Les gens géniaux ACCEPTENT les défis. Tu n''es pas obligé de gagner à chaque fois, mais tu dois oser essayer. Ceux qui refusent les défis restent dans leur zone de confort et ne grandissent jamais.', 'Si tu acceptes les défis pendant 1 semaine, tu deviendras beaucoup plus courageux et les gens te verront comme quelqu''un d''audacieux et amusant. Gagner ou perdre, tu gagnes le respect !', '{"Tu deviendras beaucoup plus courageux","Les gens respecteront ton courage","Tu progresseras plus vite","Tu auras moins peur de perdre"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONF-04-FR', 'FAIS-LE TOI-MÊME', 'Aujourd''hui, fais quelque chose SEUL que tu demandes habituellement à quelqu''un de t''aider à faire (attacher tes chaussures, préparer ton goûter, résoudre un problème...).', 'confidence', '{"Lack of self-confidence","Dependence"}', '{"Autonomy","Self-confidence","Problem-solving"}', 30, 'Quand tu fais les choses toi-même, tu découvres que tu es CAPABLE. L''autonomie est un super-pouvoir. Chaque fois que tu fais quelque chose seul, tu deviens plus fort et plus confiant.', 'Si tu fais plus de choses seul pendant 1 semaine, tu seras étonné de voir à quel point tu es capable. Indépendance = pouvoir !', '{"Tu deviendras beaucoup plus indépendant","Tu seras fier de toi","Tu auras moins besoin d''aide","Tu auras plus confiance en toi"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONF-05-FR', 'MONTRE TA CRÉATION', 'Aujourd''hui, montre quelque chose que tu as créé (un dessin, une construction, une histoire, un jeu...) à au moins 2 personnes.', 'confidence', '{"Shyness","Lack of self-confidence","Fear of judgment"}', '{"Self-confidence","Creativity","Pride"}', 30, 'Montrer ce que tu crées, c''est montrer tes TALENTS. Tu n''es pas obligé d''être parfait pour partager. Ceux qui montrent leur travail reçoivent des encouragements et progressent plus vite !', 'Si tu montres tes créations pendant 1 semaine, tu recevras plein d''encouragements et tu deviendras plus confiant dans tes capacités. Partage tes talents !', '{"Tu recevras plein d''encouragements","Tu progresseras plus vite","Tu seras fier de toi","Les gens verront tes talents"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONF-06-FR', 'CHOISIS POUR LE GROUPE', 'Aujourd''hui, quand ton groupe doit prendre une décision (à quel jeu jouer, où aller...), PROPOSE ce que TOI tu veux.

Exemple :
• "Je propose qu''on joue à..."
• "Et si on faisait..."', 'confidence', '{"Shyness","Lack of self-confidence"}', '{"Leadership","Self-confidence","Decision-making"}', 30, 'Les leaders sont ceux qui OSENT proposer des idées. Tu n''es pas obligé d''être toujours suivi, mais tu dois oser proposer. Ton avis compte autant que celui des autres !', 'Si tu proposes tes idées chaque jour pendant 1 semaine, tu deviendras un leader naturel et les gens t''écouteront plus. Le leadership s''apprend !', '{"Tu deviendras un leader naturel","Les gens écouteront tes idées","Tu auras plus d''influence","Tu te sentiras plus confiant"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONF-07-FR', 'PERFORME EN PUBLIC', 'Aujourd''hui, fais quelque chose devant plusieurs personnes (chante, danse, raconte une blague, présente quelque chose...). Même si c''est court !', 'confidence', '{"Shyness","Lack of self-confidence","Fear of judgment"}', '{"Self-confidence","Courage","Public speaking"}', 30, 'Performer en public, c''est le COURAGE MAXIMUM. Quand tu oses le faire, tu surmontes ta plus grande peur et plus rien ne peut t''arrêter après. C''est un grand pas !', 'Si tu oses performer en public pendant 1 semaine, tu deviendras super à l''aise et les gens admireront ton courage. Le trac disparaît avec la pratique !', '{"Tu deviendras super à l''aise en public","Les gens admireront ton courage","Tu auras moins peur du jugement","Tu oseras faire des choses plus grandes"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONF-08-FR', 'DIS CE DANS QUOI TU ES BON', 'Aujourd''hui, quand quelqu''un demande dans quoi tu es bon, dis AU MOINS 3 choses que tu fais bien. Sans être timide !

Exemples :
• "Je suis bon en dessin"
• "Je cours vite"
• "Je suis doué pour expliquer les choses"', 'confidence', '{"Lack of self-confidence","Shyness"}', '{"Self-confidence","Self-esteem","Pride"}', 30, 'Reconnaître tes forces ce n''est PAS se vanter, c''est SE CONNAÎTRE. Les gens qui connaissent leur valeur attirent le respect. Tu as le droit d''être fier de ce que tu fais bien !', 'Si tu reconnais tes forces pendant 1 semaine, tu deviendras beaucoup plus confiant et les gens te verront comme quelqu''un qui connaît sa valeur. La confiance attire le respect !', '{"Tu auras une meilleure estime de toi","Les gens te respecteront plus","Tu te sentiras plus confiant","Tu oseras viser plus haut"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONF-09-FR', 'PORTE QUELQUE CHOSE QUE TU AIMES', 'Aujourd''hui, porte un vêtement ou accessoire que tu aimes vraiment, même si c''est différent ou "pas cool".

Exemples :
• Ce t-shirt avec ton personnage préféré
• Ces chaussures colorées
• Ce chapeau original', 'confidence', '{"Shyness","Fear of judgment"}', '{"Self-confidence","Authenticity","Self-expression"}', 30, 'Assumer ton style c''est assumer QUI TU ES. Les gens qui osent être eux-mêmes attirent de vrais amis. Ta singularité est ta force, pas une faiblesse !', 'Si tu assumes ton style pendant 1 semaine, tu te sentiras plus libre et tu attireras des gens qui t''aiment pour qui tu es. L''authenticité est magnétique !', '{"Tu te sentiras plus libre d''être toi-même","Tu attireras de vrais amis","Les gens te verront comme original","Tu auras moins peur du jugement"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONF-10-FR', 'DIRIGE UNE ACTIVITÉ', 'Aujourd''hui, propose de diriger une activité avec tes amis (organiser un jeu, expliquer les règles, diriger une équipe...).

Exemple :
• "Je peux être le capitaine si vous voulez"
• "Laissez-moi expliquer les règles"', 'confidence', '{"Shyness","Lack of self-confidence"}', '{"Leadership","Self-confidence","Organization"}', 30, 'Les leaders sont ceux qui PRENNENT DES INITIATIVES. Quand tu diriges, tu montres que tu es capable et les gens te font confiance. Le leadership s''apprend en pratiquant !', 'Si tu prends des initiatives pour diriger pendant 1 semaine, tu deviendras un leader naturel et les gens voudront t''avoir dans leur équipe. Les leaders se forment, ils ne naissent pas !', '{"Tu deviendras un leader naturel","Les gens te voudront dans leur équipe","Tu te sentiras plus confiant","Tu développeras des compétences de leadership"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONF-11-FR', 'FILME-TOI', 'Aujourd''hui, filme-toi en train de faire quelque chose (expliquer quelque chose, montrer un talent, raconter une histoire...) et regarde-toi.', 'confidence', '{"Lack of self-confidence","Shyness"}', '{"Self-confidence","Self-acceptance","Self-expression"}', 30, 'Se regarder en vidéo est PUISSANT. Tu te vois comme les autres te voient et tu réalises que tu es mieux que ce que tu penses ! C''est un outil que les champions utilisent.', 'Si tu te filmes pendant 1 semaine, tu deviendras beaucoup plus à l''aise avec ton image et tu progresseras plus vite. Auto-observation = progrès !', '{"Tu seras plus à l''aise avec ton image","Tu verras tes forces","Tu progresseras plus vite","Tu seras moins gêné"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('CONF-12-FR', 'CÉLÈBRE UNE RÉUSSITE', 'Aujourd''hui, quand tu réussis quelque chose (même petit), CÉLÈBRE-le ! Dis "Oui !" avec un geste de victoire.

Exemples :
• Devoirs terminés → 👊 "Oui, je l''ai fait !"
• Gagné un jeu → 🙌 "Je suis le meilleur !"
• Bonne note → ✌️ "Génial !"', 'confidence', '{"Lack of self-confidence"}', '{"Self-confidence","Self-esteem","Positive mindset"}', 30, 'Célébrer tes réussites PROGRAMME ton cerveau pour le succès. Quand tu célèbres, tu dis à ton cerveau "Je suis capable !" et ça te donne envie de réussir encore plus. Les champions célèbrent !', 'Si tu célèbres chaque succès pendant 1 semaine, tu te sentiras beaucoup plus confiant et motivé. Le succès attire plus de succès !', '{"Tu te sentiras beaucoup plus motivé","Tu auras une meilleure estime de toi","Tu réussiras plus souvent","Tu auras une mentalité de gagnant"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('EMO-01-FR', 'NOMME TON ÉMOTION', 'Aujourd''hui, chaque fois que tu ressens une émotion FORTE (colère, joie, tristesse, peur...), dis À VOIX HAUTE ce que tu ressens.

Exemples :
• "Je me sens en colère parce que..."
• "Je me sens heureux parce que..."
• "Je me sens triste parce que..."', 'emotions', '{"Anger management","Anxiety","Impulsivity"}', '{"Emotion management","Self-awareness","Communication"}', 30, 'Nommer tes émotions est le PREMIER PAS pour les contrôler. Quand tu dis "Je suis en colère", ta colère devient plus petite. C''est une technique de champion !', 'Si tu nommes tes émotions chaque jour pendant 1 semaine, tu les contrôleras beaucoup mieux et tu te sentiras plus calme. Comprendre = contrôler !', '{"Tu contrôleras mieux tes émotions","Tu te sentiras plus calme","Les gens te comprendront mieux","Tu seras moins submergé par les émotions"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('EMO-02-FR', 'RESPIRE 5 FOIS', 'Aujourd''hui, quand tu sens la colère ou le stress monter, ARRÊTE-TOI et respire PROFONDÉMENT 5 fois. Compte dans ta tête.

Technique :
• Inspire par le nez (5 secondes)
• Retiens (2 secondes)
• Expire par la bouche (5 secondes)
• Répète 5 fois', 'emotions', '{"Anger management","Anxiety","Stress"}', '{"Emotion management","Self-control","Calm"}', 30, 'La respiration profonde est un SUPER-POUVOIR. Elle dit à ton cerveau "C''est bon, calme-toi." Les meilleurs athlètes l''utilisent avant de compétitionner. Tu viens d''apprendre une technique de pro !', 'Si tu respires profondément quand tu es stressé pendant 1 semaine, ça deviendra un réflexe et tu seras beaucoup plus calme. Respirer = contrôler !', '{"Tu seras beaucoup plus calme","Tu contrôleras mieux ta colère","Tu prendras de meilleures décisions","Tu te sentiras plus en paix"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('EMO-03-FR', 'ATTENDS 10 SECONDES', 'Aujourd''hui, quand tu as envie de crier ou frapper, ATTENDS 10 secondes avant de réagir. Compte lentement jusqu''à 10.

Technique :
• Ressens la colère
• Compte jusqu''à 10 lentement
• PUIS décide quoi faire', 'emotions', '{"Anger management","Impulsivity"}', '{"Self-control","Emotion management","Reflection"}', 30, 'Les 10 secondes sont MAGIQUES. Elles laissent ton cerveau penser au lieu de juste réagir. Les gens qui attendent avant de réagir sont FORTS, pas faibles.', 'Si tu attends 10 secondes avant de réagir pendant 1 semaine, tu prendras de bien meilleures décisions et tu auras moins de regrets. Patience = pouvoir !', '{"Tu prendras de meilleures décisions","Tu auras moins de regrets","Les gens respecteront ta maîtrise de soi","Tu auras moins de conflits"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('EMO-04-FR', 'ÉCRIS TES ÉMOTIONS', 'Aujourd''hui, écris sur papier (ou tablette) ce que tu ressens quand tu as une émotion forte. Écris TOUT ce qui te vient en tête.

Exemple :
• "Je suis en colère parce que Lucas a pris mon..."
• "Je suis triste parce que..."', 'emotions', '{"Anger management","Anxiety","Sadness"}', '{"Emotion management","Self-expression","Writing"}', 30, 'Écrire tes émotions est PUISSANT. Ça les sort de ta tête et elles font moins mal. C''est une technique que les thérapeutes utilisent. Tu deviens un expert !', 'Si tu écris tes émotions pendant 1 semaine, tu te sentiras beaucoup plus léger et tu te comprendras mieux. Écrire = libérer !', '{"Tu te sentiras plus léger","Tu te comprendras mieux","Tes émotions feront moins mal","Tu auras moins d''explosions émotionnelles"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('EMO-05-FR', 'TROUVE LE DÉCLENCHEUR', 'Aujourd''hui, quand tu ressens une émotion forte, demande-toi : "Qu''est-ce qui m''a fait ressentir ça exactement ?"

Exemples :
• "Je suis en colère parce qu''il a dit..."
• "Je suis stressé parce que je dois..."', 'emotions', '{"Anger management","Anxiety"}', '{"Self-awareness","Emotion management","Analysis"}', 30, 'Comprendre CE QUI déclenche tes émotions est LA CLÉ. Quand tu sais, tu peux te préparer ou l''éviter. C''est devenir un expert de toi-même !', 'Si tu identifies tes déclencheurs pendant 1 semaine, tu anticiperas tes émotions et tu les contrôleras avant qu''elles explosent. Connaissance = pouvoir !', '{"Tu anticiperas tes émotions","Tu les contrôleras mieux","Tu te connaîtras mieux","Tu auras moins de surprises émotionnelles"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('EMO-06-FR', 'PARLE DE TES ÉMOTIONS', 'Aujourd''hui, parle à quelqu''un de confiance (parent, ami) de ce que tu ressens. Sans avoir honte.

Exemple :
• "Je me sens triste parce que..."
• "Je suis stressé par..."', 'emotions', '{"Anxiety","Sadness","Isolation"}', '{"Communication","Emotion management","Trust"}', 30, 'Parler de ses émotions, c''est COURAGEUX. Quand tu partages, tu te sens plus léger et les gens peuvent t''aider. Les gens forts parlent de ce qu''ils ressentent !', 'Si tu parles de tes émotions pendant 1 semaine, tu te sentiras beaucoup moins seul et les gens te comprendront mieux. Partager = alléger !', '{"Tu te sentiras moins seul","Les gens te comprendront mieux","Tu recevras de l''aide et du soutien","Tu te sentiras plus léger"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('EMO-07-FR', 'FAIS QUELQUE CHOSE QUI TE CALME', 'Aujourd''hui, quand tu te sens stressé ou triste, fais une activité qui te CALME (dessiner, écouter de la musique, jouer, sortir dehors...).

Exemples :
• Dessine
• Écoute ta musique préférée
• Joue à {favorite_game}
• Sors dehors', 'emotions', '{"Anxiety","Stress","Sadness"}', '{"Emotion management","Self-care","Coping strategies"}', 30, 'Avoir des activités qui te calment est ESSENTIEL. C''est ta trousse de premiers secours émotionnels. Tu viens de découvrir ton outil personnel pour te sentir mieux !', 'Si tu utilises tes activités calmantes pendant 1 semaine, tu auras des outils puissants pour te sentir mieux à tout moment. Soin de soi = force !', '{"Tu auras des outils pour te sentir mieux","Tu seras moins submergé par les émotions","Tu te sentiras plus calme plus souvent","Tu sauras prendre soin de toi"}', '{"{favorite_game}"}', 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('EMO-08-FR', 'DIS QUELQUE CHOSE DE POSITIF', 'Aujourd''hui, quand tu ressens des émotions négatives, dis À VOIX HAUTE 3 choses POSITIVES sur toi ou sur ta journée.

Exemples :
• "Je suis bon en..."
• "Aujourd''hui j''ai réussi à..."
• "J''aime mon..."', 'emotions', '{"Sadness","Anxiety","Low self-esteem"}', '{"Positive mindset","Self-esteem","Resilience"}', 30, 'Les mots positifs changent ton HUMEUR. Quand tu dis des choses positives, ton cerveau les croit et tu te sens mieux. C''est une technique scientifiquement prouvée !', 'Si tu dis des choses positives chaque jour pendant 1 semaine, tu deviendras beaucoup plus optimiste et heureux. Positivité = magnétique !', '{"Tu seras plus optimiste","Tu te sentiras plus heureux","Tu attireras plus de positivité","Tu rebondiras plus vite"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('EMO-09-FR', 'ACCEPTE TON ÉMOTION', 'Aujourd''hui, quand tu ressens une émotion (même négative), dis-toi : "C''est OK de ressentir ça. C''est normal."

Exemples :
• "C''est OK d''être triste"
• "C''est normal d''être en colère"
• "J''ai le droit de ressentir ça"', 'emotions', '{"Anxiety","Guilt","Self-judgment"}', '{"Self-acceptance","Emotion management","Compassion"}', 30, 'TOUTES les émotions sont VALIDES. Tu as le droit de ressentir ce que tu ressens. Quand tu acceptes tes émotions, elles font moins mal. L''acceptation de soi est un super-pouvoir !', 'Si tu acceptes tes émotions pendant 1 semaine, tu te sentiras beaucoup plus libre et moins coupable. Acceptation = paix !', '{"Tu te sentiras moins coupable","Tes émotions feront moins mal","Tu seras plus gentil avec toi-même","Tu te sentiras plus libre"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('EMO-10-FR', 'SOURIS À TOI-MÊME', 'Aujourd''hui, quand tu te sens triste ou stressé, regarde-toi dans le miroir et SOURIS pendant 30 secondes. Même si c''est forcé !', 'emotions', '{"Sadness","Stress","Low mood"}', '{"Positive mindset","Self-care","Mood regulation"}', 30, 'Sourire (même forcé) dit à ton cerveau "Je suis heureux !" et ton cerveau y CROIT. Ça s''appelle le feedback facial. Les champions l''utilisent !', 'Si tu souris à toi-même pendant 1 semaine, tu te sentiras plus heureux et plus positif. Ton sourire est un outil puissant !', '{"Tu te sentiras plus heureux","Tu seras plus positif","Tu auras de meilleures journées","Tu seras moins affecté par le stress"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('ORG-01-FR', 'PLANIFIE TA JOURNÉE', 'Aujourd''hui, écris sur papier (ou tablette) 3 CHOSES que tu veux faire aujourd''hui. Par ordre de priorité.

Exemple :
1. Finir les devoirs
2. Jouer à {favorite_game}
3. Appeler {best_friend}', 'organization', '{"Procrastination","Disorganization"}', '{"Organization","Planning","Time management"}', 30, 'Planifier sa journée, c''est ce que font les gens À SUCCÈS. Quand tu écris ce que tu veux faire, tu fais 3X plus de choses. Planifier = pouvoir !', 'Si tu planifies ta journée pendant 1 semaine, tu accompliras beaucoup plus et tu te sentiras plus fier. Organisation = efficacité !', '{"Tu accompliras beaucoup plus","Tu te sentiras plus fier","Tu perdras moins de temps","Tu seras plus efficace"}', '{"{favorite_game}","{best_friend}"}', 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('ORG-02-FR', 'RANGE PENDANT 10 MINUTES', 'Aujourd''hui, range ta chambre (ou ton espace) pendant EXACTEMENT 10 minutes. Mets un minuteur et GO !

Quoi ranger :
• Jouets/jeux
• Vêtements
• Affaires d''école
• Bureau', 'organization', '{"Disorganization","Procrastination"}', '{"Organization","Discipline","Environment"}', 30, 'Un espace rangé = un esprit rangé. Quand tu ranges, tu te sens mieux et tu travailles mieux. 10 minutes par jour = une chambre propre tout le temps !', 'Si tu ranges 10 minutes par jour pendant 1 semaine, ta chambre sera toujours propre et tu te sentiras beaucoup mieux. Ordre = calme !', '{"Tu auras une chambre plus propre","Tu te sentiras plus calme","Tu trouveras les choses plus facilement","Tu travailleras mieux"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('ORG-03-FR', 'PRÉPARE TON SAC', 'Aujourd''hui, prépare ton sac d''école (ou d''activité) LA VEILLE AU SOIR. Vérifie que tu as tout.

Checklist :
• Devoirs
• Livres
• Trousse
• Goûter', 'organization', '{"Disorganization","Stress"}', '{"Organization","Anticipation","Preparation"}', 30, 'Préparer la veille = un matin sans stress. Tu n''oublies rien et tu commences la journée FORT. C''est une habitude de champion !', 'Si tu prépares ton sac la veille pendant 1 semaine, tes matins seront beaucoup plus calmes et tu n''oublieras rien. Préparation = paix !', '{"Tu auras des matins plus calmes","Tu n''oublieras rien","Tu seras moins stressé","Tu commenceras la journée mieux"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('ORG-04-FR', 'UNE TÂCHE À LA FOIS', 'Aujourd''hui, quand tu fais quelque chose, concentre-toi sur UNE CHOSE à la fois. Pas de distractions.

Exemples :
• Devoirs → SEULEMENT devoirs
• Jouer → SEULEMENT jouer
• Manger → SEULEMENT manger', 'organization', '{"Concentration difficulty","Procrastination"}', '{"Focus","Concentration","Efficiency"}', 30, 'Faire UNE chose à la fois te rend 10X plus efficace. Ton cerveau fonctionne mieux quand il se concentre. Le multitâche est un mythe !', 'Si tu te concentres sur une chose à la fois pendant 1 semaine, tu accompliras beaucoup plus en moins de temps. Focus = super-pouvoir !', '{"Tu seras beaucoup plus efficace","Tu accompliras plus en moins de temps","Tu feras moins d''erreurs","Tu profiteras plus de ce que tu fais"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('ORG-05-FR', 'FIXE UNE LIMITE DE TEMPS', 'Aujourd''hui, quand tu fais une activité (jouer, devoirs, écrans...), fixe une LIMITE DE TEMPS avant de commencer.

Exemples :
• "Je joue pendant 30 minutes"
• "Je fais mes devoirs pendant 20 minutes"
• Utilise un minuteur !', 'organization', '{"Screen addiction","Procrastination"}', '{"Time management","Self-discipline","Control"}', 30, 'Fixer des limites, c''est être le PATRON de ton temps. Quand tu fixes un temps, tu le respectes et tu contrôles ta vie. C''est un signe de force !', 'Si tu fixes des limites de temps pendant 1 semaine, tu contrôleras beaucoup mieux ton temps et tu feras tout ce que tu veux. Gestion du temps = liberté !', '{"Tu contrôleras mieux ton temps","Tu feras des choses plus variées","Tu respecteras tes engagements","Tu seras plus équilibré"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('ORG-06-FR', 'FINIS CE QUE TU COMMENCES', 'Aujourd''hui, choisis UNE chose à faire et TERMINE-la complètement avant de commencer autre chose.

Exemples :
• Finis ton dessin
• Termine ton Lego
• Finis tes devoirs', 'organization', '{"Procrastination","Lack of perseverance"}', '{"Perseverance","Accomplishment","Discipline"}', 30, 'Finir ce qu''on commence est une qualité de GAGNANT. Quand tu finis, tu te sens fier et fort. Ceux qui finissent réussissent dans la vie !', 'Si tu finis ce que tu commences pendant 1 semaine, tu te sentiras beaucoup plus fier et tu accompliras plus. Terminer = satisfaction !', '{"Tu te sentiras plus fier","Tu accompliras plus de choses","Tu auras une meilleure autodiscipline","On te verra comme quelqu''un de fiable"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('ORG-07-FR', 'REMETS LES CHOSES À LEUR PLACE', 'Aujourd''hui, CHAQUE FOIS que tu utilises quelque chose, remets-le à sa place immédiatement après l''avoir utilisé.

Exemples :
• Jouets → dans le coffre à jouets
• Vêtements → dans le placard
• Jeu → sur l''étagère', 'organization', '{"Disorganization"}', '{"Organization","Discipline","Habits"}', 30, 'Remettre les choses immédiatement = ne jamais ranger pendant des heures ! C''est la règle des 2 secondes. Fais-le MAINTENANT et c''est fait. Simplicité = génie !', 'Si tu remets les choses immédiatement pendant 1 semaine, ça deviendra automatique et ton espace sera toujours rangé. Bonnes habitudes = vie facile !', '{"Ton espace sera toujours rangé","Tu perdras moins de temps à ranger","Tu trouveras les choses plus facilement","Tu te sentiras plus calme"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('ORG-08-FR', 'FAIS UNE LISTE DE TÂCHES', 'Aujourd''hui, écris une liste de 3-5 choses que tu DOIS faire. Coche-les quand c''est fait.

Format :
□ Chose 1
□ Chose 2
□ Chose 3
✅ Quand c''est fait !', 'organization', '{"Procrastination","Disorganization"}', '{"Organization","Planning","Satisfaction"}', 30, 'Les listes de tâches sont PUISSANTES. Quand tu coches les choses, ton cerveau libère de la dopamine (hormone du bonheur). Organisation = plaisir !', 'Si tu fais des listes de tâches pendant 1 semaine, tu accompliras beaucoup plus et tu te sentiras satisfait. Cocher = gagner !', '{"Tu accompliras beaucoup plus","Tu te sentiras satisfait","Tu n''oublieras rien","Tu seras plus organisé"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SOC-01-FR', 'INCLUS QUELQU''UN', 'Aujourd''hui, invite quelqu''un qui est seul à jouer ou travailler avec toi et ton groupe.

Exemple :
• "Tu veux jouer avec nous ?"
• "Viens nous rejoindre !"', 'social', '{"Empathy","Social difficulty"}', '{"Empathy","Inclusion","Leadership"}', 30, 'Inclure les autres est une qualité de LEADER. Quand tu inclus, tu changes la journée de quelqu''un et tu montres ta grandeur. Les gens n''oublient jamais ceux qui les ont inclus !', 'Si tu inclus les gens pendant 1 semaine, tu te feras plein d''amis et on te verra comme quelqu''un de gentil. Inclusion = impact !', '{"Tu te feras plein d''amis","On te verra comme quelqu''un de gentil","Tu changeras la journée des gens","Tu te sentiras bien"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SOC-02-FR', 'DÉFENDS QUELQU''UN', 'Aujourd''hui, si tu vois quelqu''un se faire embêter ou critiquer, DÉFENDS-le (sans violence).

Exemples :
• "Arrête, c''est pas cool"
• "Laisse-le tranquille"
• "Je trouve pas ça drôle"', 'social', '{"Empathy","Courage"}', '{"Courage","Empathy","Justice"}', 30, 'Défendre les autres, c''est être un HÉROS. Ça prend du courage et les gens n''oublient jamais ceux qui les ont défendus. Tu viens de montrer que tu es fort !', 'Si tu défends les gens pendant 1 semaine, tu seras respecté et admiré. Courage = grandeur !', '{"Tu seras respecté et admiré","Tu créeras des amitiés fortes","On te verra comme quelqu''un de courageux","Tu seras fier de toi"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SOC-03-FR', 'PARTAGE QUELQUE CHOSE', 'Aujourd''hui, partage quelque chose que tu as avec quelqu''un (un goûter, un jouet, ton tour...).

Exemples :
• Partage ton goûter
• Prête un jouet
• Laisse quelqu''un passer en premier', 'social', '{"Egocentrism","Social difficulty"}', '{"Generosity","Empathy","Sharing"}', 30, 'Partager montre que tu penses aux autres. Quand tu partages, tu reçois plus en retour. La générosité attire la générosité !', 'Si tu partages pendant 1 semaine, tu verras les gens partager avec toi aussi. Partager = multiplier !', '{"Les gens partageront avec toi","Tu te feras de meilleurs amis","On te verra comme quelqu''un de généreux","Tu te sentiras bien"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SOC-04-FR', 'ORGANISE UNE ACTIVITÉ DE GROUPE', 'Aujourd''hui, organise une activité avec plusieurs amis (un jeu, un sport, un projet...).

Exemple :
• "Qui veut jouer à cache-cache ?"
• "On construit quelque chose ensemble !"', 'social', '{"Shyness","Leadership"}', '{"Leadership","Organization","Social relationships"}', 30, 'Les organisateurs sont des leaders naturels. Quand tu organises, tu montres de l''initiative et les gens te suivent. Le leadership s''apprend en faisant !', 'Si tu organises des activités pendant 1 semaine, tu deviendras un leader naturel et les gens voudront être dans ton équipe. Initiative = pouvoir !', '{"Tu deviendras un leader naturel","Les gens te suivront","Tu auras plus d''influence","Tu te sentiras confiant"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SOC-05-FR', 'AIDE SANS QU''ON TE LE DEMANDE', 'Aujourd''hui, aide quelqu''un SANS qu''il te le demande (faire une corvée, aider pour un travail, porter quelque chose...).

Exemples :
• Aide à mettre la table
• Aide un camarade de classe
• Porte quelque chose de lourd', 'social', '{"Empathy","Egocentrism"}', '{"Empathy","Generosity","Initiative"}', 30, 'Aider sans qu''on te le demande, c''est être PROACTIF. Tu n''attends pas qu''on te demande, tu vois et tu agis. C''est ce que font les gens géniaux !', 'Si tu aides proactivement pendant 1 semaine, les gens t''aimeront et t''aideront plus. Générosité = réciprocité !', '{"Les gens t''aimeront","Tu recevras plus d''aide","On te verra comme quelqu''un de gentil","Tu te sentiras utile"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SOC-06-FR', 'FAIS LA PAIX', 'Aujourd''hui, si deux amis se disputent, essaie de faire la PAIX entre eux.

Exemple :
• "Allez, vous êtes amis, parlons-en"
• "Je pense qu''il y a un malentendu"', 'social', '{"Empathy","Conflict resolution"}', '{"Mediation","Communication","Empathy"}', 30, 'Les pacificateurs sont RESPECTÉS. Quand tu aides les gens à se réconcilier, tu montres de la maturité et les gens te font confiance. C''est une qualité rare !', 'Si tu fais la paix pendant 1 semaine, on te verra comme quelqu''un de sage et digne de confiance. Médiation = respect !', '{"On te verra comme quelqu''un de sage","Les gens te feront confiance","Tu auras moins de conflits autour de toi","Tu te sentiras utile"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SOC-07-FR', 'SOUVIENS-TOI DE QUELQUE CHOSE SUR QUELQU''UN', 'Aujourd''hui, souviens-toi et mentionne quelque chose de personnel sur quelqu''un (ce qu''il aime, ce qu''il a fait, ce qu''il a dit...).

Exemple :
• "Comment s''est passé ton match ?"
• "Tu as fini ton dessin ?"
• "Comment va ton chien ?"', 'social', '{"Social difficulty","Empathy"}', '{"Empathy","Attention","Social relationships"}', 30, 'Se souvenir des détails sur les gens montre qu''ils COMPTENT pour toi. Les gens adorent quand tu te souviens de choses sur eux. C''est comme ça qu''on construit des amitiés profondes !', 'Si tu te souviens des détails sur les gens pendant 1 semaine, tes amitiés deviendront beaucoup plus profondes. Attention = amour !', '{"Tu auras des amitiés plus profondes","Les gens se sentiront importants","Tu seras apprécié","Tu créeras des liens forts"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SOC-08-FR', 'CRÉE UN GROUPE', 'Aujourd''hui, crée un groupe pour quelque chose (un jeu, un projet, un club...) et invite plusieurs personnes.

Exemple :
• "Formons une équipe Minecraft !"
• "Qui veut créer un club de dessin ?"', 'social', '{"Shyness","Leadership"}', '{"Leadership","Initiative","Social relationships"}', 30, 'Créer des groupes, c''est ce que font les LEADERS. Tu n''attends pas d''être invité, tu crées. C''est comme ça que les meilleures choses commencent !', 'Si tu crées des groupes pendant 1 semaine, tu deviendras un leader reconnu et tu auras plein d''amis. Création = leadership !', '{"Tu seras un leader reconnu","Tu auras plein d''amis","Tu auras plus d''influence","Tu créeras des choses"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SOC-09-FR', 'SOURIS À 5 PERSONNES', 'Aujourd''hui, souris sincèrement à 5 personnes différentes que tu croises (camarades, famille, inconnus...).', 'social', '{"Shyness","Social difficulty"}', '{"Social relationships","Positivity","Connection"}', 30, 'Un sourire est PUISSANT. Il change l''humeur des gens et te rend accessible. Les gens adorent ceux qui sourient. C''est gratuit et magique !', 'Si tu souris aux gens pendant 1 semaine, tu verras les gens te sourire en retour et être plus gentils. Sourire = aimant !', '{"Les gens seront plus gentils avec toi","Tu te feras des amis plus facilement","Tu te sentiras plus heureux","Tu illumineras la journée des gens"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SOC-10-FR', 'INVITE QUELQU''UN CHEZ TOI', 'Aujourd''hui, invite {best_friend} ou quelqu''un d''autre à venir chez toi (pour jouer, travailler, manger...).

Exemple :
• "Tu veux venir chez moi samedi ?"
• "Tu veux venir jouer ?"', 'social', '{"Shyness","Social difficulty"}', '{"Social relationships","Initiative","Friendship"}', 30, 'Inviter les gens chez toi est un signe de CONFIANCE. Tu leur ouvres ton monde et ça crée des liens forts. Hospitalité = amitié !', 'Si tu invites les gens chez toi pendant 1 semaine, tes amitiés deviendront beaucoup plus fortes. Ouvrir sa maison = ouvrir son cœur !', '{"Tu auras des amitiés plus fortes","Tu t''amuseras plus","Les gens t''inviteront aussi","Tu te sentiras connecté"}', '{"{best_friend}"}', 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('PROB-01-FR', 'TROUVE 3 SOLUTIONS', 'Aujourd''hui, quand tu as un problème, trouve 3 solutions DIFFÉRENTES avant d''en choisir une.

Format exemple :
• Solution 1: ...
• Solution 2: ...
• Solution 3: ...', 'problem_solving', '{"Impulsivity","Lack of critical thinking"}', '{"Problem-solving","Critical thinking","Creativity"}', 30, 'Les gens intelligents trouvent PLUSIEURS solutions. Quand tu cherches 3 options, tu découvres souvent la meilleure solution que tu n''aurais jamais trouvée en pensant juste à une. C''est de la créativité !', 'Si tu cherches 3 solutions pour chaque problème pendant 1 semaine, tu deviendras un expert en résolution de problèmes. Options multiples = intelligence !', '{"Tu résoudras les problèmes plus facilement","Tu deviendras plus créatif","Les gens te demanderont conseil","Tu prendras de meilleures décisions"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('PROB-02-FR', 'DEMANDE CONSEIL', 'Aujourd''hui, quand tu as un problème difficile, demande conseil à quelqu''un (parent, prof, ami plus âgé...).

Exemple :
• "J''ai un problème avec... Tu as des idées ?"
• "Comment tu ferais toi ?"', 'problem_solving', '{"Isolation","Lack of social skills"}', '{"Problem-solving","Communication","Humility"}', 30, 'Demander conseil est INTELLIGENT ! Les gens qui réussissent demandent toujours des conseils. Tu profites de l''expérience des autres au lieu de refaire leurs erreurs. C''est malin !', 'Si tu demandes conseil quand tu as des problèmes pendant 1 semaine, tu trouveras des solutions plus vite et tu apprendras énormément. Sagesse = demander !', '{"Tu trouveras des solutions plus vite","Tu apprendras de l''expérience des autres","Les gens t''apprécieront pour ton humilité","Tu éviteras beaucoup d''erreurs"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('PROB-03-FR', 'DÉCOMPOSE LE PROBLÈME', 'Aujourd''hui, si tu as un gros problème, décompose-le en petits morceaux plus faciles.

Exemple :
Gros problème : "Je dois ranger toute ma chambre"
→ Petit 1: Ranger le lit
→ Petit 2: Ranger le bureau
→ Petit 3: Ranger par terre', 'problem_solving', '{"Overwhelm","Procrastination"}', '{"Problem-solving","Organization","Strategy"}', 30, 'Les gros problèmes deviennent FACILES quand tu les divises ! C''est ce que font les gens qui réussissent. Chaque petit morceau est simple, et à la fin tout est fait. Diviser = conquérir !', 'Si tu décomposes tes problèmes pendant 1 semaine, tu verras que rien n''est vraiment trop difficile. Stratégie = succès !', '{"Tu ne seras plus submergé par les gros problèmes","Tu accompliras plus de choses","Tu te sentiras plus capable","Tu développeras une pensée stratégique"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('PROB-04-FR', 'ESSAIE UNE AUTRE FAÇON', 'Aujourd''hui, si quelque chose ne marche pas, essaie d''une façon DIFFÉRENTE au lieu d''abandonner.

Exemple :
• Ça marche pas comme ça → Essaie autrement
• Toujours pas → Encore autrement
• Continue jusqu''à trouver !', 'problem_solving', '{"Frustration","Lack of perseverance"}', '{"Perseverance","Creativity","Problem-solving"}', 30, 'La persévérance avec FLEXIBILITÉ, c''est la clé ! Faire la même chose encore et encore = folie. Essayer différemment à chaque fois = génie. Tu viens de devenir un scientifique !', 'Si tu essaies différentes façons au lieu d''abandonner pendant 1 semaine, tu réussiras beaucoup plus de choses. Adaptabilité = réussite !', '{"Tu abandonneras moins","Tu trouveras plus de solutions","Tu deviendras plus créatif","Tu réussiras plus souvent"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('PROB-05-FR', 'APPRENDS DE TES ERREURS', 'Aujourd''hui, quand tu fais une erreur, demande-toi : "Qu''est-ce que j''ai appris ? Comment faire mieux la prochaine fois ?"

Exemples :
• "J''ai perdu parce que... La prochaine fois je vais..."
• "J''ai raté parce que... Maintenant je sais que..."', 'problem_solving', '{"Fear of failure","Low self-esteem"}', '{"Growth mindset","Learning","Resilience"}', 30, 'Les erreurs sont des CADEAUX ! Chaque erreur t''enseigne quelque chose. Les gens qui réussissent font plus d''erreurs que les autres, ils apprennent juste plus vite. Erreur = leçon !', 'Si tu apprends de tes erreurs pendant 1 semaine, tu progresseras super vite et tu auras moins peur d''essayer. Échec = apprentissage !', '{"Tu progresseras beaucoup plus vite","Tu auras moins peur des erreurs","Tu deviendras plus intelligent","Tu développeras un esprit de croissance"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('PROB-06-FR', 'UTILISE LES RESSOURCES DISPONIBLES', 'Aujourd''hui, quand tu as un problème, utilise TOUTES les ressources disponibles (internet, livres, personnes, apps...).

Exemples :
• Cherche sur YouTube
• Demande à un adulte
• Regarde dans un livre
• Utilise une app', 'problem_solving', '{"Lack of resourcefulness"}', '{"Resourcefulness","Research","Independence"}', 30, 'Les ressources sont PARTOUT. Les gens intelligents utilisent tous les outils disponibles. Tu vis à une époque où tu peux tout apprendre. Utilise-le !', 'Si tu utilises toutes les ressources pendant 1 semaine, tu résoudras les problèmes beaucoup plus vite et tu deviendras super débrouillard. Ressources = pouvoir !', '{"Tu résoudras les problèmes plus vite","Tu seras plus indépendant","Tu apprendras plus","On te verra comme quelqu''un de débrouillard"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('PROB-07-FR', 'TESTE TA SOLUTION', 'Aujourd''hui, quand tu penses avoir une solution, TESTE-la d''abord en petit avant de tout faire.

Exemple :
• Tu penses que X va marcher → Essaie juste un peu
• Si ça marche → Continue !
• Si ça marche pas → Change avant de perdre du temps', 'problem_solving', '{"Impulsivity","Lack of planning"}', '{"Testing","Strategy","Efficiency"}', 30, 'Tester avant de tout faire, c''est MALIN ! Tu évites de perdre du temps et de l''énergie si ça marche pas. Les scientifiques testent toujours. Test = intelligence !', 'Si tu testes tes solutions pendant 1 semaine, tu éviteras beaucoup d''erreurs et tu seras beaucoup plus efficace. Tester = économiser !', '{"Tu éviteras beaucoup d''erreurs","Tu seras plus efficace","Tu perdras moins de temps","Tu deviendras plus stratégique"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('PROB-08-FR', 'RESTE CALME', 'Aujourd''hui, quand tu as un problème, respire profondément 3 fois AVANT de réagir ou décider.

Technique :
1. Problème apparaît
2. Respire 3 fois profondément  
3. PUIS pense à la solution', 'problem_solving', '{"Impulsivity","Anxiety","Panic"}', '{"Calm","Self-control","Clear thinking"}', 30, 'Le calme est un SUPER-POUVOIR pour résoudre les problèmes. Quand tu paniques, ton cerveau ne pense pas bien. Quand tu es calme, les solutions viennent facilement. Calme = clarté !', 'Si tu restes calme face aux problèmes pendant 1 semaine, tu les résoudras beaucoup mieux et tu seras moins stressé. Respirer = résoudre !', '{"Tu résoudras mieux les problèmes","Tu seras moins stressé","Tu prendras de meilleures décisions","Les gens t''admireront pour ton calme"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SCREEN-01-FR', 'PAS D''ÉCRANS 1H AVANT LE COUCHER', 'Aujourd''hui, éteins TOUS les écrans (téléphone, tablette, TV, console) 1 HEURE avant d''aller te coucher.

Quoi faire à la place :
• Lire
• Parler avec ta famille
• Dessiner
• Préparer le lendemain', 'screens', '{"Screen addiction","Sleep problems"}', '{"Digital hygiene","Sleep quality","Self-control"}', 30, 'La lumière bleue des écrans DÉTRUIT ton sommeil. 1 heure avant le lit = sommeil de qualité. Sommeil de qualité = meilleure journée demain !', 'Si tu arrêtes les écrans 1 heure avant le coucher pendant 1 semaine, tu dormiras beaucoup mieux et tu auras plus d''énergie. Sommeil = performance !', '{"Tu dormiras beaucoup mieux","Tu auras plus d''énergie","Tu te réveilleras plus facilement","Tu seras plus concentré dans la journée"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SCREEN-02-FR', 'PAS DE {addiction_detail} AUJOURD''HUI', 'Aujourd''hui, ne joue PAS DU TOUT à {addiction_detail}. Fais autre chose à la place !

Alternatives :
• Joue à un jeu différent
• Sors dehors
• Joue avec {best_friend}
• Fais {favorite_activity}', 'screens', '{"Screen addiction","Video game addiction"}', '{"Self-control","Balance","Alternatives"}', 30, 'Casser une habitude pendant 1 jour montre que tu es PLUS FORT que le jeu. Tu le contrôles, pas l''inverse. Ça c''est la liberté !', 'Si tu prends des pauses de {addiction_detail} régulièrement, tu en profiteras PLUS quand tu joueras et tu auras une vie plus équilibrée. Contrôle = liberté !', '{"Tu seras plus équilibré","Tu profiteras plus quand tu joueras","Tu découvriras d''autres activités","Tu auras plus de contrôle"}', '{"{addiction_detail}","{best_friend}","{favorite_activity}"}', 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SCREEN-03-FR', 'MAXIMUM 2H D''ÉCRANS', 'Aujourd''hui, limite ton temps d''écran TOTAL à 2 HEURES maximum (jeux, YouTube, TikTok, TV...). Note le temps !

Technique :
• Note l''heure de début
• Note l''heure de fin
• Total = max 2h', 'screens', '{"Screen addiction","Excessive usage"}', '{"Self-control","Time management","Balance"}', 30, 'Fixer des limites, c''est être le PATRON de ton temps. 2 heures par jour = 14 heures par semaine pour les écrans + 100+ heures pour tout le reste !', 'Si tu limites les écrans à 2 heures pendant 1 semaine, tu accompliras TELLEMENT plus et tu te sentiras plus équilibré. Limites = liberté !', '{"Tu accompliras beaucoup plus","Tu te sentiras plus équilibré","Tu auras des activités plus variées","Tu auras un meilleur contrôle"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SCREEN-04-FR', 'REPAS SANS ÉCRAN', 'Aujourd''hui, mange AU MOINS un repas avec ZÉRO écran (pas de téléphone, pas de TV, pas de tablette).

À la place :
• Parle avec ta famille
• Regarde les gens
• Profite de ta nourriture
• Sois présent', 'screens', '{"Screen addiction","Mindless eating"}', '{"Presence","Family bonds","Mindfulness"}', 30, 'Manger avec des écrans te rend ABSENT. Quand tu manges sans écrans, tu profites plus et tu te connectes aux gens. Présence = vie !', 'Si tu manges sans écrans pendant 1 semaine, tes liens familiaux seront plus forts et tu profiteras plus des repas. Présence = connexion !', '{"Liens familiaux plus forts","Tu profiteras plus des repas","Meilleures conversations","Tu seras plus présent"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SCREEN-05-FR', 'SUPPRIME UNE APP', 'Aujourd''hui, supprime (ou cache) UNE app qui te fait perdre du temps (TikTok, un jeu, YouTube...).

Critères :
• Quelle app tu utilises le PLUS ?
• Laquelle t''apporte le MOINS ?
• Supprime-la pendant 1 semaine !', 'screens', '{"Screen addiction","Time wasting"}', '{"Self-control","Digital minimalism","Courage"}', 30, 'Supprimer une app tentante, c''est être FORT. Tu choisis ce qui est bon pour toi plutôt que ce qui est facile. Ça c''est la maturité !', 'Si tu supprimes les apps qui font perdre du temps pendant 1 semaine, tu verras combien de temps tu gagnes et comme tu te sens mieux. Moins = plus !', '{"Tu auras beaucoup plus de temps","Tu seras plus productif","Tu te sentiras plus en contrôle","Tu feras des choses plus intéressantes"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SCREEN-06-FR', 'TEMPS DEHORS', 'Aujourd''hui, passe AU MOINS 1 heure dehors SANS écrans.

Idées :
• Joue au parc
• Fais du vélo
• Marche
• Sport', 'screens', '{"Screen addiction","Sedentary lifestyle"}', '{"Physical activity","Nature","Balance"}', 30, 'La nature RECHARGE ton cerveau. 1 heure dehors = meilleure humeur, meilleure santé, meilleures idées. Les humains ont besoin de nature !', 'Si tu passes 1 heure dehors chaque jour pendant 1 semaine, tu te sentiras beaucoup plus heureux et en meilleure santé. Nature = médecine !', '{"Tu te sentiras plus heureux","Tu seras en meilleure santé","Tu auras plus d''énergie","Tu dormiras mieux"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SCREEN-07-FR', 'REMPLACE L''ÉCRAN PAR UNE ACTIVITÉ', 'Aujourd''hui, quand tu veux utiliser des écrans, fais une AUTRE activité d''abord pendant 15 minutes. Puis décide si tu veux toujours les écrans.

Alternatives :
• Lire
• Dessiner
• Jouer
• Construire quelque chose', 'screens', '{"Screen addiction","Automatic behavior"}', '{"Alternatives","Creativity","Choice"}', 30, 'Souvent tu prends les écrans par HABITUDE, pas par réel désir. Quand tu fais autre chose d''abord, tu réalises que tu n''as pas toujours besoin d''écrans !', 'Si tu essaies des alternatives avant les écrans pendant 1 semaine, tu découvriras que tu aimes d''autres choses PLUS. Variété = richesse !', '{"Tu découvriras d''autres activités que tu adores","Tu utiliseras moins les écrans","Tu seras plus créatif","Tu auras plus de variété"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SCREEN-08-FR', 'MINUTEUR D''ÉCRAN', 'Aujourd''hui, mets un minuteur AVANT d''utiliser les écrans. Quand ça sonne, ARRÊTE immédiatement !

Technique :
• Décide de la durée (ex: 30 min)
• Mets le minuteur
• Quand ça sonne → STOP', 'screens', '{"Screen addiction","Time loss"}', '{"Self-discipline","Time management","Control"}', 30, 'Utiliser un minuteur te rend CONSCIENT du temps. Tu décides avant, pas après. Ça c''est prendre le contrôle !', 'Si tu utilises des minuteurs pendant 1 semaine, tu contrôleras beaucoup mieux ton temps d''écran. Conscience = contrôle !', '{"Tu contrôleras mieux ton temps","Tu respecteras tes limites","Tu seras plus discipliné","Tu feras des choses plus variées"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SCREEN-09-FR', 'PAS D''ÉCRANS LE MATIN', 'Aujourd''hui, n''utilise PAS d''écrans pendant la PREMIÈRE HEURE après le réveil.

Routine matinale :
• Se lever
• Se préparer
• Petit déjeuner
• Préparer la journée
• PUIS écrans si tu veux', 'screens', '{"Screen addiction","Phone first thing"}', '{"Morning routine","Productivity","Control"}', 30, 'Commencer la journée avec les écrans PROGRAMME ton cerveau pour la distraction. Commencer sans = journée productive. Matin = élan !', 'Si tu sautes les écrans le matin pendant 1 semaine, tes journées seront beaucoup plus productives. Matin = ton de la journée !', '{"Tu seras plus productif","Tu auras de meilleurs matins","Tu seras plus concentré","Tu te sentiras plus en contrôle"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SCREEN-10-FR', 'COMPTE TES DÉVERROUILLAGES', 'Aujourd''hui, chaque fois que tu déverrouilles ton téléphone, fais une marque sur papier. Compte à la fin !

Format :
| | | | | | ...
Total = ?', 'screens', '{"Screen addiction","Unconscious usage"}', '{"Awareness","Tracking","Consciousness"}', 30, 'Compter te rend CONSCIENT. La plupart des gens déverrouillent 100+ fois par jour sans s''en rendre compte ! La conscience est la première étape du changement !', 'Si tu traces ton utilisation du téléphone pendant 1 semaine, tu deviendras beaucoup plus conscient et tu l''utiliseras moins. Conscience = changement !', '{"Tu seras plus conscient","Tu utiliseras moins le téléphone","Tu seras plus intentionnel","Tu auras plus de contrôle"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SCREEN-11-FR', 'MODE NIVEAUX DE GRIS', 'Aujourd''hui, mets ton téléphone en mode NIVEAUX DE GRIS (noir et blanc). Utilise-le toute la journée comme ça !

Comment :
• iPhone : Réglages > Accessibilité > Affichage
• Android : Paramètres > Accessibilité > Couleur', 'screens', '{"Screen addiction","App appeal"}', '{"Digital minimalism","Less addiction","Awareness"}', 30, 'Les couleurs rendent les apps ADDICTIVES. En niveaux de gris, elles sont ennuyeuses et tu les utilises moins. C''est un hack de cerveau !', 'Si tu utilises les niveaux de gris pendant 1 semaine, tu utiliseras ton téléphone beaucoup moins sans effort. Ennuyeux = liberté !', '{"Tu utiliseras beaucoup moins ton téléphone","Les apps seront moins tentantes","Tu te sentiras plus libre","Tu seras moins accro"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SCREEN-12-FR', 'TÉLÉPHONE DANS UNE AUTRE PIÈCE', 'Aujourd''hui, quand tu fais tes devoirs ou que tu lis, mets ton téléphone dans une AUTRE PIÈCE. Pas juste silencieux, LOIN !', 'screens', '{"Screen addiction","Distraction","Temptation"}', '{"Focus","Self-control","Productivity"}', 30, 'Même voir ton téléphone DISTRAIT ton cerveau. Dans une autre pièce = 10X meilleure concentration. Distance = pouvoir !', 'Si tu te sépares de ton téléphone pendant le travail pendant 1 semaine, ta productivité va exploser. Distance = focus !', '{"Tu seras 10X plus concentré","Tu travailleras beaucoup plus vite","Tu seras moins tenté","Tu accompliras plus"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SCREEN-13-FR', 'PAS DE LECTURE AUTOMATIQUE', 'Aujourd''hui, désactive la LECTURE AUTOMATIQUE sur YouTube/Netflix. CHOISIS consciemment quoi regarder ensuite !

Paramètres :
• YouTube : Paramètres > Lecture automatique
• Netflix : Paramètres du compte > Lecture', 'screens', '{"Screen addiction","Binge watching"}', '{"Conscious choice","Control","Intention"}', 30, 'La lecture automatique te PIÈGE. Tu regardes 10 vidéos au lieu d''1 ! Quand tu choisis, tu reprends le contrôle. Choix = liberté !', 'Si tu désactives la lecture automatique pendant 1 semaine, tu regarderas beaucoup moins et choisiras mieux. Intention = contrôle !', '{"Tu regarderas beaucoup moins","Tu choisiras du meilleur contenu","Tu auras plus de temps","Tu seras plus en contrôle"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SCREEN-14-FR', 'NOTIFICATIONS OFF', 'Aujourd''hui, désactive TOUTES les notifications non essentielles (jeux, réseaux sociaux, YouTube...).

Garde seulement :
• Messages/SMS
• Appels
• Alarmes', 'screens', '{"Screen addiction","Constant interruptions"}', '{"Focus","Peace","Control"}', 30, 'Chaque notification CASSE ta concentration. Sans notifications = paix mentale et focus. Silence = pouvoir !', 'Si tu désactives les notifications pendant 1 semaine, tu seras beaucoup plus concentré et paisible. Silence = productivité !', '{"Tu seras beaucoup plus concentré","Tu auras la paix mentale","Tu seras moins distrait","Tu contrôleras ton attention"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('SCREEN-15-FR', 'JOURNÉE ÉCRAN-FREE', 'Aujourd''hui, passe TOUTE UNE JOURNÉE sans écrans de divertissement (garde juste pour urgences).

Alternatives :
• Lis
• Joue dehors
• Vois {best_friend}
• Fais {favorite_activity}
• Crée quelque chose', 'screens', '{"Screen addiction","Digital dependence"}', '{"Independence","Balance","Real life"}', 30, 'Une journée sans écrans te montre que tu n''en as PAS BESOIN. Tu découvres qu''il y a TELLEMENT à faire ! C''est libérateur !', 'Si tu fais une journée écran-free chaque semaine pendant 1 mois, tu te sentiras tellement plus libre et équilibré. Vraie vie = meilleure vie !', '{"Tu découvriras que tu n''en as pas besoin","Tu te sentiras plus libre","Tu feras plein d''autres activités","Tu seras plus équilibré"}', '{"{best_friend}","{favorite_activity}"}', 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('AI-01-FR', 'POSE UNE QUESTION À L''IA', 'Aujourd''hui, utilise l''IA (ChatGPT, Google Bard, Siri...) pour poser une question sur quelque chose que tu apprends.

Exemples :
• "Explique la photosynthèse simplement"
• "Aide-moi avec ce problème de maths"
• "Donne-moi des idées pour..."', 'digital_ai', '{"Lack of resourcefulness","Fear of technology"}', '{"AI usage","Learning","Resourcefulness"}', 30, 'L''IA est un OUTIL comme une calculatrice. Les gens intelligents utilisent tous les outils disponibles. Utiliser l''IA pour apprendre = être intelligent !', 'Si tu utilises l''IA pour apprendre pendant 1 semaine, tu apprendras beaucoup plus vite. IA = turbo d''apprentissage !', '{"Tu apprendras beaucoup plus vite","Tu trouveras des réponses facilement","Tu seras plus autonome","Tu maîtriseras l''IA"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('AI-02-FR', 'CRÉE AVEC L''IA', 'Aujourd''hui, utilise l''IA pour CRÉER quelque chose (une histoire, une image, une idée de chanson, un concept de jeu...).

Outils :
• ChatGPT pour le texte
• DALL-E/Midjourney pour les images
• N''importe quelle IA créative', 'digital_ai', '{"Lack of creativity"}', '{"AI usage","Creativity","Creation"}', 30, 'L''IA est un PARTENAIRE CRÉATIF. Tu as les idées, l''IA aide à les exécuter. Ensemble = POUVOIR !', 'Si tu crées avec l''IA pendant 1 semaine, tu réaliseras que c''est un outil puissant pour tes idées. IA = amplificateur !', '{"Tu créeras plus de choses","Tu auras de plus grandes idées","Tu maîtriseras les outils IA","Tu seras plus créatif"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('AI-03-FR', 'VÉRIFIE L''IA', 'Aujourd''hui, demande quelque chose à l''IA puis VÉRIFIE la réponse sur une autre source (livre, adulte, Google...).

Processus :
1. Demande à l''IA
2. Obtiens la réponse
3. Vérifie ailleurs
4. Compare', 'digital_ai', '{"Blind trust","Lack of critical thinking"}', '{"Critical thinking","Verification","Media literacy"}', 30, 'L''IA peut faire des ERREURS. Les gens intelligents vérifient. Vérifie toujours les informations importantes. Pensée critique = pouvoir !', 'Si tu vérifies les faits pendant 1 semaine, tu deviendras beaucoup plus critique et intelligent. Vérification = sagesse !', '{"Tu seras plus critique","Tu éviteras les erreurs","Tu seras plus intelligent","Tu feras confiance sagement"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('AI-04-FR', 'APPRENDS À CODER 15 MIN', 'Aujourd''hui, passe 15 minutes à apprendre à coder (Scratch, Python, JavaScript...).

Ressources :
• Scratch.mit.edu
• Code.org
• Tutoriels YouTube', 'digital_ai', '{"Fear of coding"}', '{"Coding","Future skills","Logic"}', 30, 'Le code est le LANGAGE du futur. 15 minutes par jour = expert en 1 an. Commence maintenant = énorme avantage !', 'Si tu apprends le code pendant 1 semaine, tu comprendras comment fonctionne la technologie. Code = super-pouvoir !', '{"Tu comprendras la technologie","Tu créeras des programmes","Tu auras des compétences futures","Tu penseras logiquement"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('AI-05-FR', 'RECHERCHE EFFICACEMENT', 'Aujourd''hui, quand tu cherches sur Google, utilise des techniques AVANCÉES (guillemets, moins, site:...).

Techniques :
• "phrase exacte" → correspondance exacte
• mot -exclure → sans le mot
• site:wikipedia.org → sur un site spécifique', 'digital_ai', '{"Inefficient searching"}', '{"Search skills","Research","Efficiency"}', 30, 'Bien chercher = trouver l''information 10X plus vite. C''est une COMPÉTENCE qui te servira pour toujours. Les maîtres cherchent bien !', 'Si tu cherches efficacement pendant 1 semaine, tu trouveras n''importe quoi super vite. Recherche = pouvoir !', '{"Tu trouveras l''information plus vite","Tu apprendras plus vite","Tu seras plus efficace","Tu seras plus autonome"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('AI-06-FR', 'ENSEIGNE QUELQUE CHOSE À L''IA', 'Aujourd''hui, essaie d''ENSEIGNER quelque chose à l''IA. Explique un concept et demande-lui de le répéter.

Processus :
• Choisis quelque chose que tu connais
• Explique-le à l''IA
• Demande à l''IA de répéter
• Corrige si c''est faux', 'digital_ai', '{"Passive usage"}', '{"Teaching","Understanding","Communication"}', 30, 'Enseigner quelque chose te fait MIEUX comprendre. Même enseigner à l''IA améliore tes connaissances. Enseigner = maîtriser !', 'Si tu pratiques l''enseignement pendant 1 semaine, tu comprendras les choses beaucoup mieux. Enseigner = apprentissage profond !', '{"Tu comprendras mieux","Tu communiqueras mieux","Tu maîtriseras les concepts","Tu penseras plus clairement"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('AI-07-FR', 'VÉRIFIE TON EMPREINTE DIGITALE', 'Aujourd''hui, cherche ton NOM sur Google. Vois ce qui apparaît. Demande à tes parents de t''aider à vérifier ton empreinte digitale.', 'digital_ai', '{"Unawareness","Digital naivety"}', '{"Digital awareness","Privacy","Reputation"}', 30, 'Tout ce que tu postes en ligne reste POUR TOUJOURS. Vérifier ton empreinte = savoir ce que les autres voient. Conscience = protection !', 'Si tu surveilles ton empreinte digitale pendant 1 mois, tu seras beaucoup plus prudent en ligne. Conscience = sécurité !', '{"Tu seras plus prudent en ligne","Tu protégeras ta réputation","Tu seras plus en sécurité","Tu seras plus intelligent en ligne"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('AI-08-FR', 'FORCE DES MOTS DE PASSE', 'Aujourd''hui, vérifie si tes mots de passe sont FORTS (longs, différents pour chaque site, avec chiffres/symboles).

Mot de passe fort :
• 12+ caractères
• Lettres + chiffres + symboles
• Différent pour chaque site
• Utilise un gestionnaire de mots de passe !', 'digital_ai', '{"Security naivety"}', '{"Security","Privacy","Digital hygiene"}', 30, 'Mots de passe faibles = facile à pirater. Mots de passe forts = sécurité. Ça prend 2 minutes à créer, protège pour toujours !', 'Si tu utilises des mots de passe forts partout, tu ne te feras jamais pirater. Sécurité = paix !', '{"Tu seras protégé","Tes comptes seront en sécurité","Tu éviteras le piratage","Tu seras sécurisé"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('AI-09-FR', 'REPÈRE LES FAUSSES NOUVELLES', 'Aujourd''hui, quand tu vois une information en ligne, demande-toi : "Est-ce vrai ? Qui le dit ? Quelle est la source ?"

Checklist :
• ✅ Qui l''a écrit ?
• ✅ Quelle est la source ?
• ✅ Est-ce que ça semble exagéré ?
• ✅ Puis-je vérifier ailleurs ?', 'digital_ai', '{"Blind trust","Lack of critical thinking"}', '{"Critical thinking","Media literacy","Wisdom"}', 30, 'Internet est plein de MENSONGES. Les gens intelligents vérifient. Demande toujours : "Est-ce vraiment vrai ?" Pensée critique = pouvoir !', 'Si tu vérifies les informations pendant 1 semaine, tu deviendras beaucoup plus difficile à tromper. Sagesse = vérification !', '{"Tu seras plus difficile à tromper","Tu seras plus intelligent","Tu éviteras de propager des mensonges","Tu seras plus sage"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('AI-10-FR', 'PARAMÈTRES DE CONFIDENTIALITÉ', 'Aujourd''hui, vérifie tes paramètres de confidentialité sur UNE app/réseau (Instagram, TikTok, Snapchat...). Rends-le plus privé !

Vérifie :
• Qui peut voir tes posts ?
• Qui peut t''envoyer des messages ?
• Quelles infos sont publiques ?', 'digital_ai', '{"Privacy naivety"}', '{"Privacy","Security","Awareness"}', 30, 'Les paramètres par défaut ne sont généralement PAS PRIVÉS. Vérifier les paramètres = te protéger. Vie privée = sécurité !', 'Si tu vérifies tous les paramètres de confidentialité, tu seras beaucoup plus en sécurité en ligne. Vie privée = protection !', '{"Tu seras plus en sécurité en ligne","Moins d''étrangers te verront","Tu auras plus de contrôle","Tu seras protégé"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('AI-11-FR', 'CRÉE QUELQUE CHOSE DE DIGITAL', 'Aujourd''hui, crée quelque chose de digital (une vidéo, un montage, un dessin, un site web...).

Outils :
• Canva
• iMovie/CapCut
• Scratch
• N''importe quel outil de création', 'digital_ai', '{"Passive consumption"}', '{"Creation","Digital skills","Creativity"}', 30, 'CRÉER est 10X mieux que consommer. Quand tu crées, tu apprends et tu grandis. Les créateurs dominent le monde digital !', 'Si tu crées du contenu digital pendant 1 semaine, tu développeras des compétences précieuses. Création = valeur !', '{"Tu auras des compétences précieuses","Tu seras plus créatif","Tu comprendras mieux la technologie","Tu créeras de la valeur"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('AI-12-FR', 'RACCOURCIS CLAVIER', 'Aujourd''hui, apprends et utilise 3 raccourcis clavier sur ton ordinateur.

Essentiels :
• Ctrl/Cmd + C = Copier
• Ctrl/Cmd + V = Coller
• Ctrl/Cmd + Z = Annuler', 'digital_ai', '{"Inefficiency"}', '{"Efficiency","Productivity","Tech skills"}', 30, 'Les raccourcis te rendent 10X PLUS RAPIDE sur ordinateur. Les pros utilisent des raccourcis pour tout. Vitesse = pouvoir !', 'Si tu utilises les raccourcis pendant 1 semaine, ils deviendront automatiques et tu seras super rapide. Efficacité = maîtrise !', '{"Tu seras 10X plus rapide","Tu seras plus efficace","Tu auras l''air d''un pro","Tu économiseras des heures"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('AI-13-FR', 'EXPLIQUE CE QUE L''IA NE PEUT PAS FAIRE', 'Aujourd''hui, réfléchis et écris : Quelle est UNE chose que l''IA ne peut pas faire mais que TOI tu peux ?

Exemples :
• Ressentir des émotions
• Câliner
• Avoir de l''empathie réelle
• Jouer avec {best_friend}', 'digital_ai', '{"Over-reliance on AI"}', '{"Critical thinking","Human value","Self-awareness"}', 30, 'L''IA est puissante mais tu es UNIQUE. Tu as des choses que l''IA n''aura jamais. Humanité = irremplaçable !', 'Si tu te rappelles ce qui te rend humain chaque jour, tu utiliseras l''IA avec sagesse. Humanité > IA !', '{"Tu utiliseras l''IA sagement","Tu valoriseras ton humanité","Tu ne dépendras pas trop de l''IA","Tu seras équilibré"}', '{"{best_friend}"}', 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('AI-14-FR', 'ENSEIGNE QUELQUE CHOSE SANS ÉCRAN', 'Aujourd''hui, apprends quelque chose de NOUVEAU mais utilise un LIVRE, un humain, ou l''expérience réelle - PAS d''écrans !', 'digital_ai', '{"Screen dependence"}', '{"Traditional learning","Balance","Resourcefulness"}', 30, 'Les écrans sont utiles mais pas tout ! Livres, humains, expériences = aussi puissants. Variété = richesse !', 'Si tu apprends sans écrans parfois, tu développeras plus de façons d''apprendre. Diversité = force !', '{"Tu auras plus de façons d''apprendre","Tu seras moins dépendant des écrans","Tu connecteras mieux avec les gens","Tu seras plus équilibré"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('AI-15-FR', 'ORGANISE TES FICHIERS', 'Aujourd''hui, organise UN dossier sur ton ordinateur/tablette (devoirs, photos, téléchargements...).

Technique :
• Crée des dossiers clairs
• Renomme les fichiers
• Supprime l''inutile', 'digital_ai', '{"Digital mess"}', '{"Organization","Digital hygiene","Efficiency"}', 30, 'Organisation digitale = trouver tout RAPIDEMENT. 10 minutes d''organisation = économiser des heures de recherche !', 'Si tu organises tes fichiers pendant 1 semaine, tu seras beaucoup plus efficace. Organisation = efficacité !', '{"Tu trouveras tout rapidement","Tu seras moins stressé","Tu seras plus efficace","Tu auras plus de contrôle"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('FAM-01-FR', 'AIDE À LA MAISON', 'Aujourd''hui, aide à la maison SANS qu''on te le demande (vaisselle, rangement, table, corvées...).

Exemples :
• Mets/débarrasse la table
• Fais la vaisselle
• Range ta chambre
• Sors les poubelles', 'family', '{"Egocentrism","Lack of contribution"}', '{"Responsibility","Contribution","Family bonds"}', 30, 'Aider sans qu''on te le demande montre de la MATURITÉ. Ta famille t''appréciera et t''aimera plus. Contribution = amour !', 'Si tu aides de façon proactive pendant 1 semaine, ta famille sera plus heureuse et tu te sentiras valorisé. Aider = appartenance !', '{"Ta famille t''aimera plus","Tu te sentiras valorisé","Tu seras plus mature","La vie de famille sera plus facile"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('FAM-02-FR', 'PARLE AVEC TES PARENTS', 'Aujourd''hui, aie une VRAIE conversation avec un parent pendant 15 minutes (sur sa journée, sa vie, ses rêves...).

Questions :
• "Comment s''est passée ta journée ?"
• "Tu faisais quoi à mon âge ?"
• "C''est quoi ton rêve ?"', 'family', '{"Lack of communication","Disconnect"}', '{"Communication","Family bonds","Empathy"}', 30, 'Tes parents ont des VIES et des histoires. Quand tu demandes, ils se sentent valorisés et vous vous connectez. Connexion = amour !', 'Si tu parles avec tes parents chaque jour pendant 1 semaine, votre lien sera beaucoup plus fort. Communication = connexion !', '{"Vous aurez des liens plus forts","Tu les connaîtras mieux","Ils se sentiront valorisés","Vous aurez une meilleure relation"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('FAM-03-FR', 'JOUE AVEC {sibling_name}', 'Aujourd''hui, joue avec {sibling_name} pendant AU MOINS 30 minutes. Fais quelque chose qu''IL/ELLE veut !

Règles :
• Laisse-le/la choisir
• Pas de disputes
• Sois patient
• Amusez-vous ensemble', 'family', '{"Sibling conflicts","Egocentrism"}', '{"Family bonds","Empathy","Generosity"}', 30, 'Les frères et sœurs sont tes PREMIERS amis. Quand vous jouez ensemble gentiment, vous créez des souvenirs pour toujours. Amour fraternel = spécial !', 'Si tu joues avec tes frères et sœurs régulièrement, votre lien sera incassable. Frères et sœurs = amis pour la vie !', '{"Lien fraternel plus fort","Moins de conflits","Meilleurs souvenirs","Amitié pour la vie"}', '{"{sibling_name}"}', 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('FAM-04-FR', 'REPAS EN FAMILLE', 'Aujourd''hui, mange AU MOINS un repas tous ensemble en famille (pas d''écrans, pas de distractions !).

À table :
• Tout le monde présent
• Parlez ensemble
• Partagez votre journée
• Profitez du moment', 'family', '{"Family disconnect","Isolation"}', '{"Family bonds","Communication","Togetherness"}', 30, 'Les repas en famille créent les liens LES PLUS FORTS. Quand vous mangez ensemble et parlez, vous vous connectez profondément. Repas = amour !', 'Si vous mangez ensemble pendant 1 semaine, votre famille sera beaucoup plus proche et heureuse. Ensemble = fort !', '{"Famille beaucoup plus proche","Meilleure communication","Liens plus forts","Maison plus heureuse"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('FAM-05-FR', 'DIS JE T''AIME', 'Aujourd''hui, dis à AU MOINS un membre de la famille "Je t''aime" (parent, frère/sœur, grand-parent...).', 'family', '{"Lack of expression","Shyness"}', '{"Love expression","Family bonds","Vulnerability"}', 30, 'Dire "Je t''aime" est PUISSANT. La famille a besoin de l''entendre. Ne suppose pas qu''ils le savent, DIS-le leur. Mots = amour !', 'Si tu exprimes ton amour chaque jour pendant 1 semaine, vos liens familiaux seront incroyablement forts. Expression = connexion !', '{"Liens familiaux beaucoup plus forts","Plus d''amour à la maison","Tout le monde se sent valorisé","Famille plus heureuse"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('FAM-06-FR', 'FAIS LA PAIX AVEC TON FRÈRE/SŒUR', 'Aujourd''hui, si tu te disputes avec {sibling_name}, fais le premier pas pour FAIRE LA PAIX.

Actions :
• Dis pardon si nécessaire
• Propose de parler
• Propose de jouer ensemble
• Fais un câlin', 'family', '{"Sibling conflicts","Pride"}', '{"Conflict resolution","Humility","Family bonds"}', 30, 'Faire le premier pas pour faire la paix montre de la FORCE, pas de la faiblesse. Les frères et sœurs c''est pour toujours, les disputes sont temporaires !', 'Si tu fais la paix rapidement, tu auras moins de conflits et un amour fraternel plus fort. Paix = force !', '{"Moins de conflits fraternels","Lien fraternel plus fort","Plus de paix à la maison","Meilleure famille"}', '{"{sibling_name}"}', 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('FAM-07-FR', 'REMERCIE TES PARENTS', 'Aujourd''hui, remercie tes parents pour quelque chose de spécifique qu''ils font pour toi.

Exemples :
• "Merci d''avoir cuisiné"
• "Merci de m''avoir emmené à..."
• "Merci de m''avoir aidé avec..."', 'family', '{"Taking for granted","Lack of gratitude"}', '{"Gratitude","Appreciation","Family bonds"}', 30, 'Les parents font TELLEMENT sans demander de remerciements. Quand tu les remercies, ils se sentent VALORISÉS. Gratitude = amour !', 'Si tu remercies tes parents chaque jour pendant 1 semaine, ils seront tellement heureux et votre lien plus fort. Gratitude = bonheur !', '{"Les parents seront plus heureux","Liens familiaux plus forts","Plus d''amour à la maison","Tu apprécieras plus"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('FAM-08-FR', 'OBÉIS DU PREMIER COUP', 'Aujourd''hui, quand un parent te demande de faire quelque chose, fais-le DU PREMIER COUP. Pas de disputes, pas de "plus tard" !', 'family', '{"Defiance","Arguing"}', '{"Respect","Obedience","Maturity"}', 30, 'Obéir du premier coup montre du RESPECT et de la maturité. Ça rend la vie plus facile pour tout le monde. Respect = amour !', 'Si tu obéis du premier coup pendant 1 semaine, il y aura beaucoup moins de conflits à la maison. Coopération = paix !', '{"Moins de conflits à la maison","Plus de confiance des parents","Plus de liberté plus tard","Meilleure atmosphère familiale"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('FAM-09-FR', 'SOIRÉE JEUX EN FAMILLE', 'Aujourd''hui, suggère et organise une SOIRÉE JEUX EN FAMILLE (jeu de société, cartes, charades...).

Ton rôle :
• Suggère l''idée
• Choisis le jeu
• Rassemble tout le monde
• Dirige le jeu', 'family', '{"Family disconnect","Lack of initiative"}', '{"Family bonds","Leadership","Fun"}', 30, 'Les soirées jeux en famille créent LES MEILLEURS souvenirs. Quand tu organises, tu rassembles tout le monde. Initiative = leadership !', 'Si tu organises des activités familiales régulièrement, votre famille sera super proche. Initiative = liens !', '{"Souvenirs de famille incroyables","Famille beaucoup plus proche","Plus de fun à la maison","Liens plus forts"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('FAM-10-FR', 'MONTRE TON TRAVAIL', 'Aujourd''hui, montre à tes parents quelque chose que tu as créé ou appris (devoirs, dessin, projet, nouvelle compétence...).', 'family', '{"Isolation","Lack of sharing"}', '{"Pride","Sharing","Family bonds"}', 30, 'Partager ton travail avec la famille les rend FIERS et impliqués dans ta vie. Ils veulent voir ! Partage = connexion !', 'Si tu partages ton travail régulièrement, les parents seront plus impliqués et fiers. Partage = liens !', '{"Parents plus impliqués","Ils seront fiers","Connexion plus forte","Plus de soutien"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('FAM-11-FR', 'PAS DE DISPUTES AUJOURD''HUI', 'Aujourd''hui, si tu n''es pas d''accord avec un parent, EXPLIQUE calmement au lieu de te disputer.

Technique :
• "Je comprends mais..."
• "Je peux expliquer mon point de vue ?"
• Reste calme
• Pas de cris', 'family', '{"Arguing","Anger management"}', '{"Communication","Self-control","Maturity"}', 30, 'Expliquer calmement est 100X plus efficace que se disputer. Les parents écoutent les enfants calmes. Maturité = influence !', 'Si tu communiques calmement pendant 1 semaine, tu obtiendras ce que tu veux PLUS souvent. Calme = pouvoir !', '{"Les parents écouteront plus","Tu auras plus de liberté","Moins de conflits","Meilleure communication"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('FAM-12-FR', 'APPELLE TES GRANDS-PARENTS', 'Aujourd''hui, appelle (ou vidéo-appelle) tes grands-parents. Demande-leur des choses sur leur vie !

Questions :
• "Comment allez-vous ?"
• "Vous faisiez quoi quand vous étiez jeunes ?"
• "Racontez-moi une histoire"', 'family', '{"Family disconnect"}', '{"Family bonds","Respect for elders","Connection"}', 30, 'Les grands-parents ADORENT avoir de tes nouvelles. Leurs histoires sont des trésors. Chaque appel les rend incroyablement heureux !', 'Si tu appelles tes grands-parents chaque semaine, tu auras des histoires incroyables et des liens super forts. Connexion = trésor !', '{"Histoires incroyables","Liens super forts","Les grands-parents seront tellement heureux","Souvenirs précieux"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('FAM-13-FR', 'SURPRENDS TA FAMILLE', 'Aujourd''hui, fais quelque chose de GENTIL pour surprendre ta famille (dessine une carte, nettoie sans qu''on te le demande, prépare le petit déjeuner...).

Idées :
• Dessine une carte
• Prépare le petit déjeuner
• Nettoie sans qu''on te le demande
• Prépare une surprise', 'family', '{"Lack of initiative","Taking for granted"}', '{"Generosity","Creativity","Love expression"}', 30, 'Les surprises montrent que tu PENSES à la famille. Les petits gestes créent de grands sentiments. Générosité = amour !', 'Si tu surprends la famille régulièrement, ta maison sera remplie d''amour. Surprises = bonheur !', '{"La famille sera touchée","Plus d''amour à la maison","Liens plus forts","Famille plus heureuse"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('FAM-14-FR', 'PARTAGE TES SENTIMENTS', 'Aujourd''hui, partage avec un parent ce que tu RESSENS à propos de quelque chose (heureux, triste, inquiet, excité...).

Exemples :
• "Je me sens triste parce que..."
• "Je suis inquiet à propos de..."
• "Je suis excité car..."', 'family', '{"Emotional repression","Isolation"}', '{"Emotional expression","Vulnerability","Family bonds"}', 30, 'Partager tes sentiments crée de la PROXIMITÉ. Les parents veulent savoir comment tu te sens. Vulnérabilité = connexion !', 'Si tu partages tes sentiments régulièrement, ta famille te comprendra mieux et te soutiendra plus. Expression = amour !', '{"Ta famille te comprendra mieux","Plus de soutien","Connexion plus profonde","Tu te sentiras mieux"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('FAM-15-FR', 'ÉCRIS UNE LETTRE À TA FAMILLE', 'Aujourd''hui, écris une petite LETTRE (ou note) à un membre de ta famille pour lui dire pourquoi tu l''aimes.', 'family', '{"Lack of expression"}', '{"Love expression","Creativity","Family bonds"}', 30, 'Les lettres écrites sont des TRÉSORS pour toujours. Quand tu écris pourquoi tu aimes quelqu''un, ils le gardent toujours. Mots écrits = amour éternel !', 'Si tu écris des lettres d''amour à ta famille, ils les garderont pour toujours et vous serez incroyablement proches. Écrire = immortaliser !', '{"Ils garderont la lettre pour toujours","Liens incroyablement forts","Amour exprimé","Souvenirs éternels"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('ORG-01-FR', 'PLANIFIE TA JOURNÉE', 'Aujourd''hui, écris sur papier (ou tablette) 3 CHOSES que tu veux faire aujourd''hui. Par ordre de priorité.

Exemple :
1. Finir les devoirs
2. Jouer à {favorite_game}
3. Appeler {best_friend}', 'organization', '{"Procrastination","Disorganization"}', '{"Organization","Planning","Time management"}', 30, 'Planifier ta journée c''est ce que font les gens QUI RÉUSSISSENT. Quand tu écris ce que tu veux faire, tu fais 3X plus de choses. Planification = pouvoir !', 'Si tu planifies ta journée pendant 1 semaine, tu accompliras beaucoup plus et tu seras plus fier. Organisation = efficacité !', '{"Tu accompliras beaucoup plus","Tu seras plus fier","Tu perdras moins de temps","Tu seras plus efficace"}', '{"{favorite_game}","{best_friend}"}', 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('ORG-02-FR', 'RANGE PENDANT 10 MINUTES', 'Aujourd''hui, range ta chambre (ou ton espace) pendant EXACTEMENT 10 minutes. Mets un minuteur et VAS-Y !

Quoi ranger :
• Jouets/jeux
• Vêtements
• Affaires d''école
• Bureau', 'organization', '{"Disorganization","Procrastination"}', '{"Organization","Discipline","Environment"}', 30, 'Un espace rangé = un esprit rangé. Quand tu ranges, tu te sens mieux et tu travailles mieux. 10 minutes par jour = une chambre propre tout le temps !', 'Si tu ranges 10 minutes par jour pendant 1 semaine, ta chambre sera toujours propre et tu te sentiras beaucoup mieux. Ordre = calme !', '{"Tu auras une chambre plus propre","Tu te sentiras plus calme","Tu trouveras les choses plus facilement","Tu travailleras mieux"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('ORG-03-FR', 'PRÉPARE TON SAC', 'Aujourd''hui, prépare ton sac d''école (ou d''activité) LA VEILLE AU SOIR. Vérifie que tu as tout.

Checklist :
• Devoirs
• Livres
• Trousse
• Collation', 'organization', '{"Disorganization","Stress"}', '{"Organization","Anticipation","Preparation"}', 30, 'Préparer la veille = un matin sans stress. Tu n''oublies rien et tu commences la journée FORT. C''est une habitude de champion !', 'Si tu prépares ton sac la veille au soir pendant 1 semaine, tes matins seront beaucoup plus calmes et tu n''oublieras rien. Préparation = paix !', '{"Tu auras des matins plus calmes","Tu n''oublieras rien","Tu seras moins stressé","Tu commenceras la journée mieux"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('ORG-04-FR', 'FAIS TON LIT', 'Aujourd''hui, fais ton lit DÈS que tu te lèves. Avant de faire autre chose !', 'organization', '{"Disorganization","Lack of discipline"}', '{"Organization","Discipline","Start of day"}', 30, 'Faire ton lit est la PREMIÈRE victoire de la journée. Ça programme ton cerveau pour le succès. Les amiraux et athlètes font leur lit chaque jour !', 'Si tu fais ton lit chaque jour pendant 1 semaine, tu commenceras chaque journée avec une victoire. Première victoire = journée gagnante !', '{"Tu commenceras chaque jour avec une victoire","Tu seras plus discipliné","Ta chambre sera plus propre","Tu te sentiras accompli"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('ORG-05-FR', 'TERMINE UNE CHOSE À LA FOIS', 'Aujourd''hui, quand tu commences une tâche, TERMINE-la avant de commencer autre chose.

Règle :
• Choisis 1 chose
• Fais-la jusqu''au bout
• PUIS passe à la suivante', 'organization', '{"Procrastination","Distraction"}', '{"Focus","Completion","Efficiency"}', 30, 'Finir ce que tu commences = fierté ET efficacité. Les gens qui finissent tout sont rares et admirés. Complétion = succès !', 'Si tu finis tout ce que tu commences pendant 1 semaine, tu accompliras tellement plus et tu seras si fier. Finir = gagner !', '{"Tu accompliras beaucoup plus","Tu seras fier de toi","Tu seras plus efficace","Tu développeras la persévérance"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('ORG-06-FR', 'REMETS LES CHOSES À LEUR PLACE', 'Aujourd''hui, CHAQUE FOIS que tu utilises quelque chose, remets-le à sa place immédiatement après l''avoir utilisé.

Exemples :
• Jouets → dans la boîte à jouets
• Vêtements → dans le placard
• Jeu → sur l''étagère', 'organization', '{"Disorganization"}', '{"Organization","Discipline","Habits"}', 30, 'Remettre les choses immédiatement = ne jamais ranger pendant des heures ! C''est la règle des 2 secondes. Fais-le MAINTENANT et c''est fait. Simplicité = génie !', 'Si tu remets les choses immédiatement pendant 1 semaine, ça deviendra automatique et ton espace sera toujours rangé. Bonnes habitudes = vie facile !', '{"Ton espace sera toujours rangé","Tu perdras moins de temps à ranger","Tu trouveras les choses plus facilement","Tu te sentiras plus calme"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('ORG-07-FR', 'FAIS UNE LISTE DE TÂCHES', 'Aujourd''hui, écris une liste de 3-5 choses que tu DOIS faire. Coche-les quand c''est fait.

Format :
□ Chose 1
□ Chose 2
□ Chose 3
✅ Quand c''est fait !', 'organization', '{"Procrastination","Disorganization"}', '{"Organization","Planning","Satisfaction"}', 30, 'Les listes de tâches sont PUISSANTES. Quand tu coches des choses, ton cerveau libère de la dopamine (hormone du bonheur). Organisation = plaisir !', 'Si tu fais des listes de tâches pendant 1 semaine, tu accompliras beaucoup plus et tu te sentiras satisfait. Cocher = gagner !', '{"Tu accompliras beaucoup plus","Tu te sentiras satisfait","Tu n''oublieras rien","Tu seras plus organisé"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('ORG-08-FR', 'GARDE TON BUREAU PROPRE', 'Aujourd''hui, garde ton bureau (ou espace de travail) propre PENDANT que tu travailles.

Règle :
• Finis une activité → Range
• Besoin de quelque chose → Remets après
• Fin de la journée → Tout propre', 'organization', '{"Disorganization"}', '{"Organization","Discipline","Work environment"}', 30, 'Un bureau propre = un cerveau efficace. Tu travailles mieux et tu te sens mieux dans un espace organisé. Professionnels gardent leur bureau propre !', 'Si tu gardes ton bureau propre pendant 1 semaine, tu travailleras beaucoup mieux et tu te sentiras plus calme. Espace propre = esprit clair !', '{"Tu travailleras beaucoup mieux","Tu te sentiras plus calme","Tu seras plus efficace","Tu trouveras tout facilement"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('EMO-01-FR', 'NOMME TON ÉMOTION', 'Aujourd''hui, quand tu ressens une émotion forte (colère, tristesse, joie...), dis À HAUTE VOIX : "Je ressens [émotion] parce que..."

Exemples :
• "Je ressens de la colère parce que..."
• "Je ressens de la joie parce que..."
• "Je ressens de la tristesse parce que..."', 'emotions', '{"Anger management","Anxiety","Impulsivity"}', '{"Emotion management","Self-awareness","Communication"}', 30, 'Nommer tes émotions est la PREMIÈRE ÉTAPE pour les contrôler. Quand tu dis "Je suis en colère", ta colère devient plus petite. C''est une technique de champion !', 'Si tu nommes tes émotions chaque jour pendant 1 semaine, tu les contrôleras beaucoup mieux et tu te sentiras plus calme. Comprendre = contrôler !', '{"Tu contrôleras mieux tes émotions","Tu te sentiras plus calme","Les gens te comprendront mieux","Tu seras moins submergé par les émotions"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('EMO-02-FR', 'RESPIRE 5 FOIS', 'Aujourd''hui, quand tu sens la colère ou le stress monter, ARRÊTE-toi et respire PROFONDÉMENT 5 fois. Compte dans ta tête.

Technique :
• Inspire par le nez (5 secondes)
• Retiens (2 secondes)
• Expire par la bouche (5 secondes)
• Répète 5 fois', 'emotions', '{"Anger management","Anxiety","Stress"}', '{"Emotion management","Self-control","Calm"}', 30, 'La respiration profonde est un SUPER-POUVOIR. Elle dit à ton cerveau "C''est bon, calme-toi". Les athlètes de haut niveau l''utilisent avant de compétitionner. Tu viens d''apprendre une technique de pro !', 'Si tu respires profondément quand tu es stressé pendant 1 semaine, ça deviendra un réflexe et tu seras beaucoup plus calme. Respirer = contrôler !', '{"Tu seras beaucoup plus calme","Tu contrôleras mieux ta colère","Tu prendras de meilleures décisions","Tu te sentiras plus paisible"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('EMO-03-FR', 'ATTENDS 10 SECONDES', 'Aujourd''hui, quand tu as envie de crier ou de frapper, ATTENDS 10 secondes avant de réagir. Compte lentement jusqu''à 10.

Technique :
• Ressens la colère
• Compte jusqu''à 10 lentement
• PUIS décide quoi faire', 'emotions', '{"Anger management","Impulsivity"}', '{"Self-control","Emotion management","Reflection"}', 30, 'Les 10 secondes sont MAGIQUES. Elles laissent ton cerveau penser au lieu de juste réagir. Les gens qui attendent avant de réagir sont FORTS, pas faibles.', 'Si tu attends 10 secondes avant de réagir pendant 1 semaine, tu prendras de bien meilleures décisions et tu auras moins de regrets. Patience = pouvoir !', '{"Tu prendras de meilleures décisions","Tu auras moins de regrets","Les gens respecteront ton self-control","Tu auras moins de conflits"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('EMO-04-FR', 'ÉCRIS TES ÉMOTIONS', 'Aujourd''hui, écris sur papier (ou tablette) ce que tu ressens quand tu as une émotion forte. Écris TOUT ce qui te vient à l''esprit.

Exemple :
• "Je suis en colère parce que Lucas a pris mon..."
• "Je suis triste parce que..."', 'emotions', '{"Anger management","Anxiety","Sadness"}', '{"Emotion management","Self-expression","Writing"}', 30, 'Écrire tes émotions est PUISSANT. Ça les sort de ta tête et elles font moins mal. C''est une technique que les thérapeutes utilisent. Tu deviens un expert !', 'Si tu écris tes émotions pendant 1 semaine, tu te sentiras beaucoup plus léger et tu te comprendras mieux. Écrire = libérer !', '{"Tu te sentiras plus léger","Tu te comprendras mieux","Tes émotions feront moins mal","Tu auras moins d''explosions émotionnelles"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('EMO-05-FR', 'TROUVE LE DÉCLENCHEUR', 'Aujourd''hui, quand tu ressens une émotion forte, demande-toi : "Qu''est-ce qui exactement m''a fait ressentir ça ?"

Exemples :
• "Je suis en colère parce qu''il a dit..."
• "Je suis stressé parce que je dois..."', 'emotions', '{"Anger management","Anxiety"}', '{"Self-awareness","Emotion management","Analysis"}', 30, 'Comprendre CE QUI déclenche tes émotions est CLÉ. Quand tu sais, tu peux te préparer ou l''éviter. C''est devenir un expert de toi-même !', 'Si tu identifies tes déclencheurs pendant 1 semaine, tu anticiperas tes émotions et tu les contrôleras avant qu''elles n''explosent. Connaissance = pouvoir !', '{"Tu anticiperas tes émotions","Tu les contrôleras mieux","Tu te connaîtras mieux","Tu auras moins de surprises émotionnelles"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('EMO-06-FR', 'PARLE DE TES ÉMOTIONS', 'Aujourd''hui, parle à quelqu''un en qui tu as confiance (parent, ami) de ce que tu ressens. Sans avoir honte.

Exemple :
• "Je me sens triste parce que..."
• "Je suis stressé à propos de..."', 'emotions', '{"Anxiety","Sadness","Isolation"}', '{"Communication","Emotion management","Trust"}', 30, 'Parler de tes émotions est COURAGEUX. Quand tu partages, tu te sens plus léger et les gens peuvent t''aider. Les gens forts parlent de ce qu''ils ressentent !', 'Si tu parles de tes émotions pendant 1 semaine, tu te sentiras beaucoup moins seul et les gens te comprendront mieux. Partager = alléger !', '{"Tu te sentiras moins seul","Les gens te comprendront mieux","Tu recevras de l''aide et du soutien","Tu te sentiras plus léger"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('EMO-07-FR', 'FAIS QUELQUE CHOSE QUI TE CALME', 'Aujourd''hui, quand tu te sens stressé ou triste, fais une activité qui te CALME (dessine, écoute de la musique, joue, sors dehors...).

Exemples :
• Dessine
• Écoute ta musique préférée
• Joue à {favorite_game}
• Sors dehors', 'emotions', '{"Anxiety","Stress","Sadness"}', '{"Emotion management","Self-care","Coping strategies"}', 30, 'Avoir des activités qui te calment est ESSENTIEL. C''est ta trousse de premiers soins émotionnelle. Tu viens de découvrir ton outil personnel pour te sentir mieux !', 'Si tu utilises tes activités calmantes pendant 1 semaine, tu auras des outils puissants pour te sentir mieux à tout moment. Auto-soin = force !', '{"Tu auras des outils pour te sentir mieux","Tu seras moins submergé par les émotions","Tu te sentiras plus calme plus souvent","Tu sauras prendre soin de toi"}', '{"{favorite_game}"}', 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('EMO-08-FR', 'DIS QUELQUE CHOSE DE POSITIF', 'Aujourd''hui, quand tu ressens des émotions négatives, dis À HAUTE VOIX 3 choses POSITIVES sur toi ou ta journée.

Exemples :
• "Je suis bon en..."
• "Aujourd''hui j''ai réussi à..."
• "J''aime mon..."', 'emotions', '{"Sadness","Anxiety","Low self-esteem"}', '{"Positive mindset","Self-esteem","Resilience"}', 30, 'Les mots positifs changent ton HUMEUR. Quand tu dis des choses positives, ton cerveau les croit et tu te sens mieux. C''est une technique scientifiquement prouvée !', 'Si tu dis des choses positives chaque jour pendant 1 semaine, tu deviendras beaucoup plus optimiste et heureux. Positivité = magnétique !', '{"Tu seras plus optimiste","Tu te sentiras plus heureux","Tu attireras plus de positivité","Tu rebondiras plus vite"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('EMO-09-FR', 'ACCEPTE TON ÉMOTION', 'Aujourd''hui, quand tu ressens une émotion (même négative), dis-toi : "C''est bon de ressentir ça. C''est normal."

Exemples :
• "C''est bon d''être triste"
• "C''est normal d''être en colère"
• "J''ai le droit de ressentir ça"', 'emotions', '{"Anxiety","Guilt","Self-judgment"}', '{"Self-acceptance","Emotion management","Compassion"}', 30, 'TOUTES les émotions sont VALIDES. Tu as le droit de ressentir ce que tu ressens. Quand tu acceptes tes émotions, elles font moins mal. L''auto-acceptation est un super-pouvoir !', 'Si tu acceptes tes émotions pendant 1 semaine, tu te sentiras beaucoup plus libre et moins coupable. Acceptation = paix !', '{"Tu te sentiras moins coupable","Tes émotions feront moins mal","Tu seras plus gentil avec toi-même","Tu te sentiras plus libre"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('EMO-10-FR', 'SOURIS-TOI', 'Aujourd''hui, quand tu te sens triste ou stressé, regarde-toi dans le miroir et SOURIS pendant 30 secondes. Même si c''est forcé !', 'emotions', '{"Sadness","Stress","Low mood"}', '{"Positive mindset","Self-care","Mood regulation"}', 30, 'Sourire (même forcé) dit à ton cerveau "Je suis heureux !" et ton cerveau le CROIT. Ça s''appelle le feedback facial. Les champions l''utilisent !', 'Si tu te souris pendant 1 semaine, tu te sentiras plus heureux et plus positif. Ton sourire est un outil puissant !', '{"Tu te sentiras plus heureux","Tu seras plus positif","Tu auras de meilleures journées","Tu seras moins affecté par le stress"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('DIV-06-FR', 'RÉVEILLE-TOI SANS SNOOZE', 'Aujourd''hui, réveille-toi à la PREMIÈRE alarme. Pas de bouton snooze !

Technique :
• Mets l''alarme
• Mets le téléphone loin du lit
• Lève-toi immédiatement
• Commence la journée !', 'personal_growth', '{"Lack of discipline","Fatigue"}', '{"Discipline","Energy","Morning routine"}', 30, 'Le snooze DÉTRUIT ton matin. Se lever du premier coup = commencer fort. Élan matinal = journée réussie !', 'Si tu te réveilles à la première alarme pendant 1 semaine, tu auras beaucoup plus d''énergie et des journées productives. Discipline = succès !', '{"Plus d''énergie","Meilleurs matins","Journées plus productives","Discipline plus forte"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('DIV-07-FR', 'ÉTIRE-TOI 5 MINUTES', 'Aujourd''hui, étire ton corps pendant 5 minutes (matin ou soir).

Étirements de base :
• Bras
• Jambes
• Dos
• Cou', 'health', '{"Sedentary lifestyle","Stiffness"}', '{"Flexibility","Health","Self-care"}', 30, 'Les étirements gardent ton corps FLEXIBLE et en santé. 5 minutes = moins de douleurs, meilleure humeur. Les athlètes s''étirent !', 'Si tu t''étires chaque jour pendant 1 semaine, tu te sentiras beaucoup mieux dans ton corps. Flexibilité = santé !', '{"Moins de douleurs","Meilleure flexibilité","Te sentir mieux","Plus d''énergie"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('DIV-08-FR', 'PAS DE SUCRERIES AUJOURD''HUI', 'Aujourd''hui, ne mange AUCUNE sucrerie/bonbon (chocolat, bonbons, biscuits, soda...).

Alternatives :
• Fruits
• Noix
• Eau
• Collations saines', 'health', '{"Sugar addiction","Poor nutrition"}', '{"Self-control","Health","Nutrition"}', 30, 'Le sucre est ADDICTIF. Passer une journée sans montre que tu es plus fort que la tentation. Contrôle = pouvoir !', 'Si tu limites le sucre pendant 1 semaine, tu auras plus d''énergie et une meilleure santé. Santé = richesse !', '{"Plus d''énergie","Meilleure santé","Moins d''addiction","Self-control plus fort"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('DIV-09-FR', 'ENSEIGNE QUELQUE CHOSE À QUELQU''UN', 'Aujourd''hui, enseigne à quelqu''un (parent, frère/sœur, ami) quelque chose que TU sais faire.

Exemples :
• Une astuce de jeu
• Comment faire quelque chose
• Une compétence
• Une information', 'personal_growth', '{"Lack of contribution"}', '{"Teaching","Confidence","Value"}', 30, 'Enseigner montre ta VALEUR et aide les autres. Quand tu enseignes, tu apprends MIEUX. Enseigner = maîtriser !', 'Si tu enseignes régulièrement, tu deviendras un expert et tu gagneras en confiance. Enseigner = influence !', '{"Tu deviendras un expert","Plus de confiance","Tu aideras les autres","Tu seras valorisé"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('DIV-10-FR', 'FAIS-TOI UN COMPLIMENT', 'Aujourd''hui, regarde-toi dans le miroir et fais-toi 3 compliments SINCÈRES.

Exemples :
• "Je suis bon en..."
• "J''aime mon..."
• "Je suis fier de..."', 'personal_growth', '{"Low self-esteem","Self-criticism"}', '{"Self-esteem","Self-love","Confidence"}', 30, 'Se faire des compliments n''est PAS arrogant, c''est SAIN. Tu dois t''aimer en premier. Amour de soi = force !', 'Si tu te fais des compliments chaque jour pendant 1 semaine, ton estime de toi montera en flèche. Amour de soi = fondation !', '{"Bien meilleure estime de soi","Plus de confiance","Amour de soi","Plus heureux"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('DIV-11-FR', 'ÉCOUTE DE LA MUSIQUE EN PLEINE CONSCIENCE', 'Aujourd''hui, écoute UNE CHANSON avec TOUTE ton attention. Pas de multitâche. Juste écouter.

Processus :
• Choisis une chanson
• Ferme les yeux
• Concentre-toi sur la musique
• Remarque tout', 'personal_growth', '{"Constant distraction"}', '{"Mindfulness","Presence","Appreciation"}', 30, 'Écouter en pleine conscience c''est de la MÉDITATION. Tu apprécies la musique plus et tu entraînes ta concentration. Présence = richesse !', 'Si tu pratiques la pleine conscience chaque jour, tu profiteras beaucoup plus de la vie. Présence = bonheur !', '{"Tu profiteras plus des choses","Meilleure concentration","Plus de présence","Expériences plus riches"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('DIV-12-FR', 'ÉCRIS 3 OBJECTIFS', 'Aujourd''hui, écris 3 OBJECTIFS que tu veux atteindre (cette semaine, ce mois, cette année).

Format :
1. Objectif court terme (cette semaine)
2. Objectif moyen terme (ce mois)
3. Objectif long terme (cette année)', 'personal_growth', '{"Lack of direction"}', '{"Goal-setting","Planning","Ambition"}', 30, 'Les objectifs te donnent une DIRECTION. Quand tu les écris, tu as 10X plus de chances de les atteindre. Objectifs = succès !', 'Si tu fixes des objectifs régulièrement, tu accompliras TELLEMENT plus. Objectifs = accomplissement !', '{"Tu accompliras beaucoup plus","Direction claire","Plus de motivation","Vie réussie"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('DIV-13-FR', 'DOUCHE FROIDE', 'Aujourd''hui, prends une douche froide pendant AU MOINS 30 secondes (ou termine ta douche avec 30 secondes froid).', 'personal_growth', '{"Lack of discipline","Comfort zone"}', '{"Discipline","Courage","Resilience"}', 30, 'Les douches froides construisent la FORCE MENTALE. Si tu peux faire ça, tu peux tout faire. Inconfort = croissance !', 'Si tu prends des douches froides pendant 1 semaine, tu deviendras mentalement FORT. Discipline = invincibilité !', '{"Force mentale","Plus de discipline","Bienfaits pour la santé","Courage"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('DIV-14-FR', 'LISTE DE GRATITUDE', 'Aujourd''hui, écris une liste de 10 CHOSES pour lesquelles tu es reconnaissant.

Exemples :
• Famille
• Santé
• Maison
• Amis
• Nourriture
• Opportunités
• ...', 'personal_growth', '{"Negativity","Taking for granted"}', '{"Gratitude","Perspective","Happiness"}', 30, 'La gratitude est LA CLÉ du bonheur. Quand tu te concentres sur ce que tu as, tu te sens RICHE. Gratitude = abondance !', 'Si tu pratiques la gratitude chaque jour pendant 1 semaine, tu deviendras beaucoup plus heureux. Gratitude = bonheur !', '{"Beaucoup plus heureux","Plus positif","Tu apprécies plus","Tu te sens plus riche"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('DIV-15-FR', 'ACTE DE GENTILLESSE ALÉATOIRE', 'Aujourd''hui, fais UN acte de gentillesse aléatoire pour un inconnu ou une connaissance.

Exemples :
• Tiens la porte
• Aide à porter quelque chose
• Fais un compliment
• Ramasse quelque chose tombé', 'personal_growth', '{"Egocentrism"}', '{"Kindness","Generosity","Impact"}', 30, 'La gentillesse aléatoire crée des VAGUES. Tu ne sais jamais à quel point tu impactes la journée de quelqu''un. Gentillesse = pouvoir !', 'Si tu fais de la gentillesse aléatoire chaque jour, tu rendras le monde meilleur et tu te sentiras incroyable. Gentillesse = sens !', '{"Tu rendras le monde meilleur","Tu te sentiras incroyable","Tu inspireras les autres","Tu créeras des vagues"}', NULL, 'fr');

INSERT INTO daily_challenge_templates ON CONFLICT (id) DO UPDATE SET titre = EXCLUDED.titre, instruction = EXCLUDED.instruction, theme = EXCLUDED.theme, target_challenges = EXCLUDED.target_challenges, target_goals = EXCLUDED.target_goals, xp = EXCLUDED.xp, lecon_strategique = EXCLUDED.lecon_strategique, conseil_continuite = EXCLUDED.conseil_continuite, impact_long_terme = EXCLUDED.impact_long_terme, variables = EXCLUDED.variables, language = EXCLUDED.language; INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('DIV-17-FR', 'RÉFLEXION DU SOIR', 'Aujourd''hui, avant de te coucher, écris ou pense : Qu''est-ce qui s''est bien passé aujourd''hui ? Qu''ai-je appris ? Que vais-je améliorer demain ?

Réflexion :
• Ce qui s''est bien passé
• Ce que j''ai appris
• Ce que je vais améliorer', 'personal_growth', '{"Lack of self-awareness"}', '{"Reflection","Self-awareness","Growth"}', 30, 'La réflexion quotidienne est ce que font les gens qui GRANDISSENT. Quand tu réfléchis, tu apprends de chaque jour. Réflexion = sagesse !', 'Si tu réfléchis chaque soir pendant 1 semaine, tu progresseras incroyablement vite. Réflexion = accélération !', '{"Tu progresseras très vite","Tu apprendras de tout","Tu te connaîtras mieux","Tu deviendras sage"}', NULL, 'fr');

