-- INSERT 140 DAILY CHALLENGE TEMPLATES

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('COMM-01', 'ÉCOUTE AVEC ATTENTION', 'Aujourd''hui, TOUTE LA JOURNÉE, quand quelqu''un te parle (parent, prof, copain), 
écoute-le avec ATTENTION. Montre ton intérêt en le regardant dans les yeux, 
en hochant la tête, et en le laissant finir AVANT de répondre. Compte jusqu''à 3 
dans ta tête avant de parler.', 'communication', '{"Timidité","Difficulté sociale","Gère mal la colère"}'::TEXT[], '{"Relations sociales","Communication","Gestion des émotions"}'::TEXT[], 30, 'Écouter vraiment les autres, c''est un SUPERPOUVOIR. Quand tu écoutes avec attention, 
les gens se sentent importants et respectés. Tu as vu aujourd''hui comment ils ont 
réagi différemment ! Ceux qui écoutent bien sont aimés et respectés par tout le monde.', 'Si tu continues à écouter avec attention TOUS LES JOURS pendant 1 semaine, tu vas 
voir des changements incroyables dans tes relations. Les gens vont t''écouter plus aussi !', '{"Les gens vont t''écouter PLUS quand tu parles","Tes amis vont te faire plus confiance","Tu vas devenir quelqu''un qu''on écoute et qu''on respecte","Tu vas te faire des amis plus facilement"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('COMM-02', 'POSE 3 QUESTIONS', 'Aujourd''hui, quand tu parles avec {best_friend}, pose-lui 3 VRAIES questions sur 
ce qu''il raconte. Des questions qui montrent que tu es intéressé.

Exemples de vraies questions :
• "Pourquoi tu aimes ça ?"
• "Comment tu t''es senti ?"
• "C''était quoi le meilleur moment ?"', 'communication', '{"Timidité","Difficulté sociale"}'::TEXT[], '{"Relations sociales","Communication","Confiance en soi"}'::TEXT[], 30, 'Poser de vraies questions, c''est montrer aux autres qu''ils sont IMPORTANTS pour toi. 
Tu as découvert des choses sur ton ami que tu ne savais pas ! Les gens adorent qu''on 
s''intéresse vraiment à eux. C''est ça, créer une VRAIE connexion.', 'Si tu poses des vraies questions à tes amis tous les jours pendant 1 semaine, tu vas 
découvrir plein de choses sur eux et devenir un meilleur ami. Essaie avec d''autres 
personnes aussi !', '{"Tes amis vont te faire beaucoup plus confiance","Les gens vont ADORER parler avec toi","Tu vas découvrir des choses fascinantes sur les autres","Tu vas devenir quelqu''un avec qui on aime passer du temps"}'::TEXT[], ARRAY['{best_friend}']::TEXT[])
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('COMM-03', 'DIS MERCI 5 FOIS', 'Aujourd''hui, dis ''Merci'' 5 fois à des personnes différentes. Un vrai merci, 
en les regardant dans les yeux.

Exemples :
• "Merci maman pour le dîner"
• "Merci monsieur pour le cours"
• "Merci Lucas de m''avoir aidé"', 'communication', '{"Timidité","Difficulté sociale","Manque de confiance en soi"}'::TEXT[], '{"Relations sociales","Gratitude","Confiance en soi"}'::TEXT[], 30, 'Dire merci rend les gens HEUREUX ! Quand tu remercies quelqu''un, tu lui montres 
qu''il est important et que tu apprécies ce qu''il fait pour toi. La gratitude crée 
des liens forts. Tu as vu comment les gens ont souri ?', 'Si tu remercies les gens tous les jours pendant 1 semaine, tu vas voir à quel point 
ils vont être gentils avec toi en retour. La gratitude attire la gentillesse !', '{"Les gens vont être encore plus gentils avec toi","Tu vas te sentir plus heureux toi aussi","On va te voir comme quelqu''un de poli et respectueux","Tu vas créer une ambiance positive autour de toi"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('COMM-04', 'DIS NON POLIMENT', 'Aujourd''hui, si quelqu''un te propose quelque chose que tu ne veux PAS faire, 
dis NON poliment.

Exemples de phrases :
• "Non merci, je préfère..."
• "Non, pas aujourd''hui"
• "Merci, mais je vais faire autre chose"', 'communication', '{"Timidité","Difficulté sociale","Manque de confiance en soi"}'::TEXT[], '{"Confiance en soi","Communication","Assertivité"}'::TEXT[], 30, 'Dire NON, c''est SE RESPECTER. Tu n''es pas obligé de tout accepter ! Quand tu dis 
non poliment, tu montres que tu as des limites et les gens te respectent PLUS, 
pas moins. C''est ça être fort.', 'Si tu t''entraînes à dire non poliment pendant 1 semaine, ça deviendra de plus en 
plus facile et naturel. Tu vas te sentir plus fort et plus libre de faire tes propres 
choix.', '{"Tu vas te sentir plus fort et respecté","Les gens vont respecter tes choix","Tu vas faire seulement ce que TU veux vraiment faire","Tu vas avoir plus de temps pour ce qui est important pour toi"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('COMM-05', 'DEMANDE DE L''AIDE', 'Aujourd''hui, demande de l''aide à quelqu''un (parent, prof, copain) pour quelque 
chose que tu ne comprends pas ou que tu n''arrives pas à faire.

Exemples :
• "Papa, tu peux m''expliquer ce problème de maths ?"
• "Madame, je ne comprends pas cette consigne"
• "Lucas, tu peux m''aider pour..."', 'communication', '{"Timidité","Manque de confiance en soi","Procrastination"}'::TEXT[], '{"Confiance en soi","Communication","Autonomie"}'::TEXT[], 30, 'Demander de l''aide, c''est INTELLIGENT, pas faible ! Les gens les plus brillants 
demandent de l''aide tout le temps. Personne ne peut tout savoir. Tu as résolu ton 
problème en osant demander ! C''est ça être malin.', 'Si tu demandes de l''aide dès que tu en as besoin pendant 1 semaine, tu vas progresser 
BEAUCOUP plus vite et te sentir moins stressé. Essaie !', '{"Tu vas progresser BEAUCOUP plus vite","Tu vas te sentir moins stressé et bloqué","Les gens vont t''aider avec plaisir","Tu vas devenir meilleur en résolution de problèmes"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('COMM-06', 'COMPLIMENTE QUELQU''UN', 'Aujourd''hui, fais un VRAI compliment à 3 personnes différentes. Pas juste "c''est 
cool", mais quelque chose de précis.

Exemples :
• "J''aime bien comment tu dessines"
• "Tu es vraiment bon à ce jeu"
• "Tu m''as vraiment aidé, merci"', 'communication', '{"Timidité","Difficulté sociale"}'::TEXT[], '{"Relations sociales","Communication","Positivité"}'::TEXT[], 30, 'Faire des compliments sincères rend les gens HEUREUX et te rend heureux aussi ! 
Quand tu dis du bien des autres, tu crées une énergie positive autour de toi. 
Les gens aiment être avec quelqu''un qui les valorise.', 'Si tu fais des vrais compliments tous les jours pendant 1 semaine, tu vas voir 
comment les gens vont être de plus en plus gentils avec toi. Essaie !', '{"Les gens vont adorer être avec toi","Tu vas créer une ambiance positive partout","On va te voir comme quelqu''un de gentil et positif","Tu vas te sentir plus heureux aussi"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('COMM-07', 'RACONTE TA JOURNÉE', 'Ce soir, raconte ta journée à un parent ou à quelqu''un de ta famille. Pas juste 
"ça va", mais 3 choses précises qui se sont passées.

Exemples :
• "Aujourd''hui en récré, on a..."
• "En maths, j''ai réussi à..."
• "À midi, il y a eu..."', 'communication', '{"Timidité","Difficulté sociale"}'::TEXT[], '{"Communication","Relations familiales","Expression"}'::TEXT[], 30, 'Savoir raconter sa journée, c''est important ! Ça t''aide à mieux te souvenir de ce 
qui se passe et ça crée des liens avec ta famille. Les gens aiment savoir ce que 
tu vis. C''est comme ça qu''on reste proche.', 'Si tu racontes ta journée tous les soirs pendant 1 semaine, tu vas voir que tes 
parents vont être plus intéressés et vont mieux te comprendre. Essaie !', '{"Ta famille va mieux te comprendre","Tu vas devenir meilleur pour t''exprimer","Tu vas mieux te souvenir de tes journées","Tu vas créer plus de moments de connexion"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('COMM-08', 'APPELLE UN AMI', 'Aujourd''hui, appelle {best_friend} (ou un autre copain/copine) juste pour discuter. 
Pas pour les devoirs, juste pour parler !

Sujets possibles :
• "Tu as fait quoi aujourd''hui ?"
• "Tu veux qu''on joue ensemble ce week-end ?"
• "Tu as vu le dernier épisode de... ?"', 'communication', '{"Timidité","Difficulté sociale"}'::TEXT[], '{"Relations sociales","Communication","Amitié"}'::TEXT[], 30, 'Appeler un ami pour discuter, c''est entretenir l''amitié ! Les vraies amitiés se 
construisent en dehors de l''école aussi. Prendre le temps d''appeler montre que tu 
tiens à cette personne.', 'Si tu appelles un ami différent chaque semaine pendant 1 mois, tu vas renforcer 
tous tes liens d''amitié. Les vraies amitiés se nourrissent !', '{"Tes amitiés vont devenir plus fortes","Tu vas être plus à l''aise au téléphone","Tes amis vont savoir qu''ils comptent pour toi","Tu vas garder le contact même quand tu ne les vois pas"}'::TEXT[], ARRAY['{best_friend}']::TEXT[])
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('COMM-09', 'PRÉSENTE-TOI À QUELQU''UN DE NOUVEAU', 'Aujourd''hui, présente-toi à quelqu''un que tu ne connais pas bien (nouveau dans la 
classe, voisin, enfant au parc...).

Phrases pour démarrer :
• "Salut, je m''appelle [ton prénom], et toi ?"
• "Tu es nouveau ici ?"
• "Tu veux jouer ?"', 'communication', '{"Timidité","Difficulté sociale","Manque de confiance en soi"}'::TEXT[], '{"Confiance en soi","Relations sociales","Courage"}'::TEXT[], 30, 'Oser aller vers les autres, c''est COURAGEUX ! La plupart des gens attendent que 
quelqu''un vienne vers eux. Toi, tu as osé faire le premier pas. C''est comme ça 
qu''on se fait des amis !', 'Si tu fais le premier pas vers une nouvelle personne chaque semaine pendant 1 mois, 
tu vas devenir super à l''aise pour rencontrer des gens. C''est une compétence pour 
toute la vie !', '{"Tu vas te faire des amis plus facilement","Tu vas être plus courageux dans toutes les situations","Tu ne vas plus avoir peur des nouvelles personnes","Tu vas devenir quelqu''un d''ouvert et sociable"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('COMM-10', 'EXPLIQUE QUELQUE CHOSE', 'Aujourd''hui, explique quelque chose que tu connais bien à quelqu''un (un jeu, 
une règle, comment faire quelque chose...).

Exemples :
• Explique les règles de {favorite_game} à quelqu''un
• Montre comment tu fais quelque chose que tu sais bien faire
• Apprends un truc à un plus petit', 'communication', '{"Timidité","Manque de confiance en soi"}'::TEXT[], '{"Communication","Confiance en soi","Pédagogie"}'::TEXT[], 30, 'Savoir expliquer quelque chose clairement, c''est une SUPER compétence ! Quand tu 
expliques, tu apprends encore mieux toi-même. Et tu aides les autres en même temps. 
C''est gagnant-gagnant !', 'Si tu expliques quelque chose à quelqu''un chaque semaine pendant 1 mois, tu vas 
devenir super clair dans tes explications. C''est utile toute la vie !', '{"Tu vas devenir meilleur pour expliquer","Tu vas mieux comprendre ce que tu sais","Les gens vont venir te demander de l''aide","Tu vas devenir quelqu''un qui aide les autres"}'::TEXT[], ARRAY['{favorite_game}']::TEXT[])
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('COMM-11', 'DÉFENDS QUELQU''UN', 'Si tu vois quelqu''un se faire embêter ou critiquer aujourd''hui, défends-le 
poliment.

Exemples de phrases :
• "Arrête, c''est pas gentil"
• "Ça suffit, laisse-le tranquille"
• "Ce n''est pas drôle pour lui"', 'communication', '{"Timidité","Manque de confiance en soi"}'::TEXT[], '{"Courage","Empathie","Justice","Confiance en soi"}'::TEXT[], 40, 'Défendre quelqu''un, c''est du COURAGE ! La plupart des gens regardent sans rien 
faire. Toi, tu as osé dire quelque chose. C''est ça, le vrai courage. Les gens 
se souviendront que tu les as défendus.', 'Si tu défends les autres quand c''est nécessaire pendant 1 semaine, tu vas voir que 
les autres vont te respecter beaucoup plus. Et toi aussi tu te sentiras plus fort !', '{"Tu vas devenir quelqu''un de courageux","Les gens vont te respecter et te faire confiance","Tu vas créer un environnement plus juste autour de toi","Tu vas te sentir fier de toi"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('COMM-12', 'EXPRIME UN DÉSACCORD POLIMENT', 'Si tu n''es pas d''accord avec quelqu''un aujourd''hui, dis-le POLIMENT.

Phrases pour exprimer un désaccord :
• "Je ne pense pas pareil, moi je crois que..."
• "Je comprends ton point de vue, mais..."
• "Je vois ça différemment..."', 'communication', '{"Timidité","Manque de confiance en soi"}'::TEXT[], '{"Assertivité","Confiance en soi","Esprit critique"}'::TEXT[], 30, 'Tu peux être en désaccord SANS être méchant ! Exprimer ton opinion différente, 
c''est respecter TOI-MÊME. Les gens intelligents écoutent les autres opinions. 
Tu as le droit de penser différemment !', 'Si tu t''entraînes à exprimer tes désaccords poliment pendant 1 semaine, tu vas 
voir que c''est possible d''avoir une opinion différente sans se disputer !', '{"Tu vas oser dire ce que tu penses vraiment","Les gens vont respecter ton opinion","Tu vas t''affirmer sans être agressif","Tu vas développer ton esprit critique"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('COMM-13', 'FAIS RIRE QUELQU''UN', 'Aujourd''hui, essaie de faire rire quelqu''un (blague, histoire drôle, imitation...).

Exemples :
• Raconte une blague que tu connais
• Fais une grimace drôle
• Imite quelque chose de marrant', 'communication', '{"Timidité","Difficulté sociale"}'::TEXT[], '{"Relations sociales","Humour","Confiance en soi"}'::TEXT[], 30, 'Faire rire les autres, c''est créer de la JOIE ! L''humour rapproche les gens. 
Même si ta blague n''a pas super marché, tu as essayé de rendre quelqu''un heureux. 
C''est ça qui compte !', 'Si tu essaies de faire rire les gens tous les jours pendant 1 semaine, tu vas 
voir que tu deviens de plus en plus drôle. L''humour, ça s''entraîne !', '{"Tu vas créer une ambiance positive autour de toi","Les gens vont aimer être avec toi","Tu vas développer ton sens de l''humour","Tu vas rendre les autres heureux"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('COMM-14', 'DEMANDE PARDON', 'Si tu as fait quelque chose de pas bien récemment, demande pardon à la personne.

Phrases pour s''excuser :
• "Je suis désolé pour..."
• "Excuse-moi, je n''aurais pas dû..."
• "Pardon, je vais faire mieux"', 'communication', '{"Gère mal la colère","Difficulté sociale"}'::TEXT[], '{"Responsabilité","Relations sociales","Maturité"}'::TEXT[], 40, 'Demander pardon, c''est du COURAGE ! Tout le monde fait des erreurs. Ce qui compte, 
c''est de les reconnaître. Les gens respectent ceux qui savent s''excuser. C''est ça, 
être mature.', 'Si tu t''excuses sincèrement quand tu as tort pendant 1 semaine, tu vas voir que 
les gens vont te pardonner plus facilement. Et toi aussi tu te sentiras mieux !', '{"Les gens vont te faire plus confiance","Tu vas réparer tes relations rapidement","Tu vas te sentir plus léger","Tu vas devenir quelqu''un de mature et responsable"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('COMM-15', 'PARTAGE UNE BONNE NOUVELLE', 'Aujourd''hui, partage une bonne nouvelle ou quelque chose de positif qui t''est 
arrivé avec au moins 2 personnes.

Exemples :
• "Devine quoi ! J''ai réussi..."
• "J''ai eu une super note en..."
• "Il m''est arrivé un truc cool..."', 'communication', '{"Timidité","Manque de confiance en soi"}'::TEXT[], '{"Positivité","Relations sociales","Confiance en soi"}'::TEXT[], 30, 'Partager tes bonnes nouvelles, c''est partager ta JOIE ! Quand tu partages du 
positif, tu rends les autres heureux aussi. Et ça rend ta réussite encore plus 
belle. La joie, ça se multiplie quand on la partage !', 'Si tu partages tes bonnes nouvelles tous les jours pendant 1 semaine, tu vas voir 
que les gens vont partager les leurs aussi. Vous allez créer une spirale positive !', '{"Tu vas créer plus de moments de joie","Les gens vont être heureux pour toi","Tu vas devenir quelqu''un de positif","Tu vas célébrer tes réussites au lieu de les cacher"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('CONF-01', 'LÈVE LA MAIN EN CLASSE', 'Aujourd''hui, lève la main au moins 2 fois en classe pour répondre à une question 
(même si tu n''es pas sûr à 100% de la réponse).', 'confiance_en_soi', '{"Timidité","Manque de confiance en soi"}'::TEXT[], '{"Confiance en soi","Courage","Participation"}'::TEXT[], 30, 'Lever la main, c''est du COURAGE ! Même si tu te trompes, c''est pas grave. Les gens 
qui réussissent osent participer. Tu as vu que le prof était content ? C''est ça, 
prendre sa place !', 'Si tu lèves la main tous les jours pendant 1 semaine, tu vas voir que ça devient 
de plus en plus facile. Et tu vas mieux apprendre aussi !', '{"Tu vas devenir plus courageux","Tu vas mieux apprendre (participer = comprendre)","Les profs vont te remarquer positivement","Tu vas avoir moins peur de te tromper"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('CONF-02', 'ESSAIE QUELQUE CHOSE DE NOUVEAU', 'Aujourd''hui, essaie quelque chose que tu n''as JAMAIS fait avant (un jeu, une 
activité, un sport, un plat...).

Exemples :
• Jouer à un nouveau jeu
• Goûter un aliment que tu ne connais pas
• Essayer une nouvelle activité en récré', 'confiance_en_soi', '{"Timidité","Manque de confiance en soi"}'::TEXT[], '{"Courage","Curiosité","Ouverture"}'::TEXT[], 30, 'Oser essayer du nouveau, c''est comme ça qu''on GRANDIT ! Même si tu n''as pas aimé, 
tu as découvert quelque chose. C''est ça, l''aventure. Les gens qui réussissent 
essaient plein de choses nouvelles !', 'Si tu essaies quelque chose de nouveau chaque semaine pendant 1 mois, tu vas 
découvrir plein de trucs passionnants. Et tu vas devenir super courageux !', '{"Tu vas découvrir de nouvelles passions","Tu vas avoir moins peur du nouveau","Tu vas devenir quelqu''un d''ouvert et curieux","Ta vie va être plus intéressante"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('CONF-03', 'FAIS QUELQUE CHOSE SEUL', 'Aujourd''hui, fais quelque chose tout seul que tu fais d''habitude avec de l''aide 
(préparer ton cartable, faire tes devoirs, te préparer le matin...).', 'confiance_en_soi', '{"Manque de confiance en soi","Procrastination"}'::TEXT[], '{"Autonomie","Confiance en soi","Responsabilité"}'::TEXT[], 30, 'Faire les choses seul, c''est devenir AUTONOME ! Tu as prouvé que tu PEUX le faire. 
Plus tu fais des choses seul, plus tu deviens fort et indépendant. C''est ça, grandir !', 'Si tu fais de plus en plus de choses seul pendant 1 semaine, tu vas voir que tu 
te sens plus fort et plus grand. Essaie !', '{"Tu vas devenir plus indépendant","Tes parents vont être fiers de toi","Tu vas te sentir capable de tout faire","Tu vas gagner en liberté"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('CONF-04', 'MONTRE QUELQUE CHOSE QUE TU SAIS BIEN FAIRE', 'Aujourd''hui, montre à quelqu''un quelque chose que tu sais BIEN faire (dessiner, 
jouer à un jeu, faire du sport, cuisiner...).', 'confiance_en_soi', '{"Timidité","Manque de confiance en soi"}'::TEXT[], '{"Confiance en soi","Fierté","Expression"}'::TEXT[], 30, 'Montrer tes talents, c''est partager ce que tu as de MEILLEUR ! Tu as des capacités 
uniques. Quand tu les montres, tu inspires les autres et tu te sens fier de toi. 
N''aie pas peur de briller !', 'Si tu montres tes talents régulièrement pendant 1 semaine, tu vas voir que les 
gens vont te reconnaître pour ça. Tes talents méritent d''être vus !', '{"Tu vas être fier de tes capacités","Les gens vont reconnaître tes talents","Tu vas oser montrer ce que tu sais faire","Tu vas inspirer les autres"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('CONF-05', 'ACCEPTE UN COMPLIMENT', 'Aujourd''hui, si quelqu''un te fait un compliment, accepte-le avec un simple 
"Merci" au lieu de dire "non" ou "c''est pas vrai".

Exemple :
• Quelqu''un : "Ton dessin est beau !"
• Toi : "Merci !" (au lieu de "Non, il est nul")', 'confiance_en_soi', '{"Manque de confiance en soi","Timidité"}'::TEXT[], '{"Confiance en soi","Estime de soi"}'::TEXT[], 30, 'Accepter un compliment, c''est SE RESPECTER ! Quand quelqu''un te dit du bien, 
crois-le. Si tu refuses les compliments, tu refuses d''être fier de toi. Dis juste 
"Merci" et sois fier !', 'Si tu acceptes les compliments pendant 1 semaine au lieu de les rejeter, tu vas 
voir que tu te sens mieux dans ta peau. Tu MÉRITES ces compliments !', '{"Tu vas avoir plus confiance en toi","Tu vas accepter tes qualités","Les gens vont continuer à te faire des compliments","Tu vas te sentir plus digne"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('CONF-06', 'CHOISIS EN PREMIER', 'Aujourd''hui, quand quelqu''un te demande "Qu''est-ce que tu veux faire ?", 
"Qu''est-ce qu''on mange ?", ou "À quoi on joue ?", propose quelque chose EN PREMIER 
au lieu d''attendre que les autres décident.', 'confiance_en_soi', '{"Timidité","Manque de confiance en soi"}'::TEXT[], '{"Assertivité","Confiance en soi","Leadership"}'::TEXT[], 30, 'Proposer tes idées EN PREMIER, c''est prendre ta PLACE ! Tu as le droit de dire ce 
que tu veux. Même si les autres ne choisissent pas ton idée, tu as osé la proposer. 
C''est ça, s''affirmer !', 'Si tu proposes tes idées en premier pendant 1 semaine, tu vas voir que les gens 
vont respecter ton avis de plus en plus. Ose !', '{"Tu vas oser dire ce que tu veux","Les gens vont respecter tes opinions","Tu vas avoir plus d''influence","Tu vas devenir quelqu''un qui prend des initiatives"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('CONF-07', 'LISTE 3 CHOSES QUE TU FAIS BIEN', 'Aujourd''hui, prends 5 minutes pour écrire ou dire 3 choses que tu fais BIEN.

Exemples :
• "Je suis bon à {favorite_game}"
• "Je sais bien dessiner"
• "Je suis gentil avec mes amis"', 'confiance_en_soi', '{"Manque de confiance en soi"}'::TEXT[], '{"Estime de soi","Confiance en soi"}'::TEXT[], 30, 'Reconnaître ce que tu fais bien, c''est la BASE de la confiance ! Tu as des qualités 
UNIQUES. Les rappeler te fait du bien. Les gens qui réussissent connaissent leurs 
forces !', 'Si tu listes 3 qualités sur toi chaque jour pendant 1 semaine, tu vas voir que tu 
en as BEAUCOUP ! Tu vas te sentir de plus en plus fort.', '{"Tu vas avoir beaucoup plus confiance en toi","Tu vas connaître tes forces","Tu vas arrêter de te comparer aux autres","Tu vas être fier de qui tu es"}'::TEXT[], ARRAY['{favorite_game}']::TEXT[])
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('CONF-08', 'MARCHE LA TÊTE HAUTE', 'Aujourd''hui, toute la journée, marche avec le dos droit et la tête haute (pas 
les yeux par terre).

💡 Astuce : Imagine qu''il y a un fil invisible qui tire le haut de ta tête vers 
le ciel !', 'confiance_en_soi', '{"Timidité","Manque de confiance en soi"}'::TEXT[], '{"Confiance en soi","Posture","Présence"}'::TEXT[], 30, 'Ton CORPS influence ton état d''esprit ! Quand tu marches la tête haute, tu te sens 
automatiquement plus confiant. Les autres te voient différemment aussi. C''est un 
truc simple mais PUISSANT !', 'Si tu marches la tête haute tous les jours pendant 1 semaine, ça va devenir une 
habitude. Tu vas voir que tu te sens plus sûr de toi naturellement !', '{"Tu vas te sentir plus confiant automatiquement","Les gens vont te voir comme quelqu''un de sûr de lui","Tu vas avoir une meilleure posture","Tu vas rayonner plus de confiance"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('CONF-09', 'DIS "JE SUIS CAPABLE"', 'Aujourd''hui, quand quelque chose te semble difficile, dis-toi (ou dis à voix haute) : 
"Je suis capable" au lieu de "Je n''y arrive pas".

Exemples :
• Devoirs difficiles → "Je suis capable"
• Nouveau jeu → "Je suis capable"
• Situation stressante → "Je suis capable"', 'confiance_en_soi', '{"Manque de confiance en soi","Procrastination"}'::TEXT[], '{"Confiance en soi","Mindset positif"}'::TEXT[], 30, 'Les MOTS que tu te dis ont un POUVOIR énorme ! Quand tu dis "Je suis capable", 
ton cerveau y croit et tu deviens vraiment plus capable. C''est prouvé scientifiquement ! 
Change tes mots, change ta vie.', 'Si tu te dis "Je suis capable" tous les jours pendant 1 semaine, tu vas voir que 
tu deviens vraiment plus courageux et plus fort. Essaie !', '{"Tu vas croire en toi de plus en plus","Tu vas réussir plus de choses","Tu vas arrêter de te limiter","Tu vas devenir quelqu''un qui ose tout"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('CONF-10', 'FAIS QUELQUE CHOSE QUI TE FAIT PEUR', 'Aujourd''hui, fais UNE petite chose qui te fait un peu peur (parler à quelqu''un, 
essayer quelque chose, lever la main...).', 'confiance_en_soi', '{"Timidité","Manque de confiance en soi"}'::TEXT[], '{"Courage","Confiance en soi","Dépassement"}'::TEXT[], 40, 'Faire des choses qui te font peur, c''est comme ça que tu GRANDIS ! Chaque fois que 
tu fais quelque chose qui te fait peur, tu deviens plus fort. La peur ne disparaît 
pas, mais TOI tu deviens plus COURAGEUX !', 'Si tu fais une petite chose qui te fait peur chaque jour pendant 1 semaine, tu vas 
voir que tu deviens de plus en plus courageux. Tes peurs vont diminuer !', '{"Tu vas devenir vraiment courageux","Tu vas arrêter de te laisser bloquer par la peur","Tu vas faire des choses incroyables","Tu vas te sentir INVINCIBLE"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('CONF-11', 'CÉLÈBRE UNE PETITE VICTOIRE', 'Aujourd''hui, quand tu réussis quelque chose (même un petit truc), CÉLÈBRE-LE ! 
Dis "YES !", fais un geste de victoire, ou partage-le avec quelqu''un.

Exemples de petites victoires :
• J''ai fini mes devoirs
• J''ai rangé ma chambre
• J''ai réussi un exercice
• J''ai été gentil avec quelqu''un', 'confiance_en_soi', '{"Manque de confiance en soi"}'::TEXT[], '{"Confiance en soi","Célébration","Mindset positif"}'::TEXT[], 30, 'Célébrer tes victoires, c''est RECONNAÎTRE ton progrès ! Même les petites victoires 
comptent. Quand tu célèbres, ton cerveau enregistre : "Je suis capable de réussir". 
Ne minimise jamais tes réussites !', 'Si tu célèbres toutes tes petites victoires pendant 1 semaine, tu vas voir que tu 
te sens de plus en plus gagnant. Chaque victoire compte !', '{"Tu vas être fier de toi tous les jours","Tu vas avoir plus confiance en tes capacités","Tu vas voir tout ce que tu accomplis","Tu vas devenir quelqu''un de positif et motivé"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('CONF-12', 'REGARDE LES GENS DANS LES YEUX', 'Aujourd''hui, quand tu parles avec quelqu''un, regarde-le dans les yeux (au moins 
quelques secondes).

💡 Astuce : Si c''est trop dur, regarde entre ses deux yeux !', 'confiance_en_soi', '{"Timidité","Manque de confiance en soi"}'::TEXT[], '{"Confiance en soi","Communication non-verbale","Présence"}'::TEXT[], 30, 'Regarder dans les yeux, c''est montrer de la CONFIANCE ! Les gens qui regardent dans 
les yeux sont perçus comme plus confiants, plus honnêtes, et plus forts. C''est un 
truc simple mais PUISSANT !', 'Si tu regardes les gens dans les yeux tous les jours pendant 1 semaine, ça va 
devenir naturel. Tu vas voir que les gens te respectent plus !', '{"Tu vas paraître plus confiant","Les gens vont te prendre plus au sérieux","Tu vas créer de meilleures connexions","Tu vas développer une présence forte"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('EMO-01', 'RESPIRE AVANT DE RÉAGIR', 'Aujourd''hui, si tu te sens énervé ou en colère, ARRÊTE-TOI et respire 3 fois 
profondément AVANT de réagir.

💡 Technique : Inspire par le nez (compte jusqu''à 3), expire par la bouche 
(compte jusqu''à 3). Fais ça 3 fois.', 'gestion_emotions', '{"Gère mal la colère","Impulsivité"}'::TEXT[], '{"Gestion des émotions","Self-control","Calme"}'::TEXT[], 30, 'Respirer profondément, c''est le BOUTON PAUSE de tes émotions ! Quand tu respires, 
tu donnes à ton cerveau le temps de réfléchir au lieu de juste RÉAGIR. Les gens 
qui contrôlent leurs émotions respirent avant d''agir !', 'Si tu respires 3 fois avant de réagir tous les jours pendant 1 semaine, ça va 
devenir un réflexe. Tu vas gérer ta colère comme un champion !', '{"Tu vas te sentir plus calme","Tu vas moins regretter ce que tu dis ou fais","Tu vas contrôler tes émotions au lieu qu''elles te contrôlent","Les gens vont te voir comme quelqu''un de mature"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('EMO-02', 'NOMME TON ÉMOTION', 'Aujourd''hui, quand tu ressens une émotion forte (colère, tristesse, joie, peur...), 
dis à voix haute ou dans ta tête : "Je me sens..." et nomme l''émotion.

Exemples :
• "Je me sens énervé"
• "Je me sens triste"
• "Je me sens super content"', 'gestion_emotions', '{"Gère mal la colère","Anxiété","Difficulté sociale"}'::TEXT[], '{"Intelligence émotionnelle","Self-awareness","Gestion des émotions"}'::TEXT[], 30, 'NOMMER ton émotion, c''est déjà commencer à la CONTRÔLER ! Quand tu mets un mot 
sur ce que tu ressens, ton cerveau comprend mieux et l''émotion devient moins forte. 
C''est magique mais scientifique !', 'Si tu nommes tes émotions tous les jours pendant 1 semaine, tu vas devenir un 
EXPERT de tes émotions. Tu vas les comprendre et les gérer de mieux en mieux !', '{"Tu vas mieux comprendre ce que tu ressens","Tu vas mieux gérer tes émotions","Tu vas pouvoir en parler aux autres","Tu vas te sentir moins submergé par tes émotions"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('EMO-03', 'PARTAGE CE QUE TU RESSENS', 'Aujourd''hui, partage avec quelqu''un (parent, ami, prof) ce que tu ressens vraiment.

Exemples :
• "Je me sens triste parce que..."
• "Je suis content parce que..."
• "J''ai peur de..."', 'gestion_emotions', '{"Gère mal la colère","Anxiété","Timidité"}'::TEXT[], '{"Expression des émotions","Communication","Bien-être"}'::TEXT[], 30, 'Partager tes émotions, c''est les LIBÉRER ! Quand tu gardes tout à l''intérieur, 
ça grossit et ça fait mal. Quand tu partages, ça sort et ça fait du bien. Les gens 
forts parlent de ce qu''ils ressentent !', 'Si tu partages tes émotions tous les jours pendant 1 semaine avec quelqu''un de 
confiance, tu vas voir que tu te sens beaucoup mieux et moins seul !', '{"Tu vas te sentir moins seul avec tes émotions","Les gens vont mieux te comprendre","Tu vas te sentir plus léger","Tu vas créer des liens plus forts"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('EMO-04', 'TROUVE CE QUI TE CALME', 'Aujourd''hui, quand tu te sens stressé ou énervé, trouve UNE chose qui te calme 
et fais-la.

Exemples :
• Écouter de la musique
• Dessiner
• Jouer avec un animal
• Te promener
• Lire', 'gestion_emotions', '{"Gère mal la colère","Anxiété","Stress"}'::TEXT[], '{"Gestion des émotions","Self-care","Stratégies d'adaptation"}'::TEXT[], 30, 'Avoir des STRATÉGIES pour te calmer, c''est être intelligent avec tes émotions ! 
Tu as découvert ce qui MARCHE pour toi. Maintenant, utilise ça à chaque fois que 
tu en as besoin. C''est ta BOÎTE À OUTILS émotionnelle !', 'Si tu utilises ta stratégie de calme chaque fois que tu en as besoin pendant 1 
semaine, tu vas voir que tu gères mieux tes émotions. Tu as le POUVOIR !', '{"Tu vas retrouver ton calme rapidement","Tu vas avoir des outils pour gérer le stress","Tu ne vas plus te sentir submergé","Tu vas devenir maître de tes émotions"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('EMO-05', 'ÉCRIS CE QUI T''ÉNERVE', 'Aujourd''hui, si quelque chose t''énerve, au lieu de crier ou de taper, ÉCRIS-LE 
sur un papier (ou dans un journal).

Écris :
• Ce qui s''est passé
• Pourquoi ça t''a énervé
• Ce que tu aurais voulu', 'gestion_emotions', '{"Gère mal la colère","Impulsivité"}'::TEXT[], '{"Gestion des émotions","Expression","Self-control"}'::TEXT[], 30, 'ÉCRIRE tes émotions, c''est les sortir de ton corps sans faire de mal à personne ! 
Quand tu écris, tu libères ce qui est coincé à l''intérieur. C''est comme vider un 
sac trop lourd. Beaucoup d''adultes qui réussissent font ça tous les jours !', 'Si tu écris tes émotions tous les jours pendant 1 semaine (même 2 minutes), tu vas 
voir que tu te sens beaucoup plus léger et calme. Essaie !', '{"Tu vas libérer tes émotions sans violence","Tu vas mieux comprendre ce qui t''énerve","Tu vas trouver des solutions à tes problèmes","Tu vas te sentir plus serein"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('EMO-06', 'COMPTE JUSQU''À 10', 'Aujourd''hui, si tu es vraiment en colère, compte jusqu''à 10 dans ta tête AVANT 
de dire ou faire quoi que ce soit.

💡 Astuce : Compte LENTEMENT. 1... 2... 3... etc.', 'gestion_emotions', '{"Gère mal la colère","Impulsivité"}'::TEXT[], '{"Self-control","Gestion de la colère","Maturité"}'::TEXT[], 30, 'Compter jusqu''à 10, c''est le TEMPS pour ton cerveau de rattraper tes émotions ! 
Quand tu es en colère, ton cerveau émotionnel prend le contrôle. En comptant, tu 
redonnes le contrôle à ton cerveau qui réfléchit. C''est simple mais PUISSANT !', 'Si tu comptes jusqu''à 10 chaque fois que tu es en colère pendant 1 semaine, tu vas 
voir que tu fais beaucoup moins de choses que tu regrettes après !', '{"Tu vas moins dire ou faire des choses que tu regrettes","Tu vas mieux contrôler ta colère","Tu vas être plus mature","Les gens vont te respecter plus"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('EMO-07', 'FAIS DU SPORT QUAND TU ES ÉNERVÉ', 'Aujourd''hui, si tu te sens énervé ou stressé, BOUGE ton corps ! Cours, saute, 
fais des pompes, danse... pendant 5 minutes.', 'gestion_emotions', '{"Gère mal la colère","Impulsivité","Hyperactivité"}'::TEXT[], '{"Gestion des émotions","Sport","Bien-être"}'::TEXT[], 30, 'Bouger ton corps, c''est ÉVACUER l''énergie négative ! Quand tu es énervé, ton corps 
est plein d''énergie. Si tu ne la sors pas, elle explose en colère. Si tu bouges, 
elle sort de façon saine. C''est scientifique !', 'Si tu bouges ton corps chaque fois que tu es énervé pendant 1 semaine, tu vas voir 
que tu gères ta colère 10 fois mieux. Ton corps a besoin de bouger !', '{"Tu vas évacuer ton stress et ta colère sainement","Tu vas moins exploser sur les autres","Tu vas être en meilleure forme physique aussi","Tu vas te sentir mieux dans ton corps et ta tête"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('EMO-08', 'TROUVE 3 CHOSES POSITIVES', 'Ce soir, avant de dormir, trouve 3 choses POSITIVES qui se sont passées aujourd''hui 
(même toutes petites).

Exemples :
• "J''ai mangé quelque chose de bon"
• "J''ai joué avec {best_friend}"
• "J''ai réussi un exercice"', 'gestion_emotions', '{"Anxiété","Tristesse","Pensées négatives"}'::TEXT[], '{"Positivité","Gratitude","Bien-être mental"}'::TEXT[], 30, 'Chercher du POSITIF chaque jour, c''est entraîner ton cerveau à voir le BON plutôt 
que le mauvais ! Notre cerveau voit naturellement le négatif. Mais toi, tu peux 
l''entraîner à voir le positif. C''est ça qui rend heureux !', 'Si tu trouves 3 choses positives tous les soirs pendant 1 semaine, tu vas voir que 
tu deviens beaucoup plus heureux naturellement. Essaie !', '{"Tu vas devenir plus heureux et positif","Tu vas mieux dormir","Tu vas voir le bon côté des choses","Les gens vont aimer être avec toi"}'::TEXT[], ARRAY['{best_friend}']::TEXT[])
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('EMO-09', 'DESSINE TON ÉMOTION', 'Aujourd''hui, quand tu ressens une émotion forte, dessine-la ! Utilise des couleurs, 
des formes, ce que tu veux.

💡 Pas besoin d''être beau. Juste EXPRIME ce que tu ressens.', 'gestion_emotions', '{"Gère mal la colère","Anxiété","Difficulté à s'exprimer"}'::TEXT[], '{"Expression des émotions","Créativité","Bien-être"}'::TEXT[], 30, 'Dessiner tes émotions, c''est les SORTIR de ton corps ! Parfois, les mots ne suffisent 
pas. Le dessin permet d''exprimer ce qui est coincé à l''intérieur. Beaucoup d''artistes 
et de gens qui réussissent font ça !', 'Si tu dessines tes émotions chaque fois que tu te sens submergé pendant 1 semaine, 
tu vas créer ta propre façon de gérer ce que tu ressens. C''est TON art-thérapie !', '{"Tu vas libérer tes émotions de façon créative","Tu vas développer ton côté artistique","Tu vas mieux comprendre tes émotions","Tu vas avoir un moyen sain d''exprimer ce que tu ressens"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('EMO-10', 'TRANSFORME UNE PENSÉE NÉGATIVE', 'Aujourd''hui, quand tu as une pensée négative sur toi ("Je suis nul", "Je n''y 
arrive pas"...), ARRÊTE-TOI et transforme-la en pensée positive.

Exemples :
• "Je suis nul" → "J''apprends encore"
• "Je n''y arrive pas" → "Je n''y arrive pas ENCORE"
• "Personne ne m''aime" → "{best_friend} m''aime bien"', 'gestion_emotions', '{"Manque de confiance en soi","Anxiété","Pensées négatives"}'::TEXT[], '{"Mindset positif","Confiance en soi","Bien-être mental"}'::TEXT[], 40, 'Transformer tes pensées négatives, c''est REPRENDRE LE CONTRÔLE ! Ton cerveau croit 
ce que tu lui dis. Si tu lui dis des choses négatives, il y croit. Si tu transformes 
en positif, il y croit aussi. TU as le pouvoir de choisir !', 'Si tu transformes tes pensées négatives tous les jours pendant 1 semaine, tu vas 
voir que tu en as de moins en moins. Tu reprogrammes ton cerveau !', '{"Tu vas avoir plus confiance en toi","Tu vas arrêter de te critiquer tout le temps","Tu vas devenir plus positif","Tu vas croire en tes capacités"}'::TEXT[], ARRAY['{best_friend}']::TEXT[])
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('ORG-01', 'PRÉPARE TON CARTABLE LA VEILLE', 'Ce soir, prépare ton cartable pour demain TOUT SEUL, sans qu''on te le demande.

Vérifie :
• Tes cahiers
• Tes livres
• Ta trousse
• Ton agenda', 'organisation', '{"Procrastination","Désorganisation"}'::TEXT[], '{"Organisation","Autonomie","Responsabilité"}'::TEXT[], 30, 'Préparer ton cartable la veille, c''est être RESPONSABLE ! Tu ne stresses pas le 
matin, tu n''oublies rien, et tes parents sont fiers de toi. C''est ça, devenir grand. 
Les gens organisés réussissent mieux !', 'Si tu prépares ton cartable tous les soirs pendant 1 semaine, ça va devenir une 
HABITUDE. Tu ne vas plus y penser, tu vas juste le faire !', '{"Tu vas moins stresser le matin","Tu ne vas plus rien oublier","Tes parents vont te faire plus confiance","Tu vas devenir super organisé"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('ORG-02', 'RANGE TA CHAMBRE 10 MINUTES', 'Aujourd''hui, range ta chambre pendant 10 minutes (mets un chronomètre).

Priorités :
• Vêtements dans le panier
• Jouets à leur place
• Bureau dégagé
• Lit fait', 'organisation', '{"Procrastination","Désorganisation"}'::TEXT[], '{"Organisation","Responsabilité","Bien-être"}'::TEXT[], 30, 'Une chambre rangée, c''est un CERVEAU rangé ! Quand ton espace est organisé, ta 
tête l''est aussi. Tu te sens mieux, tu penses mieux, tu travailles mieux. C''est 
scientifique !', 'Si tu ranges ta chambre 10 minutes tous les jours pendant 1 semaine, tu vas voir 
que ta chambre reste TOUJOURS propre. 10 minutes par jour = chambre nickel !', '{"Tu vas te sentir plus calme","Tu vas mieux te concentrer","Tes parents vont arrêter de te le demander","Tu vas vivre dans un espace agréable"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('ORG-03', 'FAIS TES DEVOIRS SANS QU''ON TE LE DEMANDE', 'Aujourd''hui, commence tes devoirs SANS attendre qu''on te le demande.

💡 Astuce : Choisis un moment fixe (ex: en rentrant de l''école, après le goûter...).', 'organisation', '{"Procrastination","Manque d'autonomie"}'::TEXT[], '{"Autonomie","Responsabilité","Travail scolaire"}'::TEXT[], 40, 'Faire tes devoirs sans qu''on te le demande, c''est devenir AUTONOME ! Tes parents 
n''ont plus besoin de te surveiller. Tu montres que tu es RESPONSABLE. C''est ça, 
devenir mature !', 'Si tu fais tes devoirs sans qu''on te le demande tous les jours pendant 1 semaine, 
ça va devenir une HABITUDE. Tes parents vont être super fiers !', '{"Tu vas devenir vraiment autonome","Tes parents vont te faire plus confiance","Tu vas avoir de meilleures notes (car tu es plus régulier)","Tu vas avoir plus de liberté"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('ORG-04', 'PLANIFIE TA JOURNÉE DE DEMAIN', 'Ce soir, prends 5 minutes pour planifier ta journée de demain.

Note :
• Les 3 choses importantes à faire
• À quelle heure tu fais tes devoirs
• Quelle activité fun tu veux faire', 'organisation', '{"Procrastination","Désorganisation"}'::TEXT[], '{"Planification","Organisation","Efficacité"}'::TEXT[], 30, 'PLANIFIER ta journée, c''est prendre le CONTRÔLE de ta vie ! Au lieu de subir ta 
journée, tu la DÉCIDES. Les gens qui réussissent planifient. Toi aussi tu peux !', 'Si tu planifies ta journée tous les soirs pendant 1 semaine, tu vas voir que tes 
journées sont beaucoup mieux organisées et tu accomplis plus de choses !', '{"Tu vas accomplir plus de choses","Tu vas moins stresser","Tu vas avoir le contrôle de ton temps","Tu vas devenir super efficace"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('ORG-05', 'TERMINE CE QUE TU COMMENCES', 'Aujourd''hui, choisis UNE chose que tu as commencée et FINIS-LA complètement.

Exemples :
• Un dessin
• Un jeu
• Ranger quelque chose
• Lire un livre
• Finir un puzzle', 'organisation', '{"Procrastination","Manque de persévérance"}'::TEXT[], '{"Persévérance","Accomplissement","Responsabilité"}'::TEXT[], 30, 'TERMINER ce que tu commences, c''est le secret du SUCCÈS ! Beaucoup de gens commencent 
plein de choses mais ne finissent rien. Toi, tu as FINI. C''est ça qui fait la 
différence entre ceux qui réussissent et les autres !', 'Si tu termines ce que tu commences tous les jours pendant 1 semaine, tu vas devenir 
quelqu''un qui ACCOMPLIT des choses. C''est une compétence pour la vie !', '{"Tu vas accomplir beaucoup plus de choses","Tu vas être fier de toi","Les gens vont compter sur toi","Tu vas devenir quelqu''un de fiable"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('ORG-06', 'CRÉE UNE TO-DO LIST', 'Aujourd''hui, écris une liste des 5 choses que tu dois faire (devoirs, ranger, 
préparer quelque chose...). Et coche chaque chose quand c''est fait.', 'organisation', '{"Procrastination","Désorganisation"}'::TEXT[], '{"Organisation","Productivité","Efficacité"}'::TEXT[], 30, 'Faire une TO-DO LIST, c''est le truc des PROS ! Tu vois ce que tu dois faire, tu 
ne l''oublies pas, et tu as la satisfaction de COCHER. Les gens qui réussissent font 
tous des listes !', 'Si tu fais une to-do list tous les jours pendant 1 semaine, tu vas voir que tu 
accomplis BEAUCOUP plus de choses. Essaie !', '{"Tu vas accomplir plus de choses","Tu vas te sentir plus organisé","Tu n''oublieras plus rien","Tu vas devenir super efficace"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('ORG-07', 'LÈVE-TOI DÈS QUE TON RÉVEIL SONNE', 'Demain matin, dès que ton réveil sonne, LÈVE-TOI immédiatement. Pas de "5 minutes 
de plus".

💡 Astuce : Compte 5-4-3-2-1 et saute du lit !', 'organisation', '{"Procrastination","Manque de discipline"}'::TEXT[], '{"Discipline","Organisation","Self-control"}'::TEXT[], 40, 'Se lever immédiatement, c''est PRENDRE LE CONTRÔLE de ta journée dès le début ! 
Les 5 premières minutes du matin décident de TOUTE ta journée. Si tu gagnes contre 
ton lit, tu gagnes contre tout le reste !', 'Si tu te lèves dès que ton réveil sonne tous les jours pendant 1 semaine, ça va 
devenir automatique. Tu vas avoir plus de temps et d''énergie !', '{"Tu vas être plus discipliné","Tu vas avoir plus de temps le matin","Tu vas mieux démarrer tes journées","Tu vas devenir quelqu''un qui prend le contrôle"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('ORG-08', 'GÈRE TON TEMPS D''ÉCRAN', 'Aujourd''hui, mets un chronomètre AVANT de commencer un écran (tablette, console, 
TV...). Quand le temps est écoulé, ARRÊTE tout seul.

💡 Temps suggéré : 30 minutes', 'organisation', '{"Addiction aux écrans","Manque de discipline"}'::TEXT[], '{"Self-control","Discipline","Gestion du temps"}'::TEXT[], 40, 'CONTRÔLER ton temps d''écran, c''est montrer que TU as le contrôle, pas l''écran ! 
Les écrans sont addictifs. Si tu peux t''arrêter tout seul, tu es FORT. C''est ça, 
la vraie liberté !', 'Si tu mets un chronomètre avant chaque écran pendant 1 semaine, tu vas voir que 
tu reprends le contrôle de ton temps. Tu n''es plus esclave des écrans !', '{"Tu vas avoir le contrôle de ton temps","Tu vas faire plus d''autres activités","Tes parents vont te faire confiance","Tu ne seras pas dépendant des écrans"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('SOC-01', 'AIDE QUELQU''UN SANS QU''IL TE LE DEMANDE', 'Aujourd''hui, aide quelqu''un (parent, copain, prof) AVANT qu''il te le demande.

Exemples :
• Aide un copain à ramasser ses affaires
• Débarrasse la table sans qu''on te le dise
• Aide quelqu''un qui a du mal', 'relations_sociales', '{"Difficulté sociale","Égocentrisme"}'::TEXT[], '{"Générosité","Empathie","Relations sociales"}'::TEXT[], 30, 'Aider sans qu''on te le demande, c''est montrer de la GÉNÉROSITÉ ! Tu ne le fais pas 
pour avoir quelque chose en retour. Tu le fais parce que c''est bien. Les gens 
remarquent ça et t''adorent pour ça !', 'Si tu aides quelqu''un sans qu''on te le demande tous les jours pendant 1 semaine, 
tu vas voir que les gens vont t''aider naturellement aussi. La gentillesse attire 
la gentillesse !', '{"Les gens vont t''adorer","Tu vas créer plein de bonnes relations","Tu vas te sentir utile et important","On va te voir comme quelqu''un de généreux"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('SOC-02', 'PARTAGE QUELQUE CHOSE', 'Aujourd''hui, partage quelque chose avec quelqu''un (ton goûter, un jouet, ton temps...).', 'relations_sociales', '{"Égocentrisme","Difficulté sociale"}'::TEXT[], '{"Générosité","Partage","Amitié"}'::TEXT[], 30, 'PARTAGER, c''est multiplier la joie ! Quand tu partages, l''autre est content ET toi 
aussi. C''est magique : plus tu donnes, plus tu reçois. Les amitiés se construisent 
sur le partage !', 'Si tu partages quelque chose tous les jours pendant 1 semaine, tu vas voir que les 
gens vont partager avec toi aussi. Le partage crée des liens forts !', '{"Tes amis vont partager avec toi aussi","Tu vas te sentir généreux et heureux","Tu vas créer de vraies amitiés","On va te voir comme quelqu''un de gentil"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('SOC-03', 'INCLUS QUELQU''UN QUI EST SEUL', 'Aujourd''hui, si tu vois quelqu''un qui est tout seul (en récré, à la cantine...), 
invite-le à jouer ou à discuter avec toi.

Phrases pour commencer :
• "Tu veux jouer avec nous ?"
• "Tu veux venir t''asseoir avec moi ?"
• "Tu veux qu''on fasse ça ensemble ?"', 'relations_sociales', '{"Difficulté sociale","Timidité"}'::TEXT[], '{"Empathie","Inclusion","Courage","Amitié"}'::TEXT[], 40, 'INCLURE quelqu''un, c''est du COURAGE et de la GENTILLESSE ! Tu sais comment c''est 
d''être seul. En incluant quelqu''un, tu changes sa journée. C''est ça, être un héros 
du quotidien !', 'Si tu inclus les gens qui sont seuls pendant 1 semaine, tu vas voir que tu crées 
une ambiance plus sympa autour de toi. Et tu te fais peut-être un nouvel ami !', '{"Tu vas te faire plus d''amis","Les gens vont te voir comme quelqu''un de gentil","Tu vas créer une bonne ambiance","Tu ne te sentiras jamais seul non plus"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('SOC-04', 'JOUE À CE QUE L''AUTRE VEUT', 'Aujourd''hui, quand tu joues avec {best_friend}, demande-lui CE QU''IL veut faire 
et joue à ça (même si c''est pas ton jeu préféré).', 'relations_sociales', '{"Égocentrisme","Difficulté sociale"}'::TEXT[], '{"Compromis","Empathie","Amitié"}'::TEXT[], 30, 'Accepter ce que l''AUTRE veut, c''est montrer que son plaisir compte autant que le 
tien ! L''amitié, c''est pas toujours faire ce que TU veux. C''est aussi faire plaisir 
à l''autre. C''est ça, l''équilibre !', 'Si tu alternes (un jour ce que tu veux, un jour ce qu''il veut) pendant 1 semaine, 
tu vas voir que votre amitié devient plus forte. Chacun se sent respecté !', '{"Ton ami va te faire confiance encore plus","Vous allez moins vous disputer","Ton ami va aussi accepter tes choix","Votre amitié va devenir vraiment solide"}'::TEXT[], ARRAY['{best_friend}']::TEXT[])
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('SOC-05', 'FÉLICITE QUELQU''UN POUR SA RÉUSSITE', 'Aujourd''hui, si quelqu''un réussit quelque chose (bonne note, but marqué, beau 
dessin...), félicite-le sincèrement.

Exemples :
• "Bravo, c''est super !"
• "Bien joué !"
• "Tu as vraiment bien fait !"', 'relations_sociales', '{"Jalousie","Compétition négative"}'::TEXT[], '{"Générosité","Positivité","Relations sociales"}'::TEXT[], 30, 'FÉLICITER les autres, c''est montrer que tu n''es pas JALOUX ! Tu es content pour 
eux. Les gens adorent ceux qui les encouragent. Tu crées une énergie positive et 
on t''aime pour ça !', 'Si tu félicites les réussites des autres tous les jours pendant 1 semaine, tu vas 
voir que les gens vont te féliciter aussi. La positivité attire la positivité !', '{"Les gens vont t''adorer","Tu vas créer une ambiance positive","On va te voir comme quelqu''un de généreux","Tu ne seras plus jaloux des autres"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('SOC-06', 'CONSOLE QUELQU''UN QUI EST TRISTE', 'Aujourd''hui, si tu vois quelqu''un qui est triste ou qui pleure, va le voir et 
console-le.

Exemples :
• "Ça va ? Tu veux en parler ?"
• "Je suis là si tu veux"
• Juste être à côté de lui', 'relations_sociales', '{"Manque d'empathie","Difficulté sociale"}'::TEXT[], '{"Empathie","Soutien","Amitié"}'::TEXT[], 40, 'CONSOLER quelqu''un, c''est de l''EMPATHIE pure ! Tu montres que tu te soucies des 
autres. Même si tu ne peux pas résoudre leur problème, juste ÊTRE LÀ fait du bien. 
C''est ça, une vraie amitié !', 'Si tu consoles les gens quand ils sont tristes pendant 1 semaine, tu vas voir que 
les gens vont te faire vraiment confiance. Tu deviens un ami précieux !', '{"Les gens vont te voir comme un vrai ami","Tu vas créer des liens très forts","Tu vas développer ton empathie","Les gens seront là pour toi aussi"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('SOC-07', 'PRÊTE QUELQUE CHOSE À QUELQU''UN', 'Aujourd''hui, prête quelque chose à quelqu''un qui en a besoin (un stylo, un jouet, 
un livre...).', 'relations_sociales', '{"Égocentrisme","Méfiance"}'::TEXT[], '{"Confiance","Générosité","Partage"}'::TEXT[], 30, 'PRÊTER, c''est faire CONFIANCE ! Tu montres que tu as confiance en l''autre et que 
tu veux l''aider. Oui, il y a un risque. Mais c''est comme ça qu''on crée de vraies 
relations !', 'Si tu prêtes aux gens qui en ont besoin pendant 1 semaine, tu vas voir que les 
gens vont te prêter aussi. La confiance crée la confiance !', '{"Les gens vont te faire confiance aussi","Tu vas créer des relations basées sur la confiance","Les gens vont te prêter aussi","Tu vas devenir quelqu''un de généreux"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('SOC-08', 'ORGANISE UN JEU AVEC PLUSIEURS PERSONNES', 'Aujourd''hui, propose un jeu et invite PLUSIEURS personnes à jouer ensemble 
(pas juste ton meilleur ami).

Exemples :
• "On fait une partie de foot ?"
• "Qui veut jouer à cache-cache ?"
• "On fait un dessin tous ensemble ?"', 'relations_sociales', '{"Timidité","Difficulté sociale"}'::TEXT[], '{"Leadership","Organisation sociale","Amitié"}'::TEXT[], 40, 'ORGANISER un jeu, c''est prendre le LEADERSHIP ! Tu prends l''initiative, tu rassembles 
les gens. C''est ça qui crée des groupes soudés. Les leaders organisent, pas attendent !', 'Si tu organises des jeux avec plusieurs personnes chaque semaine pendant 1 mois, 
tu vas devenir le centre de ton groupe. Les gens vont adorer être avec toi !', '{"Tu vas devenir un leader naturel","Les gens vont te voir comme quelqu''un qui rassemble","Tu vas créer une super ambiance","Tu vas avoir plein d''amis"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('SOC-09', 'ÉCOUTE LE PROBLÈME DE QUELQU''UN', 'Aujourd''hui, si quelqu''un a un problème, ÉCOUTE-LE vraiment sans l''interrompre 
et sans juger.

💡 Technique : Regarde-le, hoche la tête, dis "Je comprends" ou "Je vois".', 'relations_sociales', '{"Manque d'empathie","Difficulté sociale"}'::TEXT[], '{"Écoute active","Empathie","Soutien"}'::TEXT[], 30, 'ÉCOUTER vraiment, c''est le plus beau CADEAU que tu peux faire ! Parfois, les gens 
ne veulent pas de conseils. Ils veulent juste être ÉCOUTÉS. Tu leur donnes ça. 
C''est précieux !', 'Si tu écoutes vraiment les gens quand ils ont des problèmes pendant 1 semaine, tu 
vas voir que les gens vont te confier de plus en plus. Tu deviens un vrai ami !', '{"Les gens vont te faire vraiment confiance","Tu vas créer des amitiés profondes","Les gens vont être là pour toi aussi","Tu vas devenir quelqu''un de précieux"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('SOC-10', 'FAIS UN CADEAU FAIT MAIN', 'Aujourd''hui, fabrique quelque chose avec tes mains (dessin, origami, bracelet...) 
et OFFRE-LE à quelqu''un.', 'relations_sociales', '{"Difficulté sociale","Égocentrisme"}'::TEXT[], '{"Générosité","Créativité","Relations sociales"}'::TEXT[], 30, 'Offrir quelque chose que TU AS FAIT, c''est offrir ton TEMPS et ton CŒUR ! C''est 
beaucoup plus précieux qu''un objet acheté. Tu montres que cette personne compte 
vraiment pour toi. C''est ça, un vrai cadeau !', 'Si tu offres des petits cadeaux faits main régulièrement pendant 1 mois, tu vas 
voir que tu crées des liens super forts avec les gens. Essaie !', '{"Les gens vont se sentir vraiment spéciaux","Tu vas développer ta créativité","Tu vas créer des souvenirs précieux","Les gens vont garder tes cadeaux longtemps"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('PROB-01', 'TROUVE 3 SOLUTIONS À UN PROBLÈME', 'Aujourd''hui, si tu as un problème (devoirs difficiles, dispute avec un ami, objet 
perdu...), trouve 3 SOLUTIONS DIFFÉRENTES avant de demander de l''aide.

Exemple : Tu ne trouves pas ton stylo
• Solution 1 : Je cherche dans mon cartable
• Solution 2 : Je demande à un copain de me prêter le sien
• Solution 3 : J''utilise un crayon à papier', 'resolution_problemes', '{"Procrastination","Manque d'autonomie"}'::TEXT[], '{"Créativité","Autonomie","Logique"}'::TEXT[], 40, 'Trouver PLUSIEURS solutions, c''est être INTELLIGENT ! La plupart des gens trouvent 
une solution et s''arrêtent. Toi, tu en as trouvé 3 ! Les gens qui réussissent ont 
toujours plusieurs options. C''est ça, être débrouillard !', 'Si tu cherches 3 solutions à chaque problème pendant 1 semaine, tu vas voir que 
tu deviens SUPER débrouillard. Plus rien ne te bloque !', '{"Tu vas résoudre tes problèmes plus facilement","Tu vas être plus autonome","Tu vas développer ta créativité","Les problèmes ne te feront plus peur"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('PROB-02', 'RÉPARE QUELQUE CHOSE', 'Aujourd''hui, essaie de réparer quelque chose qui est cassé ou qui ne marche pas 
bien (jouet, fermeture éclair, dessin raté...).', 'resolution_problemes', '{"Manque d'autonomie","Abandon rapide"}'::TEXT[], '{"Débrouillardise","Persévérance","Créativité"}'::TEXT[], 30, 'ESSAYER de réparer, c''est déjà gagner ! Même si tu n''as pas réussi, tu as appris 
quelque chose. Les inventeurs et les gens qui réussissent essaient, échouent, 
réessaient. C''est ça, la vraie intelligence !', 'Si tu essaies de réparer des choses au lieu de les jeter pendant 1 semaine, tu vas 
voir que tu deviens de plus en plus doué. Tu vas devenir un expert !', '{"Tu vas devenir super débrouillard","Tu ne vas plus avoir peur d''essayer","Tu vas économiser de l''argent (tu ne rachètes pas)","Tu vas développer ton esprit de bricoleur"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('PROB-03', 'CRÉE QUELQUE CHOSE À PARTIR DE RIEN', 'Aujourd''hui, fabrique quelque chose d''UTILE ou d''AMUSANT avec des objets que tu 
as déjà (carton, papier, ficelle, bouteilles...).

Exemples :
• Un jeu avec des cartons
• Un marque-page avec du papier
• Un bracelet avec de la ficelle
• Un lance-balle avec une bouteille', 'resolution_problemes', '{"Ennui","Manque de créativité"}'::TEXT[], '{"Créativité","Débrouillardise","Innovation"}'::TEXT[], 30, 'CRÉER à partir de rien, c''est de la VRAIE créativité ! Tu n''as pas besoin d''acheter 
pour créer. Ton cerveau est ton meilleur outil. Les entrepreneurs font exactement 
ça : créer de la valeur avec ce qu''ils ont !', 'Si tu crées quelque chose de nouveau chaque semaine pendant 1 mois, tu vas voir 
que ton cerveau devient une machine à idées. Tu vas devenir un inventeur !', '{"Tu vas développer ta créativité à fond","Tu vas avoir plein d''idées","Tu ne vas plus dire "je m''ennuie"","Tu vas devenir un créateur"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('PROB-04', 'APPRENDS COMMENT FAIRE QUELQUE CHOSE', 'Aujourd''hui, apprends comment faire quelque chose que tu ne sais pas faire 
(faire un nœud, plier un origami, une recette simple...).

💡 Tu peux demander à quelqu''un ou chercher sur internet (avec un adulte).', 'resolution_problemes', '{"Manque d'autonomie","Procrastination"}'::TEXT[], '{"Apprentissage autonome","Curiosité","Autonomie"}'::TEXT[], 30, 'APPRENDRE tout seul, c''est le SUPER-POUVOIR du 21ème siècle ! Tu n''attends pas 
qu''on te l''enseigne. Tu vas chercher l''info toi-même. Les gens qui réussissent 
sont des apprenants permanents !', 'Si tu apprends une nouvelle compétence chaque semaine pendant 1 mois, tu vas voir 
que tu accumules plein de savoirs. Tu deviens quelqu''un qui sait TOUT faire !', '{"Tu vas devenir super autonome","Tu vas savoir plein de choses","Tu ne vas plus dépendre des autres","Tu vas développer ta curiosité"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('PROB-05', 'AMÉLIORE QUELQUE CHOSE QUI EXISTE', 'Aujourd''hui, prends quelque chose que tu utilises souvent et trouve un moyen de 
l''AMÉLIORER.

Exemples :
• Ton bureau : comment le rendre plus pratique ?
• Ta chambre : comment mieux la ranger ?
• Ton jeu préféré : comment le rendre encore plus fun ?', 'resolution_problemes', '{"Manque de créativité"}'::TEXT[], '{"Innovation","Créativité","Amélioration continue"}'::TEXT[], 40, 'AMÉLIORER ce qui existe, c''est l''esprit des INNOVATEURS ! Apple n''a pas inventé 
le téléphone, ils l''ont AMÉLIORÉ. Tesla n''a pas inventé la voiture, ils l''ont 
AMÉLIORÉE. Tu penses comme les grands !', 'Si tu cherches à améliorer quelque chose chaque semaine pendant 1 mois, tu vas 
voir que ton esprit devient super créatif. Tu vois des solutions partout !', '{"Tu vas développer un esprit d''innovateur","Ta vie va devenir plus pratique","Tu vas voir des opportunités partout","Tu vas devenir un créateur de solutions"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('PROB-06', 'DEMANDE "POURQUOI ?" 5 FOIS', 'Aujourd''hui, quand quelqu''un te dit de faire quelque chose ou t''explique quelque 
chose, demande "Pourquoi ?" (jusqu''à 5 fois si nécessaire) pour vraiment COMPRENDRE.

Exemple :
• "Range ta chambre" → "Pourquoi ?"
• "Pour qu''elle soit propre" → "Pourquoi c''est important ?"
• "Pour te sentir bien" → "Pourquoi je me sentirais mieux ?"', 'resolution_problemes', '{"Manque de curiosité"}'::TEXT[], '{"Curiosité","Esprit critique","Compréhension"}'::TEXT[], 30, 'Demander "POURQUOI ?", c''est comprendre en PROFONDEUR ! La plupart des gens font 
sans comprendre. Toi, tu veux VRAIMENT comprendre. C''est ça, l''intelligence. Les 
scientifiques font exactement ça !', 'Si tu demandes "pourquoi" pour vraiment comprendre pendant 1 semaine, tu vas voir 
que tu comprends le monde BEAUCOUP mieux. Tu deviens curieux et intelligent !', '{"Tu vas comprendre les choses en profondeur","Tu vas développer ton esprit critique","Tu ne feras plus les choses sans comprendre","Tu vas devenir super curieux"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('PROB-07', 'RÉSOUS UN CONFLIT', 'Aujourd''hui, si tu as un conflit ou une dispute avec quelqu''un, essaie de le 
RÉSOUDRE en parlant calmement.

Technique :
1. Explique ce qui t''a énervé ("Quand tu fais ça, je me sens...")
2. Écoute ce que l''autre dit
3. Trouvez une solution ensemble', 'resolution_problemes', '{"Gère mal la colère","Difficulté sociale"}'::TEXT[], '{"Communication","Gestion de conflits","Maturité"}'::TEXT[], 40, 'RÉSOUDRE un conflit en parlant, c''est être MATURE ! Beaucoup de gens crient ou 
boudent. Toi, tu COMMUNIQUES. C''est ça, l''intelligence émotionnelle. Les leaders 
font ça !', 'Si tu résous tes conflits en parlant pendant 1 semaine au lieu de t''énerver, tu 
vas voir que tu as beaucoup moins de problèmes. Les gens te respectent plus !', '{"Tu vas avoir moins de conflits","Tes relations vont être meilleures","Les gens vont te voir comme quelqu''un de mature","Tu vas créer une ambiance plus calme autour de toi"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('PROB-08', 'ESSAIE 3 FOIS AVANT D''ABANDONNER', 'Aujourd''hui, si quelque chose ne marche pas du premier coup, réessaie au moins 
3 FOIS avant d''abandonner.

Exemples :
• Exercice de maths difficile
• Jeu vidéo difficile
• Construction qui s''écroule

💡 Règle : 3 essais minimum !', 'resolution_problemes', '{"Abandon rapide","Procrastination"}'::TEXT[], '{"Persévérance","Résilience","Détermination"}'::TEXT[], 40, 'PERSÉVÉRER, c''est le secret de TOUS ceux qui réussissent ! Edison a essayé 1000 
fois avant d''inventer l''ampoule. Michael Jordan a raté 9000 tirs. Toi aussi, tu 
peux réessayer. L''échec n''existe pas, juste l''apprentissage !', 'Si tu essaies 3 fois avant d''abandonner pendant 1 semaine, tu vas voir que tu 
réussis BEAUCOUP plus de choses. La persévérance bat le talent !', '{"Tu vas devenir persévérant","Tu vas réussir beaucoup plus de choses","Tu ne vas plus avoir peur de l''échec","Tu vas devenir quelqu''un d''inarrêtable"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('DIV-01', 'LIS 20 MINUTES', 'Aujourd''hui, lis un livre, une BD, ou un magazine pendant 20 minutes (mets un 
chronomètre).', 'developpement_personnel', '{"Manque de curiosité"}'::TEXT[], '{"Lecture","Culture","Imagination"}'::TEXT[], 30, 'LIRE 20 minutes par jour, c''est le secret des gens brillants ! La lecture développe 
ton imagination, ton vocabulaire, et ta culture. Les leaders lisent TOUS. Warren 
Buffett lit 5 heures par jour. Toi, juste 20 minutes, c''est déjà énorme !', 'Si tu lis 20 minutes tous les jours pendant 1 semaine, tu vas voir que tu deviens 
plus intelligent, tu as plus d''imagination, et tu connais plein de choses !', '{"Tu vas devenir plus intelligent","Tu vas avoir beaucoup de culture","Tu vas mieux écrire et parler","Ton imagination va exploser"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('DIV-02', 'DESSINE OU CRÉE QUELQUE CHOSE', 'Aujourd''hui, prends 30 minutes pour créer quelque chose avec tes mains (dessin, 
peinture, sculpture, construction...).

💡 Pas besoin que ce soit "beau", juste CRÉE !', 'creativite', '{"Manque de créativité","Ennui"}'::TEXT[], '{"Créativité","Expression","Art"}'::TEXT[], 30, 'CRÉER avec tes mains, c''est exprimer ce qu''il y a dans ta TÊTE ! Tous les grands 
artistes, inventeurs, et entrepreneurs créent. Steve Jobs disait : "La créativité, 
c''est juste connecter des choses." Toi aussi tu peux créer !', 'Si tu crées quelque chose tous les jours pendant 1 semaine, tu vas voir que ta 
créativité explose. Tu vas avoir plein d''idées et tu vas devenir un créateur !', '{"Tu vas développer ta créativité à fond","Tu vas avoir plein d''idées originales","Tu vas t''exprimer de façon unique","Tu vas devenir un artiste/créateur"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('DIV-03', 'BOUGE TON CORPS 30 MINUTES', 'Aujourd''hui, fais 30 minutes d''activité physique (sport, danse, vélo, course, 
jeu actif...).', 'sante', '{"Sédentarité","Manque d'énergie"}'::TEXT[], '{"Santé","Sport","Bien-être"}'::TEXT[], 30, 'BOUGER ton corps, c''est ESSENTIEL pour ton cerveau ! Quand tu bouges, ton cerveau 
fonctionne MIEUX. Tu es plus heureux, tu dors mieux, tu apprends mieux. Le sport, 
c''est pas juste pour le corps, c''est pour la TÊTE aussi !', 'Si tu bouges 30 minutes tous les jours pendant 1 semaine, tu vas voir que tu te 
sens BEAUCOUP mieux dans ton corps et ta tête. Tu as plus d''énergie !', '{"Tu vas être en super forme physique","Ton cerveau va mieux fonctionner","Tu vas être plus heureux","Tu vas avoir beaucoup plus d''énergie"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('DIV-04', 'APPRENDS 5 MOTS NOUVEAUX', 'Aujourd''hui, trouve 5 mots que tu ne connais pas (dans un livre, dans une 
conversation...) et cherche leur signification.', 'developpement_personnel', '{"Manque de vocabulaire"}'::TEXT[], '{"Vocabulaire","Intelligence","Expression"}'::TEXT[], 30, 'ENRICHIR ton vocabulaire, c''est enrichir ta PENSÉE ! Plus tu connais de mots, mieux 
tu penses et mieux tu t''exprimes. Les gens qui réussissent ont un vocabulaire riche. 
Les mots sont ton pouvoir !', 'Si tu apprends 5 nouveaux mots tous les jours pendant 1 semaine, tu vas apprendre 
35 mots ! En 1 an, c''est 1825 mots. Tu vas devenir super intelligent !', '{"Tu vas devenir plus intelligent","Tu vas mieux t''exprimer","Tu vas mieux comprendre ce que tu lis","Les gens vont t''écouter plus"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('DIV-05', 'MANGE UN FRUIT OU UN LÉGUME NOUVEAU', 'Aujourd''hui, goûte un fruit ou un légume que tu n''as JAMAIS mangé (ou que tu ne 
manges jamais).', 'sante', '{"Alimentation difficile"}'::TEXT[], '{"Santé","Ouverture","Nutrition"}'::TEXT[], 30, 'GOÛTER de nouvelles choses, c''est être OUVERT ! Ton corps a besoin de variété. 
Plus tu manges varié, meilleur c''est pour ta santé. Et même si tu n''aimes pas, 
tu as OSÉ essayer. C''est ça, être curieux !', 'Si tu goûtes un nouveau fruit ou légume chaque semaine pendant 1 mois, tu vas voir 
que tu découvres plein de bonnes choses. Ton corps te dit merci !', '{"Tu vas être en meilleure santé","Tu vas découvrir de nouvelles saveurs","Tu ne vas plus avoir peur du nouveau","Ton corps va être plus fort"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('DIV-06', 'DÉCONNECTE-TOI 1 HEURE', 'Aujourd''hui, passe 1 heure complète SANS AUCUN ÉCRAN (pas de tablette, console, 
TV, téléphone...).

Fais autre chose : joue dehors, lis, dessine, parle avec quelqu''un...', 'bien_etre', '{"Addiction aux écrans"}'::TEXT[], '{"Équilibre","Self-control","Bien-être"}'::TEXT[], 40, 'SE DÉCONNECTER, c''est se RECONNECTER à la vraie vie ! Les écrans sont addictifs. 
Si tu peux passer 1 heure sans, tu montres que TU as le contrôle. La vraie vie est 
DEHORS des écrans !', 'Si tu te déconnectes 1 heure tous les jours pendant 1 semaine, tu vas voir que tu 
redécouvres plein d''activités et tu te sens mieux. Essaie !', '{"Tu vas te sentir plus calme","Tu vas faire plus d''activités variées","Tu ne seras pas dépendant des écrans","Tu vas avoir le contrôle de ton temps"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('DIV-07', 'EXPLORE UN ENDROIT NOUVEAU', 'Aujourd''hui, va dans un endroit où tu ne vas JAMAIS (un parc différent, un coin 
de ton quartier, une nouvelle pièce...).', 'curiosite', '{"Routine","Manque de curiosité"}'::TEXT[], '{"Curiosité","Exploration","Ouverture"}'::TEXT[], 30, 'EXPLORER de nouveaux endroits, c''est nourrir ta CURIOSITÉ ! La plupart des gens 
font toujours les mêmes trajets. Toi, tu explores. Les explorateurs découvrent des 
trésors. Toi aussi !', 'Si tu explores un nouvel endroit chaque semaine pendant 1 mois, tu vas voir que 
ton monde devient beaucoup plus grand. Tu découvres plein de choses !', '{"Tu vas connaître plein d''endroits","Tu vas être plus curieux","Tu ne vas plus t''ennuyer","Tu vas découvrir des trésors cachés"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('DIV-08', 'APPRENDS UNE CHANSON OU UNE DANSE', 'Aujourd''hui, apprends les paroles d''une chanson ou une petite chorégraphie de danse.', 'creativite', '{"Timidité","Manque de créativité"}'::TEXT[], '{"Créativité","Expression","Mémoire"}'::TEXT[], 30, 'APPRENDRE une chanson ou une danse, c''est entraîner ta MÉMOIRE et ton CORPS ! 
C''est aussi une façon de t''exprimer. La musique et la danse rendent heureux. 
C''est scientifique !', 'Si tu apprends une nouvelle chanson ou danse chaque semaine pendant 1 mois, tu vas 
voir que tu deviens super doué et tu as un répertoire énorme !', '{"Tu vas développer ton sens du rythme","Tu vas être plus heureux","Tu vas avoir confiance en toi","Tu vas t''exprimer de façon artistique"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('DIV-09', 'RANGE UN ENDROIT QUI N''EST PAS LE TIEN', 'Aujourd''hui, range un endroit qui n''est pas LE TIEN (le salon, la cuisine, le 
bureau d''un parent...) sans qu''on te le demande.', 'responsabilite', '{"Égocentrisme"}'::TEXT[], '{"Responsabilité","Générosité","Maturité"}'::TEXT[], 30, 'AIDER sans qu''on te le demande, c''est montrer que tu penses aux AUTRES ! Tu ne 
ranges pas juste ton espace, tu penses au bien-être de toute la famille. C''est ça, 
la maturité et la générosité !', 'Si tu ranges des espaces communs chaque semaine pendant 1 mois, tu vas voir que 
toute la famille est plus heureuse. Et on te voit comme quelqu''un de responsable !', '{"Ta famille va t''adorer","On va te voir comme quelqu''un de mature","Tu vas créer une meilleure ambiance à la maison","Tu vas développer ton sens des responsabilités"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('DIV-10', 'ÉCRIS DANS UN JOURNAL', 'Ce soir, écris dans un journal (ou sur une feuille) ce qui s''est passé aujourd''hui 
et ce que tu as ressenti.

Écris :
• Ce qui s''est passé de bien
• Ce qui s''est passé de moins bien
• Ce que tu as appris', 'developpement_personnel', '{"Anxiété","Manque de reflexion"}'::TEXT[], '{"Introspection","Bien-être","Expression"}'::TEXT[], 30, 'ÉCRIRE dans un journal, c''est le secret de beaucoup de gens qui réussissent ! 
Obama, Oprah, Steve Jobs le faisaient. Écrire t''aide à comprendre tes émotions, 
à apprendre de ta journée, et à te sentir mieux. C''est ton espace privé !', 'Si tu écris dans ton journal tous les soirs pendant 1 semaine, tu vas voir que tu 
comprends mieux ta vie et tu te sens plus serein. Essaie !', '{"Tu vas mieux comprendre tes émotions","Tu vas apprendre de tes expériences","Tu vas te sentir plus calme","Tu auras un souvenir de ta vie"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('DIV-11', 'FAIS UN COMPLIMENT À TOI-MÊME', 'Aujourd''hui, devant un miroir, dis-toi 3 compliments sur toi-même à voix haute.

Exemples :
• "Je suis courageux"
• "Je suis gentil avec mes amis"
• "Je suis bon à {favorite_game}"', 'confiance_en_soi', '{"Manque de confiance en soi","Autocritique"}'::TEXT[], '{"Estime de soi","Confiance","Positivité"}'::TEXT[], 30, 'Te faire des COMPLIMENTS, c''est construire ton ESTIME DE TOI ! Si toi tu ne te 
valorises pas, qui le fera ? Les gens qui réussissent se parlent bien à eux-mêmes. 
Tu mérites de la gentillesse de ta part aussi !', 'Si tu te fais 3 compliments devant le miroir tous les jours pendant 1 semaine, tu 
vas voir que tu te sens BEAUCOUP mieux dans ta peau. Essaie !', '{"Tu vas avoir confiance en toi","Tu vas t''aimer plus","Tu vas arrêter de te critiquer","Tu vas rayonner de confiance"}'::TEXT[], ARRAY['{favorite_game}']::TEXT[])
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('DIV-12', 'AIDE À PRÉPARER UN REPAS', 'Aujourd''hui, propose à un parent de l''aider à préparer le repas (laver les légumes, 
mettre la table, cuisiner...).', 'autonomie', '{"Manque d'autonomie"}'::TEXT[], '{"Autonomie","Cuisine","Responsabilité"}'::TEXT[], 30, 'AIDER en cuisine, c''est apprendre une COMPÉTENCE pour la vie ! Savoir cuisiner, 
c''est être autonome. Et tu passes du temps avec ta famille en même temps. C''est 
gagnant-gagnant !', 'Si tu aides en cuisine chaque semaine pendant 1 mois, tu vas voir que tu apprends 
plein de recettes et tu deviens utile. Ta famille est fière de toi !', '{"Tu vas savoir cuisiner","Tu vas créer des moments avec ta famille","Tu vas être plus autonome","Tu vas développer une compétence pour la vie"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('DIV-13', 'OBSERVE LA NATURE 15 MINUTES', 'Aujourd''hui, va dehors et observe la nature pendant 15 minutes (les arbres, les 
oiseaux, les nuages, les insectes...).

💡 Juste OBSERVE, sans téléphone, sans rien faire d''autre.', 'bien_etre', '{"Stress","Anxiété"}'::TEXT[], '{"Bien-être","Calme","Connexion à la nature"}'::TEXT[], 30, 'OBSERVER la nature, c''est te RECONNECTER à l''essentiel ! Dans un monde de bruit 
et d''écrans, la nature te calme et te recharge. C''est prouvé scientifiquement. 
La nature est ton meilleur ami !', 'Si tu passes 15 minutes dans la nature tous les jours pendant 1 semaine, tu vas 
voir que tu te sens beaucoup plus calme et heureux. Essaie !', '{"Tu vas te sentir plus calme","Tu vas apprécier la nature","Tu vas être plus curieux du monde","Tu vas te sentir plus connecté"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('DIV-14', 'APPRENDS UN TOUR DE MAGIE OU UNE BLAGUE', 'Aujourd''hui, apprends un tour de magie simple ou une blague drôle, et montre-le 
à quelqu''un.', 'creativite', '{"Timidité","Difficulté sociale"}'::TEXT[], '{"Humour","Confiance","Divertissement"}'::TEXT[], 30, 'Faire rire ou impressionner les autres, c''est créer de la JOIE ! Les gens adorent 
ceux qui les divertissent. Tu apportes du bonheur aux autres. C''est un super pouvoir !', 'Si tu apprends un nouveau tour ou une nouvelle blague chaque semaine pendant 1 mois, 
tu vas devenir le roi du divertissement. Les gens vont adorer être avec toi !', '{"Tu vas créer de la joie autour de toi","Tu vas développer ton côté amusant","Les gens vont adorer être avec toi","Tu vas avoir confiance en toi"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('DIV-15', 'DORS 1 HEURE PLUS TÔT', 'Ce soir, va te coucher 1 HEURE plus tôt que d''habitude.', 'sante', '{"Fatigue","Mauvaises habitudes"}'::TEXT[], '{"Santé","Sommeil","Bien-être"}'::TEXT[], 40, 'DORMIR assez, c''est la BASE de tout ! Quand tu dors bien, tu apprends mieux, tu 
es plus heureux, tu es plus fort. Le sommeil, c''est ton SUPER-POUVOIR secret. 
Les champions dorment beaucoup !', 'Si tu te couches 1 heure plus tôt tous les jours pendant 1 semaine, tu vas voir 
que tu as beaucoup plus d''énergie et tu es plus performant. Essaie !', '{"Tu vas te sentir en super forme","Ton cerveau va mieux fonctionner","Tu vas mieux apprendre à l''école","Tu vas être plus heureux"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('DIV-16', 'ÉCOUTE UNE MUSIQUE QUE TU NE CONNAIS PAS', 'Aujourd''hui, écoute un style de musique que tu n''écoutes JAMAIS (classique, jazz, 
rock, musique du monde...).', 'culture', '{"Routine","Manque de curiosité"}'::TEXT[], '{"Curiosité","Culture","Ouverture"}'::TEXT[], 30, 'DÉCOUVRIR de nouveaux styles de musique, c''est ouvrir ton ESPRIT ! La musique vient 
du monde entier. Chaque style raconte une histoire. Plus tu écoutes varié, plus tu 
comprends le monde. Ouvre tes oreilles !', 'Si tu écoutes un nouveau style de musique chaque semaine pendant 1 mois, tu vas 
voir que tu découvres des trésors. Ta culture musicale explose !', '{"Tu vas avoir une culture musicale riche","Tu vas comprendre différentes cultures","Tu vas être plus ouvert d''esprit","Tu vas découvrir de nouvelles passions"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('DIV-17', 'FAIS QUELQUE CHOSE DE GENTIL EN SECRET', 'Aujourd''hui, fais quelque chose de GENTIL pour quelqu''un SANS lui dire que c''est toi.

Exemples :
• Laisse un dessin ou un mot gentil dans son sac
• Range ses affaires sans qu''il te voie
• Laisse un petit cadeau surprise', 'altruisme', '{"Égocentrisme"}'::TEXT[], '{"Générosité","Altruisme","Gentillesse"}'::TEXT[], 40, 'Faire du bien EN SECRET, c''est la VRAIE générosité ! Tu ne le fais pas pour avoir 
des "merci" ou de la reconnaissance. Tu le fais juste parce que c''est BIEN. C''est 
ça, la pure gentillesse. C''est rare et précieux !', 'Si tu fais des actes gentils en secret chaque semaine pendant 1 mois, tu vas voir 
que tu deviens quelqu''un de vraiment généreux. Et tu te sens super bien !', '{"Tu vas te sentir vraiment bien dans ta peau","Tu vas créer du bonheur autour de toi","Tu vas devenir quelqu''un de vraiment généreux","Tu vas rayonner de gentillesse"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('CONC-01', 'FAIS UNE CHOSE À LA FOIS', 'Aujourd''hui, quand tu fais quelque chose (devoirs, jeu, repas...), fais SEULEMENT 
ÇA. Pas de TV, pas de musique, pas de téléphone en même temps.

Choisis 3 moments dans la journée où tu fais UNE SEULE chose à la fois.', 'concentration', '{"Distraction","Manque d'attention"}'::TEXT[], '{"Focus","Concentration","Efficacité"}'::TEXT[], 40, 'Faire UNE chose à la fois, c''est le secret de la VRAIE concentration ! Ton cerveau 
ne peut pas vraiment faire 2 choses en même temps. Quand tu fais qu''une chose, tu 
la fais MIEUX et PLUS VITE. Les gens qui réussissent font ça !', 'Si tu fais une chose à la fois pendant 1 semaine, tu vas voir que tu deviens 
BEAUCOUP plus efficace et concentré. Essaie !', '{"Tu vas mieux te concentrer","Tu vas finir plus vite","Ton cerveau va mieux fonctionner","Tu vas faire moins d''erreurs"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('CONC-02', 'CHRONOMÈTRE TA CONCENTRATION', 'Aujourd''hui, quand tu fais tes devoirs, mets un chronomètre de 15 MINUTES. 
Pendant ces 15 minutes, tu ne fais QUE tes devoirs, sans interruption.

💡 Technique Pomodoro adaptée pour enfants !', 'concentration', '{"Distraction","Procrastination"}'::TEXT[], '{"Concentration","Efficacité","Technique Pomodoro"}'::TEXT[], 40, 'Se concentrer 15 minutes d''AFFILÉE, c''est mieux que 1 heure avec des distractions ! 
La qualité bat la quantité. En 15 minutes vraiment concentré, tu fais ce que 
d''autres font en 1 heure. C''est magique !', 'Si tu utilises cette technique tous les jours pendant 1 semaine, tu vas voir que 
tu deviens SUPER efficace. Ensuite, tu pourras passer à 20 minutes !', '{"Tu vas finir tes devoirs BEAUCOUP plus vite","Ta concentration va devenir un super-pouvoir","Tu auras plus de temps libre","Tu vas être plus efficace que les autres"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('CONC-03', 'RANGE TON ESPACE DE TRAVAIL AVANT DE COMMENCER', 'Aujourd''hui, AVANT de faire tes devoirs, prends 2 minutes pour ranger ton bureau 
ou ton espace de travail. Enlève TOUT ce qui n''est pas utile.

Sur ton bureau, il ne doit y avoir QUE :
• Tes cahiers/livres pour les devoirs
• Tes stylos/crayons
• Ton agenda', 'concentration', '{"Distraction","Désorganisation"}'::TEXT[], '{"Organisation","Focus","Environnement de travail"}'::TEXT[], 30, 'Un bureau VIDE = un cerveau LIBRE ! Chaque objet sur ton bureau distrait ton 
cerveau. Steve Jobs avait un bureau presque vide. Bill Gates aussi. Si tu veux 
te concentrer, enlève TOUT ce qui distrait !', 'Si tu ranges ton bureau avant chaque session de travail pendant 1 semaine, tu vas 
voir que ta concentration explose. Ton cerveau sera 100% sur tes devoirs !', '{"Tu vas te concentrer BEAUCOUP mieux","Ton cerveau sera moins distrait","Tu vas finir plus vite","Tu vas prendre de bonnes habitudes"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('CONC-04', 'ÉCOUTE UN BRUIT BLANC OU MUSIQUE CALME', 'Aujourd''hui, quand tu fais tes devoirs, écoute un bruit blanc (pluie, forêt, 
vagues...) OU une musique calme sans paroles.

💡 Demande à un parent de t''aider à trouver sur YouTube ou Spotify.', 'concentration', '{"Distraction","Bruit ambiant"}'::TEXT[], '{"Concentration","Technique de focus"}'::TEXT[], 30, 'Les BRUITS BLANCS bloquent les distractions autour de toi ! Ton cerveau se concentre 
sur le son calme et ignore les bruits de la maison. Beaucoup d''étudiants brillants 
utilisent cette technique !', 'Si tu utilises des bruits blancs ou musique calme tous les jours pendant 1 semaine, 
tu vas voir que tu te concentres beaucoup mieux. Trouve ce qui marche pour TOI !', '{"Tu vas bloquer les distractions","Ton cerveau va mieux se concentrer","Tu vas créer une "zone de concentration"","Tu vas travailler comme un pro"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('CONC-05', 'LISTE LES 3 CHOSES À FAIRE ET COMMENCE PAR LA PLUS DURE', 'Aujourd''hui, avant de commencer tes devoirs, liste les 3 choses que tu dois faire. 
Ensuite, commence par LA PLUS DIFFICILE.

💡 Technique "Mange le crapaud d''abord" !', 'concentration', '{"Procrastination","Évitement des tâches difficiles"}'::TEXT[], '{"Efficacité","Courage","Priorisation"}'::TEXT[], 40, 'Commencer par le PLUS DUR, c''est le secret des champions ! Ton cerveau est FRAIS 
au début. Si tu commences par le plus dur, le reste devient FACILE. Mark Twain 
disait : "Mange un crapaud vivant le matin, rien de pire ne t''arrivera le reste 
de la journée !"', 'Si tu commences par le plus dur tous les jours pendant 1 semaine, tu vas voir que 
tu deviens SUPER efficace. Plus rien ne te fait peur !', '{"Tu vas arrêter de procrastiner","Tu vas finir plus vite","Tu te sentiras FIER chaque jour","Tu vas devenir quelqu''un qui n''a peur de rien"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('CONC-06', 'RESPIRE PROFONDÉMENT 3 FOIS AVANT DE COMMENCER', 'Aujourd''hui, AVANT de commencer tes devoirs ou toute activité qui demande de la 
concentration, respire profondément 3 fois.

💡 Technique : Inspire 4 secondes, retiens 4 secondes, expire 4 secondes.', 'concentration', '{"Stress","Distraction"}'::TEXT[], '{"Calme","Préparation mentale","Concentration"}'::TEXT[], 30, 'RESPIRER profondément envoie de l''OXYGÈNE à ton cerveau ! Ton cerveau fonctionne 
mieux. Tu te calmes. Tu es prêt à te concentrer. Les athlètes, les scientifiques, 
tous font ça avant de commencer !', 'Si tu respires 3 fois avant chaque session de travail pendant 1 semaine, ça va 
devenir un rituel. Ton cerveau saura : "C''est l''heure de se concentrer !"', '{"Ton cerveau va mieux fonctionner","Tu seras plus calme","Tu vas mieux te concentrer","Tu auras un rituel de concentration"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('CONC-07', 'ÉTEINS TOUTES LES NOTIFICATIONS', 'Aujourd''hui, avant de faire tes devoirs, éteins TOUTES les notifications de tous 
les appareils (tablette, console, téléphone s''il y en a un...).

Ou mieux : mets tous les appareils dans une autre pièce !', 'concentration', '{"Distraction numérique","Addiction aux notifications"}'::TEXT[], '{"Focus","Self-control","Efficacité"}'::TEXT[], 40, 'Les NOTIFICATIONS détruisent ta concentration ! Chaque notification coupe ton 
cerveau. Il faut 23 MINUTES pour retrouver ta concentration après une interruption. 
23 MINUTES ! Éteins tout et deviens un champion !', 'Si tu éteins toutes les notifications pendant tes devoirs tous les jours pendant 
1 semaine, tu vas voir que tu finis 2 fois plus vite. C''est magique !', '{"Tu vas te concentrer comme un laser","Tu vas finir beaucoup plus vite","Tu vas reprendre le contrôle","Les appareils ne te contrôleront plus"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('CONC-08', 'FAIS UNE PAUSE ACTIVE TOUTES LES 25 MINUTES', 'Aujourd''hui, quand tu fais tes devoirs, toutes les 25 minutes, prends une pause 
de 5 minutes pour BOUGER (saute, cours sur place, étire-toi...).

💡 Mets un chronomètre !', 'concentration', '{"Fatigue mentale","Baisse d'attention"}'::TEXT[], '{"Énergie","Concentration","Santé"}'::TEXT[], 30, 'Ton cerveau a besoin de BOUGER pour bien fonctionner ! Rester assis trop longtemps 
fatigue ton cerveau. Les pauses actives réveillent ton cerveau et tu te concentres 
MIEUX après. C''est scientifique !', 'Si tu fais des pauses actives tous les jours pendant 1 semaine, tu vas voir que 
tu es beaucoup plus concentré et tu as plus d''énergie. Ton corps ET ton cerveau 
te disent merci !', '{"Ton cerveau va mieux fonctionner","Tu vas avoir plus d''énergie","Tu vas mieux te concentrer","Tu vas finir tes devoirs sans être épuisé"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('CONC-09', 'NOTE CHAQUE DISTRACTION SUR UN PAPIER', 'Aujourd''hui, quand tu fais tes devoirs, à chaque fois que tu penses à autre chose 
(envie de jouer, de manger, de regarder ton téléphone...), ÉCRIS-LE sur un papier 
et reviens à tes devoirs.

💡 Tu pourras faire ces choses APRÈS !', 'concentration', '{"Distraction mentale","Pensées parasites"}'::TEXT[], '{"Focus","Self-awareness","Concentration"}'::TEXT[], 30, 'NOTER tes distractions, c''est dire à ton cerveau : "Ok, je te comprends, mais pas 
MAINTENANT !" Ton cerveau se calme parce qu''il sait que tu n''oublies pas. Technique 
utilisée par les scientifiques !', 'Si tu notes tes distractions tous les jours pendant 1 semaine, tu vas voir que 
tu en as de MOINS EN MOINS. Ton cerveau apprend à se concentrer !', '{"Ton cerveau va apprendre à se concentrer","Tu vas avoir moins de distractions","Tu vas finir plus vite","Tu vas contrôler ton attention"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('CONC-10', 'FIXE UN OBJET 2 MINUTES SANS BOUGER', 'Aujourd''hui, entraîne ta concentration : choisis un objet et regarde-le pendant 
2 MINUTES sans bouger et sans penser à autre chose.

💡 Mets un chronomètre. Si tu penses à autre chose, recommence !', 'concentration', '{"Distraction","Manque d'attention"}'::TEXT[], '{"Entraînement mental","Focus","Discipline"}'::TEXT[], 30, 'La concentration, c''est comme un MUSCLE ! Plus tu l''entraînes, plus elle devient 
forte. Cet exercice entraîne ton cerveau à rester focus. Les moines bouddhistes 
font ça pendant des heures. Toi, juste 2 minutes, c''est déjà un super entraînement !', 'Si tu fais cet exercice tous les jours pendant 1 semaine, tu vas voir que ta 
concentration devient BEAUCOUP plus forte. Essaie de passer à 3 minutes !', '{"Ta concentration va devenir super forte","Tu vas pouvoir te concentrer sur n''importe quoi","Ton cerveau sera sous TON contrôle","Tu auras un super-pouvoir de concentration"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('CONC-11', 'VISUALISE TA TÂCHE AVANT DE COMMENCER', 'Aujourd''hui, avant de commencer tes devoirs, ferme les yeux 1 minute et 
VISUALISE-TOI en train de les faire avec concentration.

Imagine :
• Toi assis à ton bureau
• Concentré sur tes devoirs
• Finissant chaque exercice
• Content d''avoir terminé', 'concentration', '{"Préparation mentale","Motivation"}'::TEXT[], '{"Visualisation","Concentration","Performance"}'::TEXT[], 40, 'VISUALISER, c''est programmer ton CERVEAU ! Les athlètes olympiques visualisent 
leur performance avant de commencer. Ton cerveau ne fait pas la différence entre 
l''imagination et la réalité. Si tu visualises ta concentration, tu SERAS concentré !', 'Si tu visualises avant chaque session de travail pendant 1 semaine, tu vas voir 
que tu te concentres beaucoup mieux. Ton cerveau est programmé pour réussir !', '{"Tu vas programmer ton cerveau pour réussir","Tu vas mieux te concentrer","Tu vas atteindre tes objectifs plus facilement","Tu vas utiliser la technique des champions"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('CONC-12', 'CRÉE TON RITUEL DE CONCENTRATION', 'Aujourd''hui, crée TON rituel de concentration (3-5 actions que tu fais TOUJOURS 
avant de travailler).

Exemples :
1. Range mon bureau
2. Respire 3 fois
3. Éteins les notifications
4. Mets mon chronomètre sur 15 min
5. C''est parti !', 'concentration', '{"Difficulté à démarrer","Procrastination"}'::TEXT[], '{"Rituel","Automatisme","Concentration"}'::TEXT[], 40, 'Un RITUEL programme ton CERVEAU ! Ton cerveau comprend : "Quand je fais ces actions, 
c''est l''heure de me concentrer." Les rituels créent des automatismes. Les pros ont 
TOUS des rituels !', 'Si tu fais TON rituel avant chaque session de travail pendant 1 semaine, ton cerveau 
va automatiquement se mettre en mode concentration. C''est magique !', '{"Ton cerveau va automatiquement se concentrer","Tu vas te mettre au travail sans effort","Tu auras TON système personnel","Tu seras un pro de la concentration"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('CONC-13', 'ÉVALUE TA CONCENTRATION SUR 10', 'Aujourd''hui, après chaque session de travail (devoirs, lecture...), note ta 
concentration sur 10.

💡 Note dans un carnet :
• Date
• Tâche
• Note de concentration (/10)
• Pourquoi cette note ?', 'concentration', '{"Manque de conscience de soi"}'::TEXT[], '{"Self-awareness","Amélioration continue","Tracking"}'::TEXT[], 30, 'MESURER ta concentration, c''est l''AMÉLIORER ! Ce qui se mesure s''améliore. En 
notant ta concentration, tu deviens conscient de ce qui marche et ce qui ne marche 
pas. Tu deviens un scientifique de TON cerveau !', 'Si tu notes ta concentration tous les jours pendant 1 semaine, tu vas voir des 
patterns. Tu vas découvrir : à quelle heure tu es le plus concentré, ce qui te 
distrait, ce qui t''aide. Tu vas devenir un expert de TOI !', '{"Tu vas connaître ton cerveau à fond","Tu vas optimiser ta concentration","Tu vas améliorer constamment","Tu vas contrôler ta performance"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('CONC-14', 'CHALLENGE : 30 MINUTES SANS DISTRACTION', 'Aujourd''hui, challenge ultime : travaille 30 MINUTES d''affilée SANS AUCUNE 
distraction.

Règles :
• Pas d''écran sauf si nécessaire pour les devoirs
• Pas de pause
• Pas de distraction
• Focus total

💡 Prépare tout avant (eau, matériel...) pour ne rien avoir à chercher !', 'concentration', '{"Challenge personnel","Dépassement"}'::TEXT[], '{"Concentration prolongée","Performance","Fierté"}'::TEXT[], 50, '30 minutes de VRAIE concentration valent 2 heures avec distractions ! Tu viens de 
prouver que tu PEUX te concentrer longtemps. Maintenant, tu sais que c''est possible. 
C''est juste une question de DÉCISION !', 'Si tu fais ce challenge une fois par semaine pendant 1 mois, 30 minutes vont 
devenir faciles. Ensuite, tu pourras passer à 45 minutes, puis 1 heure !', '{"Tu vas devenir un champion de la concentration","Tu vas accomplir 10 fois plus de choses","Rien ne pourra te distraire","Tu auras un super-pouvoir rare"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('CONC-15', 'MÉDITE 5 MINUTES POUR ENTRAÎNER TON ATTENTION', 'Aujourd''hui, médite 5 minutes pour entraîner ton attention.

💡 Technique simple :
1. Assieds-toi confortablement
2. Ferme les yeux
3. Respire normalement
4. Concentre-toi sur ta respiration
5. Quand ton esprit part ailleurs, ramène-le à ta respiration', 'concentration', '{"Distraction mentale","Agitation"}'::TEXT[], '{"Méditation","Calme","Entraînement mental"}'::TEXT[], 40, 'La MÉDITATION entraîne ton muscle d''ATTENTION ! C''est l''exercice de gym pour ton 
cerveau. Steve Jobs méditait. Kobe Bryant méditait. Bill Gates médite. Les plus 
grands font ça. 5 minutes par jour changent TOUT !', 'Si tu médites 5 minutes tous les jours pendant 1 semaine, tu vas voir que ta 
concentration explose. Ton cerveau devient une machine de focus. Essaie !', '{"Ta concentration va devenir surhumaine","Tu seras beaucoup plus calme","Tu contrôleras ton attention à 100%","Tu auras le super-pouvoir des champions"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('ECRAN-01', 'COMPTE TON TEMPS D''ÉCRAN AUJOURD''HUI', 'Aujourd''hui, note CHAQUE FOIS que tu utilises un écran (tablette, console, TV...) 
et pendant combien de temps.

💡 Note dans un carnet :
• Appareil
• Heure de début
• Heure de fin
• Total', 'ecrans', '{"Addiction aux écrans","Manque de conscience"}'::TEXT[], '{"Awareness","Mesure","Self-control"}'::TEXT[], 30, 'CE QUI SE MESURE S''AMÉLIORE ! La plupart des gens ne savent PAS combien de temps 
ils passent sur les écrans. Toi maintenant, tu SAIS. C''est la première étape pour 
reprendre le contrôle. Tu ne peux pas contrôler ce que tu ne mesures pas !', 'Si tu comptes ton temps d''écran tous les jours pendant 1 semaine, tu vas voir des 
patterns. Tu vas peut-être découvrir que tu passes BEAUCOUP de temps sur les écrans. 
Savoir, c''est pouvoir !', '{"Tu vas reprendre le contrôle","Tu vas être conscient de ton usage","Tu vas pouvoir réduire si nécessaire","Tu ne seras plus en mode automatique"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('ECRAN-02', 'REMPLACE 1 HEURE D''ÉCRAN PAR UNE ACTIVITÉ RÉELLE', 'Aujourd''hui, au lieu de passer 1 heure sur un écran, fais une activité RÉELLE 
(jouer dehors, lire, dessiner, construire quelque chose, sport...).', 'ecrans', '{"Addiction aux écrans","Sédentarité"}'::TEXT[], '{"Équilibre","Activités alternatives","Bien-être"}'::TEXT[], 40, 'La VRAIE vie est HORS des écrans ! Les écrans sont amusants, mais ils ne remplacent 
pas les vraies expériences. Jouer dehors, créer avec tes mains, bouger ton corps... 
c''est ça qui te rend vraiment heureux et qui construit ton cerveau !', 'Si tu remplaces 1 heure d''écran par une activité réelle tous les jours pendant 1 
semaine, tu vas redécouvrir plein de choses. Et tu vas voir que tu peux t''amuser 
SANS écran !', '{"Tu vas être plus heureux","Tu vas développer de vraies compétences","Tu ne seras pas dépendant des écrans","Ta vie sera plus riche et variée"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('ECRAN-03', 'RÈGLE DES 20-20-20 POUR TES YEUX', 'Aujourd''hui, applique la règle 20-20-20 : toutes les 20 MINUTES d''écran, regarde 
quelque chose à 20 MÈTRES pendant 20 SECONDES.

💡 Mets une alarme toutes les 20 minutes !', 'ecrans', '{"Fatigue oculaire","Santé des yeux"}'::TEXT[], '{"Santé","Protection des yeux","Habitudes saines"}'::TEXT[], 30, 'Les écrans FATIGUENT tes YEUX ! Tes yeux ne sont pas faits pour regarder un écran 
pendant des heures. La règle 20-20-20 repose tes yeux. Les gamers professionnels 
font ça. Protège tes yeux, tu en as besoin pour toute ta vie !', 'Si tu appliques la règle 20-20-20 tous les jours pendant 1 semaine, tu vas voir 
que tes yeux sont moins fatigués, moins rouges. Tu protèges tes yeux pour le futur !', '{"Tes yeux resteront en bonne santé","Tu seras moins fatigué","Tu auras moins de maux de tête","Tu protèges ta vue pour la vie"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('ECRAN-04', 'PAS D''ÉCRAN 1 HEURE AVANT DE DORMIR', 'Ce soir, arrête TOUS les écrans 1 HEURE avant d''aller te coucher.

À la place, fais :
• Lire un livre
• Discuter avec ta famille
• Dessiner
• Écouter de la musique calme', 'ecrans', '{"Troubles du sommeil","Fatigue"}'::TEXT[], '{"Sommeil","Santé","Bien-être"}'::TEXT[], 40, 'Les écrans EMPÊCHENT de bien dormir ! La lumière bleue des écrans dit à ton cerveau : 
"C''est le jour, reste éveillé !" Si tu arrêtes 1h avant, ton cerveau comprend : 
"C''est bientôt l''heure de dormir." Tu dors mieux et tu es en forme le lendemain !', 'Si tu arrêtes les écrans 1h avant de dormir tous les soirs pendant 1 semaine, tu 
vas voir que tu t''endors plus vite, tu dors mieux, et tu es en super forme le matin !', '{"Tu vas mieux dormir","Tu vas être en meilleure forme","Ton cerveau va mieux fonctionner","Tu auras plus d''énergie"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('ECRAN-05', 'CHOISIS TON JEU VIDÉO À L''AVANCE', 'Aujourd''hui, AVANT d''allumer ta console ou tablette, décide :
• À QUEL jeu tu vas jouer
• COMBIEN DE TEMPS (ex: 30 minutes)
• Mets un CHRONOMÈTRE

Et ARRÊTE quand le temps est écoulé, même si tu es en pleine partie.', 'ecrans', '{"Addiction aux jeux vidéo","Perte de contrôle"}'::TEXT[], '{"Self-control","Discipline","Gestion du temps"}'::TEXT[], 40, 'DÉCIDER AVANT, c''est garder le CONTRÔLE ! Quand tu joues sans décider avant, c''est 
le jeu qui te contrôle. Quand tu décides avant, c''est TOI qui contrôles. Les pros 
gèrent leur temps de jeu. Toi aussi tu peux !', 'Si tu décides ton temps de jeu avant chaque session pendant 1 semaine, tu vas voir 
que tu reprends le contrôle. Tu n''es plus esclave du jeu !', '{"Tu vas reprendre le contrôle","Tu auras du temps pour d''autres activités","Les jeux ne te contrôleront plus","Tu seras un joueur responsable"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('ECRAN-06', 'JOURNÉE SANS ÉCRAN (DIMANCHE OU JOUR LIBRE)', 'Aujourd''hui (choisis un jour de week-end), passe toute la journée SANS AUCUN ÉCRAN.

💡 Prépare plein d''activités alternatives :
• Sport, jeux dehors
• Lecture, dessin
• Jeux de société avec la famille
• Activité manuelle', 'ecrans', '{"Addiction aux écrans","Dépendance"}'::TEXT[], '{"Détox digitale","Équilibre","Liberté"}'::TEXT[], 50, 'Une journée SANS écran, c''est prouver que tu peux VIVRE sans ! Beaucoup de gens 
ne peuvent pas passer 1 jour sans écran. Toi tu l''as fait. Tu as prouvé que tu 
n''es PAS dépendant. C''est du courage et de la force !', 'Si tu fais 1 journée sans écran par mois, tu vas voir que ta vie devient plus 
riche. Tu découvres plein d''activités, tu passes plus de temps avec ta famille. 
C''est précieux !', '{"Tu vas prouver que tu n''es pas dépendant","Tu vas découvrir plein d''autres plaisirs","Tu auras une vie équilibrée","Tu seras libre des écrans"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('ECRAN-07', 'JOUE À UN JEU QUI FAIT RÉFLÉCHIR', 'Aujourd''hui, si tu joues à un jeu vidéo, choisis un jeu qui fait RÉFLÉCHIR (puzzle, 
stratégie, éducatif...) au lieu d''un jeu juste pour "tuer le temps".

Exemples :
• Jeux de puzzle
• Jeux de stratégie
• Jeux éducatifs
• Jeux de construction créative (Minecraft mode créatif)', 'ecrans', '{"Usage passif des écrans"}'::TEXT[], '{"Choix intelligents","Apprentissage","Développement"}'::TEXT[], 30, 'TOUS les écrans ne sont pas ÉGAUX ! Certains jeux développent ton cerveau (stratégie, 
créativité, logique). D''autres le mettent juste en pause. Si tu passes du temps sur 
un écran, autant que ce soit intelligent ! Choisis des jeux qui te rendent MEILLEUR !', 'Si tu choisis des jeux intelligents pendant 1 semaine, tu vas voir que tu développes 
des vraies compétences. Le temps d''écran peut être utile si tu choisis bien !', '{"Tu vas développer ton cerveau","Tu vas apprendre en jouant","Le temps d''écran sera productif","Tu deviendras plus intelligent"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('ECRAN-08', 'CRÉE AU LIEU DE CONSOMMER', 'Aujourd''hui, si tu utilises un écran, utilise-le pour CRÉER quelque chose au lieu 
de juste CONSOMMER.

Exemples :
• Dessine sur une tablette
• Crée une vidéo ou un montage
• Programme quelque chose (Scratch)
• Écris une histoire
• Construis dans Minecraft', 'ecrans', '{"Usage passif","Consommation excessive"}'::TEXT[], '{"Création","Productivité","Compétences"}'::TEXT[], 40, 'CRÉER > CONSOMMER ! Regarder des vidéos ou jouer, c''est consommer. Créer quelque 
chose, c''est produire. Les créateurs sont plus heureux que les consommateurs. 
Steve Jobs disait : "Sois un créateur, pas juste un consommateur !"', 'Si tu passes au moins la moitié de ton temps d''écran à CRÉER pendant 1 semaine, 
tu vas voir que tu développes des vraies compétences et tu es plus fier de toi !', '{"Tu vas devenir un créateur","Tu vas développer de vraies compétences","Tu seras plus fier et plus heureux","Tu utiliseras les écrans intelligemment"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('ECRAN-09', 'LISTE 5 ACTIVITÉS SANS ÉCRAN QUE TU AIMES', 'Aujourd''hui, écris une liste de 5 activités que tu AIMES faire et qui ne nécessitent 
PAS d''écran.

Exemples :
• Jouer au foot
• Dessiner
• Lire
• Construire des Lego
• Jouer avec {best_friend}

Accroche cette liste près de ton écran pour t''en rappeler !', 'ecrans', '{"Ennui","Automatisme"}'::TEXT[], '{"Alternatives","Choix conscient","Variété"}'::TEXT[], 30, 'Tu as plein d''OPTIONS sans écran ! Parfois, on se dit "je m''ennuie" et on prend 
un écran par automatisme. Mais tu as plein d''autres choses que tu aimes faire ! 
Cette liste te rappelle que tu as le CHOIX !', 'Si tu regardes cette liste chaque fois que tu veux prendre un écran pendant 1 
semaine, tu vas voir que tu fais plus d''activités variées. Ta vie devient plus riche !', '{"Tu auras plus de choix","Tu feras plus d''activités variées","Tu ne prendras plus l''écran par automatisme","Tu seras plus créatif"}'::TEXT[], ARRAY['{best_friend}']::TEXT[])
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('ECRAN-10', 'BOUGE PENDANT LES PUBLICITÉS OU CHARGEMENTS', 'Aujourd''hui, chaque fois qu''il y a une publicité, un chargement, ou une pause dans 
ton jeu/vidéo, LÈVE-TOI et BOUGE (sauts, pompes, étirements...).', 'ecrans', '{"Sédentarité","Manque d'activité physique"}'::TEXT[], '{"Santé","Mouvement","Équilibre"}'::TEXT[], 30, 'COMPENSE la sédentarité ! Les écrans te font rester assis. Profite des pauses pour 
bouger ton corps. Chaque petit mouvement compte. Ton corps a BESOIN de bouger, 
même 30 secondes par pause font une différence !', 'Si tu bouges à chaque pause pendant 1 semaine, tu vas voir que tu te sens beaucoup 
mieux physiquement. Et en plus, tu seras plus concentré après !', '{"Tu vas compenser la sédentarité","Tu te sentiras mieux dans ton corps","Tu seras plus en forme","Tu auras une meilleure santé"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('ECRAN-11', 'DÉFINIS TES RÈGLES D''ÉCRAN PERSONNELLES', 'Aujourd''hui, écris TES règles personnelles pour l''utilisation des écrans.

Exemples :
• Pas d''écran avant d''avoir fini mes devoirs
• Maximum 1h par jour en semaine
• Pas d''écran 1h avant de dormir
• Pas d''écran pendant les repas

💡 Discute-en avec tes parents et accrochez-les !', 'ecrans', '{"Manque de limites","Dépendance"}'::TEXT[], '{"Règles personnelles","Responsabilité","Self-control"}'::TEXT[], 40, 'TES règles, TON contrôle ! Quand tu définis tes propres règles, tu es plus motivé 
à les respecter. Tu n''es pas en mode "on m''interdit", tu es en mode "JE décide". 
C''est ça, être responsable !', 'Si tu respectes tes règles pendant 1 semaine, tu vas voir que ça devient naturel. 
Et si une règle ne marche pas, tu peux l''ajuster. C''est TON système !', '{"Tu vas reprendre le contrôle","Tu auras un usage équilibré","Tu ne dépendras pas des autres pour te limiter","Tu seras responsable de toi-même"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('ECRAN-12', 'JOUE AVEC QUELQU''UN EN VRAI AU LIEU D''EN LIGNE', 'Aujourd''hui, au lieu de jouer en ligne avec des gens, joue à un jeu EN VRAI avec 
quelqu''un (frère/sœur, parent, ami...).

Exemples :
• Jeu de société
• Jeu de cartes
• Sport ensemble
• Construction ensemble', 'ecrans', '{"Isolation sociale","Jeux en ligne excessifs"}'::TEXT[], '{"Relations réelles","Connexion humaine","Équilibre"}'::TEXT[], 40, 'Les VRAIES connexions battent les connexions EN LIGNE ! Jouer en ligne, c''est fun. 
Mais jouer en vrai avec quelqu''un, c''est une VRAIE connexion humaine. Tu crées des 
souvenirs réels. Dans 10 ans, tu te souviendras de ces moments, pas des parties en ligne !', 'Si tu joues en vrai avec quelqu''un au moins 2 fois par semaine pendant 1 mois, tu 
vas voir que tes relations deviennent plus fortes. Les vraies connexions comptent !', '{"Tu vas créer de vraies amitiés","Tu seras plus heureux","Tu auras de vrais souvenirs","Tes relations seront authentiques"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('ECRAN-13', 'DEMANDE-TOI "POURQUOI ?" AVANT D''ALLUMER', 'Aujourd''hui, chaque fois que tu veux allumer un écran, ARRÊTE-TOI et demande-toi : 
"POURQUOI je veux allumer cet écran ?"

Réponses possibles :
• Je m''ennuie
• Je veux me détendre
• J''ai besoin d''apprendre quelque chose
• C''est juste une habitude

Si la réponse est "je m''ennuie" ou "habitude", trouve une autre activité !', 'ecrans', '{"Automatisme","Utilisation inconsciente"}'::TEXT[], '{"Conscience","Choix intentionnel","Self-awareness"}'::TEXT[], 40, 'La CONSCIENCE tue l''automatisme ! La plupart du temps, on allume un écran sans 
réfléchir. C''est automatique. Quand tu te demandes "POURQUOI ?", tu reprends le 
contrôle. Tu CHOISIS au lieu de subir !', 'Si tu te demandes "pourquoi" avant chaque écran pendant 1 semaine, tu vas voir que 
tu réduis naturellement ton temps d''écran. Tu deviens conscient de tes choix !', '{"Tu deviendras conscient de tes choix","Tu reprendras le contrôle","Tu n''agiras plus en automatique","Tu seras maître de ton temps"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('ECRAN-14', 'RANGE TON ÉCRAN HORS DE VUE QUAND TU TRAVAILLES', 'Aujourd''hui, quand tu fais tes devoirs ou toute activité qui demande de la 
concentration, mets TOUS les écrans (tablette, console, téléphone...) dans une 
autre PIÈCE ou hors de ta vue.', 'ecrans', '{"Distraction","Tentation"}'::TEXT[], '{"Concentration","Environnement","Self-control"}'::TEXT[], 30, '"LOIN DES YEUX, loin du cœur" ! Même éteint, un écran te DISTRAIT. Ton cerveau 
sait qu''il est là et pense à y aller. Si tu le mets dans une autre pièce, ton 
cerveau l''oublie. C''est simple mais PUISSANT !', 'Si tu ranges tes écrans hors de vue pendant tes devoirs tous les jours pendant 1 
semaine, tu vas voir que ta concentration explose. Plus de tentation = plus de focus !', '{"Tu vas te concentrer comme un champion","Ton cerveau ne sera plus distrait","Tu finiras beaucoup plus vite","Tu reprendras le contrôle"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('ECRAN-15', 'DISCUTE AVEC TA FAMILLE DE VOTRE USAGE DES ÉCRANS', 'Aujourd''hui, propose à ta famille de discuter de l''usage des écrans pour TOUT LE 
MONDE (pas juste toi).

Questions à poser :
• Combien de temps chacun passe sur les écrans ?
• Est-ce qu''on est satisfaits de notre usage ?
• On peut créer des moments "sans écran" en famille ?', 'ecrans', '{"Usage familial excessif"}'::TEXT[], '{"Communication familiale","Règles collectives","Cohésion"}'::TEXT[], 40, 'Les écrans, c''est un problème de FAMILLE, pas juste de TOI ! Si les parents aussi 
passent trop de temps sur leur téléphone, c''est difficile pour toi. En discutant 
en famille, vous créez des règles pour TOUS. Ensemble, vous êtes plus forts !', 'Si vous avez un moment "sans écran" en famille chaque semaine (ex: repas, jeux de 
société...), vous allez voir que vos liens familiaux deviennent plus forts. La vraie 
connexion, c''est sans écran !', '{"Votre famille sera plus unie","Vous passerez plus de temps ensemble","Tout le monde réduira son temps d''écran","Vous créerez de vrais souvenirs"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('IA-01', 'DÉCOUVRE CE QU''EST L''IA', 'Aujourd''hui, découvre ce qu''est l''Intelligence Artificielle (IA).

💡 Demande à un parent de te montrer :
• ChatGPT (fait écrire une histoire)
• Assistant vocal (Siri, Alexa...)
• Filtres de photos qui changent ton visage
• Traduction automatique

Ensuite, explique avec tes mots ce que c''est.', 'ia_numerique', '{"Ignorance technologique"}'::TEXT[], '{"Compréhension IA","Culture numérique","Préparation au futur"}'::TEXT[], 30, 'L''IA, c''est un OUTIL qui apprend ! Comme une super calculatrice qui peut faire 
plein de choses. Ce n''est PAS magique, c''est des mathématiques et des ordinateurs 
très puissants. Comprendre l''IA maintenant, c''est te préparer pour TON futur !', 'Si tu explores différentes IA chaque semaine pendant 1 mois, tu vas voir tout ce 
qu''elles peuvent faire. Tu ne les craindras pas, tu sauras les utiliser !', '{"Tu vas comprendre le monde de demain","Tu ne seras pas dépassé par la technologie","Tu sauras utiliser les bons outils","Tu seras prêt pour le futur"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('IA-02', 'COMPARE : TOI VS L''IA', 'Aujourd''hui, fais une expérience : dessine quelque chose ET demande à une IA 
(avec un parent) de générer une image de la même chose.

Exemples :
• Un chat dans l''espace
• Un robot qui joue au foot
• Une maison magique

Compare les résultats !', 'ia_numerique', '{"Peur de l'IA","Perte d'identité"}'::TEXT[], '{"Créativité humaine","Valeur unique","Confiance en soi"}'::TEXT[], 40, 'L''IA peut faire des choses impressionnantes, mais TON dessin est UNIQUE ! Il a TON 
style, TES émotions, TON imagination. L''IA copie ce qui existe. TOI, tu CRÉES 
quelque chose de vraiment à toi. C''est ça qui a de la valeur !', 'Si tu continues à créer avec tes mains (dessin, construction...) en plus d''utiliser 
l''IA, tu vas voir que TU as quelque chose d''irremplaçable. Ton humanité !', '{"Tu vas développer ta créativité unique","Tu sauras ce que l''IA ne peut pas faire","Tu ne seras pas remplacé par l''IA","Tu garderas ton humanité"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('IA-03', 'UTILISE L''IA POUR APPRENDRE (PAS POUR TRICHER)', 'Aujourd''hui, si tu bloques sur un devoir, utilise l''IA (avec un parent) pour 
COMPRENDRE, pas pour avoir la réponse directe.

💡 Bonne question : "Peux-tu m''expliquer comment résoudre ce type de problème ?"
❌ Mauvaise question : "Donne-moi la réponse à cet exercice"', 'ia_numerique', '{"Tricherie","Mauvaise utilisation de l'IA"}'::TEXT[], '{"Apprentissage","Utilisation éthique","Compétences réelles"}'::TEXT[], 40, 'L''IA peut être un PROF personnel ! Mais attention : si tu lui demandes juste la 
réponse, tu ne COMPRENDS pas. Si tu lui demandes d''EXPLIQUER, tu APPRENDS. L''IA 
doit te rendre PLUS FORT, pas plus faible !', 'Si tu utilises l''IA pour COMPRENDRE (pas tricher) pendant 1 semaine, tu vas voir 
que tu progresses vite. L''IA devient ton assistant d''apprentissage !', '{"Tu vas apprendre plus vite","Tu comprendras vraiment les choses","L''IA te rendra plus fort","Tu développeras de vraies compétences"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('IA-04', 'TROUVE 3 MÉTIERS QUI EXISTERONT TOUJOURS', 'Aujourd''hui, réfléchis : quels sont 3 métiers qui existeront TOUJOURS, même avec 
l''IA ?

💡 Indice : Pense aux métiers qui nécessitent :
• De la créativité
• De l''empathie
• Du contact humain
• De l''originalité', 'ia_numerique', '{"Anxiété du futur","Peur de l'IA"}'::TEXT[], '{"Compétences anti-IA","Préparation au futur","Confiance"}'::TEXT[], 40, 'Les métiers HUMAINS ne disparaîtront JAMAIS ! Les métiers qui demandent de la 
créativité, de l''empathie, des relations humaines... l''IA ne peut pas les faire. 
Si tu développes ces compétences humaines, tu auras TOUJOURS du travail !', 'Si tu développes ta créativité, ton empathie, et tes relations humaines dès maintenant, 
tu prépares TON futur. Ces compétences sont "anti-IA" !', '{"Tu seras préparé pour le futur","Tu développeras les bonnes compétences","Tu ne seras jamais remplacé par l''IA","Tu auras toujours de la valeur"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('IA-05', 'DÉTECTE SI UN TEXTE EST ÉCRIT PAR L''IA', 'Aujourd''hui, fais le jeu avec un parent :
1. Écris un petit texte (5 lignes) sur un sujet
2. Demande à l''IA d''écrire 5 lignes sur le même sujet
3. Mélange les deux
4. Demande à quelqu''un de deviner lequel est le tien', 'ia_numerique', '{"Perte d'originalité"}'::TEXT[], '{"Style personnel","Détection IA","Originalité"}'::TEXT[], 30, 'TON style est UNIQUE ! L''IA écrit bien, mais de façon "générique". TOI, tu as ton 
style, tes expressions, ta personnalité. C''est ça qui fait la différence. Dans le 
futur, savoir écrire avec TON style sera précieux !', 'Si tu continues à écrire régulièrement (journal, histoires...), tu vas développer 
TON style unique. Personne (même l''IA) ne pourra imiter ça !', '{"Tu vas développer ton style unique","Tu sauras détecter le contenu IA","Tu garderas ton originalité","Ta voix sera irremplaçable"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('IA-06', 'APPRENDS UN MOT DE PASSE FORT', 'Aujourd''hui, apprends à créer un MOT DE PASSE FORT.

💡 Règles d''un bon mot de passe :
• Au moins 12 caractères
• Mélange de lettres, chiffres, symboles
• Pas ton prénom ou date de naissance
• Différent pour chaque site

Technique : Prends une phrase et utilise les premières lettres !
Exemple : "J''adore jouer au foot avec mes 3 copains !" = Jaj@fam3c!', 'ia_numerique', '{"Sécurité en ligne"}'::TEXT[], '{"Cybersécurité","Protection","Responsabilité numérique"}'::TEXT[], 40, 'Un bon mot de passe, c''est PROTÉGER tes informations ! Dans le monde numérique, 
tes mots de passe sont comme les clés de ta maison. Si tu mets "1234", c''est comme 
laisser ta porte ouverte. Protège-toi !', 'Si tu changes tous tes mots de passe pour des mots de passe forts cette semaine, 
tu vas être beaucoup plus protégé en ligne. Ta sécurité, c''est important !', '{"Tu seras protégé en ligne","Tes comptes seront sécurisés","Tu connaîtras les bonnes pratiques","Tu seras responsable de ta sécurité"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('IA-07', 'NE PARTAGE PAS TES INFOS PERSONNELLES EN LIGNE', 'Aujourd''hui, apprends la règle d''OR du numérique : NE JAMAIS partager tes 
informations personnelles en ligne.

❌ Ne partage JAMAIS :
• Ton nom complet
• Ton adresse
• Ton école
• Ton numéro de téléphone
• Ta photo
• Où tu vas

💡 Même à quelqu''un qui a l''air gentil !', 'ia_numerique', '{"Dangers en ligne","Naïveté numérique"}'::TEXT[], '{"Sécurité","Vie privée","Protection"}'::TEXT[], 50, 'PROTÈGE ton identité en ligne ! Sur internet, il y a des gens gentils MAIS aussi 
des gens dangereux. Tu ne sais jamais qui est vraiment derrière l''écran. Garde tes 
infos pour TOI et ta famille. C''est ta sécurité !', 'Si tu appliques cette règle TOUJOURS, tu seras en sécurité en ligne. Et si quelqu''un 
te demande des infos personnelles, parles-en à un adulte IMMÉDIATEMENT !', '{"Tu seras en sécurité en ligne","Tu protègeras ton identité","Tu sauras détecter les dangers","Tu seras responsable de ta vie privée"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('IA-08', 'VÉRIFIE SI UNE INFO EST VRAIE', 'Aujourd''hui, apprends à VÉRIFIER si une information est vraie.

💡 Technique :
1. Qui a publié l''info ? (Source fiable ?)
2. D''autres sources disent la même chose ?
3. Ça semble trop fou pour être vrai ?
4. Il y a une date ? (C''est récent ?)
5. Demande à un adulte', 'ia_numerique', '{"Fake news","Crédulité"}'::TEXT[], '{"Esprit critique","Vérification","Intelligence"}'::TEXT[], 40, 'Sur internet, il y a du VRAI et du FAUX ! N''importe qui peut écrire n''importe quoi. 
Les "fake news" sont partout. Si tu ne vérifies pas, tu peux croire des mensonges. 
Vérifie TOUJOURS avant de croire !', 'Si tu prends l''habitude de vérifier les infos pendant 1 semaine, tu vas devenir 
super intelligent. Tu ne seras plus manipulé par les fake news !', '{"Tu seras plus intelligent","Tu ne croiras pas tout ce que tu vois","Tu développeras ton esprit critique","Tu ne seras pas manipulé"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('IA-09', 'CRÉE TON AVATAR NUMÉRIQUE', 'Aujourd''hui, réfléchis à ton IDENTITÉ NUMÉRIQUE.

💡 Si tu devais créer un avatar qui te représente en ligne, il serait comment ?

Réfléchis :
• Quel pseudo ? (pas ton vrai nom)
• Quelle image ? (pas ta vraie photo)
• Quelles infos tu partages ? (le minimum)
• Quel comportement en ligne ? (gentil, respectueux)', 'ia_numerique', '{"Identité numérique","Protection"}'::TEXT[], '{"Sécurité","Réputation","Responsabilité numérique"}'::TEXT[], 30, 'Ton identité NUMÉRIQUE, c''est comme une deuxième TOI ! Elle doit te représenter 
mais aussi te PROTÉGER. Pseudo = protection. Vraie photo = danger. Sois gentil en 
ligne comme dans la vraie vie. Ce que tu fais en ligne reste POUR TOUJOURS !', 'Si tu construis une bonne identité numérique dès maintenant, tu seras protégé et 
respecté en ligne. Ton empreinte numérique, c''est important !', '{"Tu seras protégé en ligne","Tu auras une bonne réputation numérique","Tu comprendras l''importance de l''identité digitale","Tu seras responsable de ton image"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('IA-10', 'LISTE 3 CHOSES QUE L''IA NE POURRA JAMAIS FAIRE', 'Aujourd''hui, réfléchis : quelles sont 3 choses que l''IA ne pourra JAMAIS faire 
aussi bien qu''un humain ?

Exemples :
• Aimer vraiment quelqu''un
• Créer quelque chose de vraiment original
• Comprendre ce que tu ressens
• Être ton ami', 'ia_numerique', '{"Peur d'être remplacé par l'IA"}'::TEXT[], '{"Humanité","Valeur unique","Confiance en soi"}'::TEXT[], 40, 'L''IA est PUISSANTE mais elle n''est pas HUMAINE ! Elle n''a pas de cœur, pas d''émotions 
réelles, pas de créativité vraiment originale. Ce que TU as de plus précieux, c''est 
ton HUMANITÉ. Ça, personne ne peut te le prendre !', 'Si tu développes ton humanité (créativité, empathie, relations...) pendant 1 semaine, 
tu vas voir que tu as quelque chose que l''IA n''aura JAMAIS. Tu es irremplaçable !', '{"Tu garderas ton humanité","Tu ne seras jamais remplacé","Tu développeras ce qui te rend unique","Tu auras une valeur inestimable"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('IA-11', 'UTILISE L''IA POUR AVOIR DES IDÉES (PAS POUR TOUT FAIRE)', 'Aujourd''hui, utilise l''IA (avec un parent) pour avoir des IDÉES, puis FAIS-LE 
toi-même.

Exemples :
• "Donne-moi 5 idées de dessin" → Tu choisis et tu dessines
• "Donne-moi des idées d''histoire" → Tu écris TON histoire
• "Comment améliorer mon Lego ?" → Tu construis

💡 L''IA = Inspiration, TOI = Création !', 'ia_numerique', '{"Dépendance à l'IA","Paresse créative"}'::TEXT[], '{"Utilisation intelligente","Créativité","Autonomie"}'::TEXT[], 30, 'L''IA est un BON assistant, pas un remplaçant ! Elle peut te donner des idées, mais 
c''est TOI qui crées. C''est la bonne façon d''utiliser l''IA : comme un OUTIL qui te 
rend PLUS FORT, pas comme un remplaçant qui te rend FAIBLE !', 'Si tu utilises l''IA comme source d''inspiration pendant 1 semaine, tu vas voir que 
tu deviens PLUS créatif, pas moins. L''IA te booste !', '{"Tu seras plus créatif","L''IA sera ton assistant, pas ton maître","Tu créeras des choses uniques","Tu utiliseras l''IA intelligemment"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('IA-12', 'SOIS GENTIL EN LIGNE COMME DANS LA VRAIE VIE', 'Aujourd''hui, applique la règle d''OR : sois aussi GENTIL en ligne que dans la vraie vie.

💡 Avant d''écrire quelque chose en ligne, demande-toi :
• Je dirais ça en face à la personne ?
• Ça peut blesser quelqu''un ?
• Je serais fier que mes parents voient ça ?

Si la réponse est NON, ne l''écris PAS !', 'ia_numerique', '{"Cyberharcèlement","Méchanceté en ligne"}'::TEXT[], '{"Gentillesse","Empathie","Citoyenneté numérique"}'::TEXT[], 40, 'En ligne, c''est FACILE d''être méchant parce qu''on ne voit pas la personne. Mais 
ça fait MAL quand même ! Derrière chaque écran, il y a un VRAI humain avec de VRAIS 
sentiments. Sois gentil, toujours !', 'Si tu es gentil en ligne tous les jours pendant 1 semaine, tu vas créer une 
réputation positive. Et tu vas te sentir fier de toi !', '{"Tu auras une bonne réputation en ligne","Tu ne blesseras personne","Les gens t''aimeront et te respecteront","Tu seras fier de ton comportement"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('IA-13', 'APPRENDS À CODER UN TRUC SIMPLE', 'Aujourd''hui, apprends à coder quelque chose de SIMPLE avec Scratch (gratuit en ligne).

💡 Demande à un parent de t''aider à aller sur scratch.mit.edu

Crée :
• Un personnage qui bouge quand tu cliques
• Un jeu simple
• Une animation', 'ia_numerique', '{"Consommation passive de technologie"}'::TEXT[], '{"Codage","Création","Compétence technique"}'::TEXT[], 50, 'CODER, c''est créer de la MAGIE numérique ! Quand tu codes, tu ne CONSOMMES pas, 
tu CRÉES. Tu ne SUBIS pas la technologie, tu la CONTRÔLES. C''est un super-pouvoir 
pour ton futur !', 'Si tu codes 30 minutes par semaine pendant 1 mois, tu vas voir que tu peux créer 
plein de choses ! Le codage, c''est la langue du futur !', '{"Tu sauras coder (compétence précieuse)","Tu comprendras comment marche la technologie","Tu créeras tes propres jeux/programmes","Tu auras un super-pouvoir pour le futur"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('IA-14', 'RÉFLÉCHIS À L''IMPACT DE L''IA SUR LE MONDE', 'Aujourd''hui, réfléchis et discute avec un parent :
• Quels sont les BONS côtés de l''IA ?
• Quels sont les DANGERS de l''IA ?
• Comment on peut utiliser l''IA pour faire du BIEN ?', 'ia_numerique', '{"Utilisation inconsciente de l'IA"}'::TEXT[], '{"Éthique","Responsabilité","Impact social"}'::TEXT[], 40, 'L''IA est un OUTIL ! Comme un marteau : tu peux construire une maison OU casser 
quelque chose. Ce qui compte, c''est COMMENT on l''utilise. TOI, tu peux choisir 
d''utiliser l''IA pour faire du BIEN dans le monde !', 'Si tu réfléchis à l''impact de la technologie, tu vas devenir quelqu''un de responsable 
et conscient. Tu pourras créer un futur meilleur !', '{"Tu penseras à l''impact de tes actions","Tu utiliseras la technologie pour le bien","Tu seras un citoyen numérique responsable","Tu créeras un futur meilleur"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('IA-15', 'CRÉE QUELQUE CHOSE QUE L''IA NE PEUT PAS FAIRE', 'Aujourd''hui, crée quelque chose que SEUL un humain peut créer.

Exemples :
• Un cadeau pour quelqu''un que tu aimes (avec tes émotions)
• Une histoire basée sur TES vraies expériences
• Un dessin qui montre ce que TU ressens
• Une vidéo de TOI en train de faire quelque chose

💡 Quelque chose avec ton ÂME dedans !', 'ia_numerique', '{"Peur d'être remplacé"}'::TEXT[], '{"Humanité","Création authentique","Valeur unique"}'::TEXT[], 50, 'Ton ÂME est IRREMPLAÇABLE ! L''IA peut imiter, mais elle ne peut pas mettre de 
l''amour, de vraies émotions, de vraies expériences dans ses créations. TOI oui. 
C''est ça qui rend tes créations PRÉCIEUSES et UNIQUES !', 'Si tu continues à créer avec ton cœur et ton âme, tu vas développer quelque chose 
d''irremplaçable. Ton humanité est ton plus grand pouvoir !', '{"Tu garderas ton humanité","Tu créeras des choses vraiment uniques","Tu auras une valeur irremplaçable","L''IA ne pourra jamais être toi"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('FAM-01', 'AIDE UN PARENT SANS QU''IL TE LE DEMANDE', 'Aujourd''hui, aide un de tes parents à faire quelque chose AVANT qu''il te le demande.

Exemples :
• Débarrasse la table
• Range le salon
• Fais la vaisselle
• Passe l''aspirateur
• Plie le linge', 'relations_familiales', '{"Égocentrisme","Manque de considération"}'::TEXT[], '{"Aide spontanée","Générosité","Maturité"}'::TEXT[], 40, 'AIDER sans qu''on te le demande, c''est montrer de la MATURITÉ ! Tes parents font 
BEAUCOUP de choses pour toi tous les jours. Quand tu les aides spontanément, tu 
leur montres que tu les VOIS et que tu les APPRÉCIES. C''est ça, l''amour en action !', 'Si tu aides spontanément tous les jours pendant 1 semaine, tu vas voir que 
l''ambiance à la maison change. Tout le monde est plus heureux et détendu !', '{"Tes parents vont t''aimer encore plus","L''ambiance familiale sera meilleure","Tu deviendras plus responsable","Ta famille sera plus unie"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('FAM-02', 'DIS "JE T''AIME" À TES PARENTS', 'Aujourd''hui, dis "Je t''aime" à tes parents (ou les personnes qui s''occupent de toi) 
SANS raison particulière. Juste comme ça.

💡 Tu peux le dire, l''écrire sur un petit mot, ou le montrer avec un câlin.', 'relations_familiales', '{"Difficulté à exprimer ses émotions"}'::TEXT[], '{"Expression des émotions","Amour","Connexion"}'::TEXT[], 30, 'DIRE "Je t''aime", c''est IMPORTANT ! On pense souvent que nos parents le savent. 
Mais l''ENTENDRE fait du BIEN. Trois petits mots qui rendent heureux. N''attends pas 
un jour spécial pour le dire. Dis-le aujourd''hui !', 'Si tu dis "Je t''aime" à tes parents tous les jours pendant 1 semaine, tu vas voir 
que vos liens deviennent encore plus forts. L''amour se dit, pas juste se pense !', '{"Tes parents se sentiront aimés","Votre relation sera plus forte","Tu sauras exprimer ton amour","Tu créeras des souvenirs précieux"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('FAM-03', 'PASSE 30 MINUTES AVEC UN PARENT SANS ÉCRAN', 'Aujourd''hui, passe 30 minutes avec un parent à faire quelque chose ENSEMBLE, SANS 
AUCUN ÉCRAN.

Exemples :
• Jeu de société
• Cuisine ensemble
• Balade
• Discussion
• Construction Lego', 'relations_familiales', '{"Manque de temps familial de qualité"}'::TEXT[], '{"Temps de qualité","Connexion","Souvenirs"}'::TEXT[], 40, 'Les VRAIS moments comptent ! 30 minutes sans écran avec un parent, c''est créer un 
VRAI souvenir. Dans 20 ans, tu te souviendras de ces moments, pas des heures sur 
les écrans. Le temps avec ta famille, c''est PRÉCIEUX !', 'Si tu passes 30 minutes sans écran avec un parent chaque semaine, tu vas créer 
des souvenirs incroyables. Votre relation va devenir très forte !', '{"Tu auras des souvenirs précieux","Votre relation sera très forte","Tu apprendras à profiter des moments simples","Ta famille sera plus unie"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('FAM-04', 'DEMANDE À TES PARENTS DE TE RACONTER LEUR ENFANCE', 'Aujourd''hui, demande à un parent de te raconter une histoire de QUAND IL ÉTAIT 
ENFANT.

Questions à poser :
• C''était comment l''école quand tu avais mon âge ?
• Quel était ton jeu préféré ?
• Tu avais des copains ? Comment ils s''appelaient ?
• Quelle bêtise tu as faite ?', 'relations_familiales', '{"Distance émotionnelle avec les parents"}'::TEXT[], '{"Compréhension","Connexion","Histoire familiale"}'::TEXT[], 30, 'Tes parents étaient ENFANTS aussi ! Ils ont eu ton âge. Ils comprennent plus que 
tu ne crois. Connaître leur histoire, c''est les COMPRENDRE mieux. Et ça crée une 
connexion spéciale entre vous !', 'Si tu demandes à tes parents de te raconter leur enfance chaque semaine, tu vas 
apprendre plein de choses. Et vous allez devenir plus proches !', '{"Tu comprendras mieux tes parents","Vous serez plus proches","Tu connaîtras l''histoire de ta famille","Vous aurez des conversations profondes"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('FAM-05', 'FAIS UNE SURPRISE À TES PARENTS', 'Aujourd''hui, prépare une SURPRISE pour tes parents.

Exemples :
• Prépare-leur un dessin
• Fais leur lit
• Prépare-leur un petit-déjeuner (avec aide si besoin)
• Écris-leur une lettre
• Range toute la maison', 'relations_familiales', '{"Égocentrisme"}'::TEXT[], '{"Générosité","Surprise","Plaisir de donner"}'::TEXT[], 30, 'FAIRE plaisir rend HEUREUX ! Quand tu prépares une surprise, tu penses aux autres. 
Et voir tes parents heureux te rend heureux aussi. C''est ça, l''amour : donner sans 
attendre en retour !', 'Si tu fais une petite surprise à tes parents chaque semaine, tu vas voir que 
l''ambiance à la maison devient magique. La gentillesse crée la gentillesse !', '{"Tes parents se sentiront aimés","Tu seras plus heureux aussi","Tu développeras ta générosité","Votre famille sera plus heureuse"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('FAM-06', 'PARTAGE UN REPAS SANS TÉLÉPHONE NI TABLETTE', 'Aujourd''hui, propose à toute ta famille de prendre un repas ENSEMBLE, SANS AUCUN 
ÉCRAN (ni téléphone, ni tablette, ni TV).

💡 Juste vous, en train de manger et de parler.', 'relations_familiales', '{"Écrans pendant les repas","Déconnexion familiale"}'::TEXT[], '{"Connexion familiale","Communication","Rituel familial"}'::TEXT[], 40, 'Les repas en FAMILLE sans écran, c''est SACRÉ ! C''est le moment de se PARLER 
vraiment, de se VOIR, de se CONNECTER. Les familles les plus unies mangent ensemble 
sans écran. C''est là que la magie opère !', 'Si vous prenez UN repas par jour sans écran pendant 1 semaine, vous allez voir 
que votre famille devient beaucoup plus unie. La vraie connexion se fait à table !', '{"Votre famille sera très unie","Vous vous parlerez vraiment","Vous créerez de vrais souvenirs","Vous vous connaîtrez mieux"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('FAM-07', 'JOUE AVEC TON FRÈRE/SŒUR À CE QU''IL/ELLE VEUT', 'Aujourd''hui, si tu as un frère ou une sœur, propose-lui de jouer à CE QU''IL/ELLE 
VEUT (même si ce n''est pas ton jeu préféré).

💡 Si tu n''as pas de frère/sœur, fais-le avec un cousin ou un ami.', 'relations_familiales', '{"Conflits fraternels","Égocentrisme"}'::TEXT[], '{"Relation fraternelle","Compromis","Générosité"}'::TEXT[], 30, 'Accepter ce que l''AUTRE veut, c''est montrer de l''AMOUR ! Ton frère/ta sœur, c''est 
la personne qui sera avec toi toute ta vie. Plus longtemps que tes parents, plus 
longtemps que tes amis. Construis cette relation maintenant !', 'Si tu joues avec ton frère/sœur à ce qu''il/elle veut 2 fois par semaine, tu vas 
voir que votre relation devient super forte. Vous deviendrez de vrais amis !', '{"Vous aurez une relation très forte","Vous vous disputerez moins","Vous serez des alliés pour la vie","Vous aurez de super souvenirs ensemble"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('FAM-08', 'REMERCIE TES PARENTS POUR 3 CHOSES', 'Aujourd''hui, remercie tes parents pour 3 CHOSES PRÉCISES qu''ils font pour toi.

Exemples :
• "Merci de préparer à manger tous les jours"
• "Merci de m''emmener à l''école"
• "Merci de m''acheter des vêtements"
• "Merci d''être là quand j''ai peur"', 'relations_familiales', '{"Manque de gratitude"}'::TEXT[], '{"Gratitude","Reconnaissance","Amour"}'::TEXT[], 40, 'Tes parents font ÉNORMÉMENT pour toi ! Souvent, on trouve ça "normal". Mais rien 
n''est normal. Ils travaillent, cuisinent, nettoient, t''emmènent partout... par 
AMOUR pour toi. Les remercier, c''est leur montrer que tu le VOIS !', 'Si tu remercies tes parents pour 3 choses tous les jours pendant 1 semaine, tu vas 
réaliser à quel point ils font BEAUCOUP. Et eux vont se sentir appréciés !', '{"Tes parents se sentiront valorisés","Tu seras plus reconnaissant","Tu apprécieras plus ce que tu as","Votre relation sera plus forte"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('FAM-09', 'PARTAGE UN SECRET OU UNE INQUIÉTUDE AVEC UN PARENT', 'Aujourd''hui, si tu as quelque chose qui te tracasse ou un secret pas grave, 
PARTAGE-LE avec un parent.

💡 Tes parents sont là pour t''aider, pas pour te juger.', 'relations_familiales', '{"Secrets","Isolement émotionnel"}'::TEXT[], '{"Communication","Confiance","Soutien"}'::TEXT[], 40, 'PARLER de ce qui te tracasse, c''est te LIBÉRER ! Quand tu gardes tout à l''intérieur, 
ça devient de plus en plus lourd. Tes parents sont là pour ça. Ils veulent t''aider. 
Leur parler, c''est leur faire confiance !', 'Si tu parles à tes parents quand quelque chose te tracasse pendant 1 semaine, tu 
vas voir que tu te sens beaucoup mieux. Et votre relation devient plus profonde !', '{"Tes parents te comprendront mieux","Tu te sentiras moins seul","Tu apprendras à demander de l''aide","Votre confiance sera très forte"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('FAM-10', 'PROPOSE UNE ACTIVITÉ FAMILIALE POUR LE WEEK-END', 'Aujourd''hui, propose à ta famille une activité à faire TOUS ENSEMBLE ce week-end.

Exemples :
• Balade dans la nature
• Jeux de société
• Cuisine ensemble
• Picnic
• Film en famille
• Activité sportive', 'relations_familiales', '{"Manque de temps familial"}'::TEXT[], '{"Initiative","Activités familiales","Souvenirs"}'::TEXT[], 30, 'PROPOSER une activité familiale, c''est prendre l''INITIATIVE ! Tu ne subis pas, 
tu CRÉES des moments. Les meilleurs souvenirs familiaux sont ceux qu''on crée 
ensemble. Prends l''initiative !', 'Si tu proposes une activité familiale chaque semaine pendant 1 mois, tu vas créer 
plein de souvenirs incroyables. Votre famille sera très unie !', '{"Votre famille sera plus unie","Vous aurez de super souvenirs","Tu deviendras quelqu''un qui rassemble","Vous passerez plus de temps ensemble"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('FAM-11', 'ARRÊTE UNE DISPUTE AVEC TON FRÈRE/SŒUR', 'Aujourd''hui, si tu commences à te disputer avec ton frère/sœur (ou cousin/cousine), 
ARRÊTE la dispute AVANT qu''elle devienne grosse.

💡 Technique :
1. Respire 3 fois
2. Dis "Je ne veux pas me disputer"
3. Propose une solution ou éloigne-toi calmement', 'relations_familiales', '{"Conflits fraternels","Disputes"}'::TEXT[], '{"Gestion de conflit","Maturité","Calme"}'::TEXT[], 40, 'ARRÊTER une dispute, c''est être MATURE ! Il faut DEUX personnes pour se disputer. 
Si TOI tu arrêtes, la dispute s''arrête. Tu es le plus fort si tu ne te disputes pas. 
C''est ça, le vrai pouvoir !', 'Si tu arrêtes les disputes avant qu''elles commencent pendant 1 semaine, tu vas 
voir que l''ambiance à la maison change complètement. Plus de cris, plus de calme !', '{"L''ambiance familiale sera plus calme","Ta relation avec ton frère/sœur s''améliorera","Tu apprendras à gérer les conflits","Tu seras plus mature"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('FAM-12', 'CUISINE QUELQUE CHOSE POUR TA FAMILLE', 'Aujourd''hui, prépare quelque chose de simple pour ta famille (avec aide si besoin).

Exemples :
• Un dessert
• Des sandwichs
• Une salade de fruits
• Des crêpes
• Un gâteau', 'relations_familiales', '{"Manque de contribution familiale"}'::TEXT[], '{"Cuisine","Générosité","Contribution familiale"}'::TEXT[], 30, 'CUISINER pour les autres, c''est un acte d''AMOUR ! Tu passes du temps et de l''énergie 
pour faire plaisir à ta famille. Et ils sentent cet amour quand ils mangent ce que 
tu as préparé. C''est magique !', 'Si tu cuisines quelque chose pour ta famille une fois par semaine, tu vas développer 
une compétence utile ET créer des moments précieux. La cuisine rassemble !', '{"Tu vas savoir cuisiner","Ta famille se sentira aimée","Vous passerez du temps ensemble","Vous créerez de beaux souvenirs"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('FAM-13', 'DÉFENDS TON FRÈRE/SŒUR S''IL SE FAIT EMBÊTER', 'Aujourd''hui, si ton frère/sœur se fait embêter ou critiquer, DÉFENDS-LE/LA (même 
si vous vous disputez parfois).

💡 La famille, c''est une équipe !', 'relations_familiales', '{"Conflits fraternels"}'::TEXT[], '{"Loyauté familiale","Solidarité","Protection"}'::TEXT[], 40, 'La FAMILLE, c''est une ÉQUIPE ! Même si tu te disputes avec ton frère/sœur, contre 
les autres, vous êtes ENSEMBLE. Défendre ta famille, c''est montrer de la loyauté. 
C''est précieux !', 'Si tu défends toujours ton frère/sœur face aux autres, tu vas voir que votre lien 
devient TRÈS fort. Vous serez des alliés pour la vie !', '{"Votre lien fraternel sera indestructible","Il/elle fera pareil pour toi","Vous serez une équipe","Vous aurez confiance l''un en l''autre"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('FAM-14', 'CRÉE UNE TRADITION FAMILIALE', 'Aujourd''hui, propose à ta famille de créer une nouvelle TRADITION (quelque chose 
que vous ferez régulièrement ensemble).

Exemples :
• Jeux de société tous les vendredis soirs
• Balade tous les dimanches
• Soirée film le samedi
• Petit-déjeuner ensemble le dimanche
• Cuisine ensemble le mercredi', 'relations_familiales', '{"Manque de rituels familiaux"}'::TEXT[], '{"Traditions","Identité familiale","Cohésion"}'::TEXT[], 40, 'Les TRADITIONS créent des LIENS ! C''est ce qui rend une famille spéciale. Dans 20 
ans, tu te souviendras de ces traditions. Elles créent des souvenirs et une identité 
familiale. C''est précieux !', 'Si vous respectez votre tradition chaque semaine pendant 1 mois, elle va s''ancrer. 
Vous allez l''attendre avec impatience et ça va devenir un pilier de votre famille !', '{"Votre famille aura une identité forte","Vous aurez des souvenirs précieux","Vous passerez du temps de qualité ensemble","Vous serez très unis"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables)
VALUES ('FAM-15', 'ÉCRIS UNE LETTRE D''AMOUR À TA FAMILLE', 'Aujourd''hui, écris une lettre à ta famille (ou à chaque membre séparément) pour 
leur dire ce qu''ils représentent pour toi.

💡 Dis-leur :
• Ce que tu aimes chez eux
• Pourquoi tu es content de les avoir
• Un souvenir précieux avec eux
• Merci pour tout ce qu''ils font', 'relations_familiales', '{"Difficulté à exprimer ses émotions"}'::TEXT[], '{"Expression de l'amour","Écriture","Souvenir précieux"}'::TEXT[], 50, 'Une lettre d''AMOUR reste pour TOUJOURS ! Tes parents vont la garder toute leur vie. 
Dans 30 ans, ils la reliront et pleureront de bonheur. Les mots écrits restent. 
C''est le plus beau cadeau que tu puisses faire !', 'Si tu écris une lettre d''amour à ta famille une fois par an, tu vas créer une 
collection de souvenirs précieux. Et tu développeras ta capacité à exprimer tes 
émotions !', '{"Ta famille aura un trésor pour toujours","Vous aurez des moments très émouvants","Tu sauras exprimer ton amour","Vous garderez ces lettres toute votre vie"}'::TEXT[], NULL)
ON CONFLICT (id) DO UPDATE SET
    titre = EXCLUDED.titre,
    instruction = EXCLUDED.instruction,
    theme = EXCLUDED.theme,
    target_challenges = EXCLUDED.target_challenges,
    target_goals = EXCLUDED.target_goals,
    xp = EXCLUDED.xp,
    lecon_strategique = EXCLUDED.lecon_strategique,
    conseil_continuite = EXCLUDED.conseil_continuite,
    impact_long_terme = EXCLUDED.impact_long_terme,
    variables = EXCLUDED.variables;
