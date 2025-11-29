-- DÉFIS HEBDO LEADER (16-18 ans) - 40 défis
-- À exécuter sur Supabase

-- ============================================
-- ORIENTATION & PROJET DE VIE (10 défis)
-- ============================================

INSERT INTO daily_challenge_templates (id, titre, instruction, lecon_strategique, conseil_continuite, impact_long_terme, objectifs, category, xp, language, is_active, age_level)
VALUES 
('ORIE-01', 'IDENTIFIE TES 5 VALEURS CLÉS',
'Liste 20 valeurs (liberté, sécurité, créativité, famille, argent, aventure, reconnaissance, impact, autonomie...). Élimine-les une par une jusqu''à n''en garder que 5. Classe ces 5 par ordre d''importance.',
'Tes valeurs sont ta boussole interne. Elles guident tes décisions quand le chemin n''est pas clair. Un job qui ne respecte pas tes valeurs te rendra malheureux, même bien payé.',
'Révise tes valeurs chaque année. Elles peuvent évoluer avec tes expériences.',
'["Tu feras des choix alignés avec qui tu es","Tu éviteras des erreurs d''orientation","Tu seras plus épanoui dans ta carrière"]',
'Connaissance de soi, Valeurs, Orientation',
'orientation', 100, 'fr', true, 'leader'),

('ORIE-02', 'DÉCOUVRE TES FORCES NATURELLES',
'Réponds honnêtement : 1) Quelles activités te font perdre la notion du temps ? 2) Sur quoi les gens te demandent-ils souvent de l''aide ? 3) Qu''est-ce que tu fais mieux que la moyenne sans effort particulier ?',
'Tes forces ≠ tes compétences. Une force est naturelle et te donne de l''énergie. Tu peux être compétent en quelque chose qui t''épuise. Le job idéal utilise tes FORCES.',
'Demande aussi à 3 personnes qui te connaissent bien quelles sont tes forces selon eux.',
'["Tu choisiras une voie qui te correspond","Tu excelleras naturellement","Tu seras plus heureux au travail"]',
'Forces, Talents, Orientation',
'orientation', 100, 'fr', true, 'leader'),

('ORIE-03', 'EXPLORE UN MÉTIER INCONNU',
'Cherche un métier dont tu n''as jamais entendu parler (métiers insolites, métiers d''avenir, métiers émergents). Fais 20 minutes de recherches : en quoi ça consiste ? Quel parcours ? Quel quotidien ?',
'85% des métiers de 2030 n''existaient pas en 2010. Ne te limite pas aux métiers que tu connais. Le monde pro évolue vite et des opportunités incroyables existent dans des domaines insoupçonnés.',
'Explore un nouveau métier chaque semaine. Tu élargiras considérablement tes horizons.',
'["Tu découvriras des opportunités cachées","Tu penseras hors des sentiers battus","Tu feras un choix plus éclairé"]',
'Exploration, Curiosité, Horizons',
'orientation', 100, 'fr', true, 'leader'),

('ORIE-04', 'INTERVIEWE UN PROFESSIONNEL',
'Contacte quelqu''un (famille, ami de parents, LinkedIn) qui fait un métier qui t''intéresse. Pose-lui 5 questions : Comment en es-tu arrivé là ? Qu''aimes-tu le plus/moins ? Quel conseil pour quelqu''un qui veut faire ça ?',
'Rien ne vaut la parole de quelqu''un qui vit le métier au quotidien. Les fiches métiers ne racontent pas tout. La réalité est souvent différente (en mieux ou en pire) de ce qu''on imagine.',
'Fais au moins 5 interviews dans des domaines différents avant de choisir ton orientation.',
'["Tu auras des infos de première main","Tu créeras des contacts utiles","Tu éviteras les mauvaises surprises"]',
'Networking, Recherche, Réalisme',
'orientation', 100, 'fr', true, 'leader'),

('ORIE-05', 'CRÉE TON IKIGAI',
'Dessine 4 cercles qui se croisent : Ce que tu aimes | Ce que tu fais bien | Ce dont le monde a besoin | Ce pour quoi on peut te payer. Remplis chaque cercle, puis cherche ce qui est au centre des 4.',
'L''Ikigai japonais est une boussole puissante. Le sweet spot au centre des 4 cercles = ta vocation. C''est rare de le trouver du premier coup, mais cet exercice guide ta recherche.',
'Refais ton Ikigai tous les 6 mois. Il évoluera avec tes expériences.',
'["Tu trouveras une direction motivante","Tu équilibreras passion et réalisme","Tu auras une vision claire"]',
'Vocation, Équilibre, Vision',
'orientation', 100, 'fr', true, 'leader'),

('ORIE-06', 'PLAN A, B, C',
'Définis 3 plans d''orientation : PLAN A (ton idéal), PLAN B (alternative proche si A ne marche pas), PLAN C (quelque chose de complètement différent). Pour chacun, note les 3 prochaines étapes concrètes.',
'La vie est imprévisible. Avoir des alternatives te rend adaptable. Les personnes qui réussissent ont souvent suivi un chemin très différent de leur plan initial. La flexibilité est une force.',
'Révise tes plans régulièrement. Ils doivent évoluer avec les opportunités.',
'["Tu seras moins stressé par l''avenir","Tu t''adapteras aux imprévus","Tu auras toujours des options"]',
'Planification, Flexibilité, Sécurité',
'orientation', 100, 'fr', true, 'leader'),

('ORIE-07', 'RECHERCHE UNE FORMATION',
'Identifie une formation qui pourrait te mener vers ton Plan A (université, école, alternance, formation en ligne...). Recherche : prérequis, coût, débouchés, témoignages d''anciens. Note tes découvertes.',
'Toutes les formations ne se valent pas. Certaines ouvrent des portes, d''autres moins. Fais tes recherches pour éviter les mauvaises surprises. Les témoignages d''anciens sont précieux.',
'Compare au moins 3 formations différentes avant de choisir.',
'["Tu feras un choix éclairé","Tu éviteras les formations piège","Tu optimiseras ton parcours"]',
'Recherche, Éducation, Stratégie',
'orientation', 100, 'fr', true, 'leader'),

('ORIE-08', 'STAGE OU IMMERSION',
'Identifie une opportunité de stage, job d''été, ou journée d''immersion dans un domaine qui t''intéresse. Fais les démarches pour candidater ou obtenir une journée de découverte.',
'L''expérience terrain vaut 100 fiches métiers. Même une journée d''observation te donnera plus d''infos que des heures de recherche. Et ça fait bien sur un CV !',
'Multiplie les expériences terrain avant de t''engager dans une voie.',
'["Tu découvriras la réalité du métier","Tu enrichiras ton CV","Tu créeras des contacts"]',
'Expérience, Action, Découverte',
'orientation', 100, 'fr', true, 'leader'),

('ORIE-09', 'IDENTIFIE TES ANTI-CRITÈRES',
'Liste 5 choses que tu ne veux ABSOLUMENT PAS dans ta vie professionnelle (travail répétitif, horaires fixes, bureau fermé, déplacements constants...). Ces anti-critères sont aussi importants que tes envies.',
'Savoir ce que tu ne veux pas est aussi clair que savoir ce que tu veux. Tes anti-critères éliminent rapidement des options qui te rendraient malheureux.',
'Garde tes anti-critères en tête lors de chaque décision d''orientation.',
'["Tu éviteras des erreurs coûteuses","Tu cibleras mieux tes recherches","Tu seras plus heureux dans ton choix"]',
'Critères, Élimination, Clarté',
'orientation', 100, 'fr', true, 'leader'),

('ORIE-10', 'UNE ACTION CETTE SEMAINE',
'Identifie UNE action concrète liée à ton orientation que tu peux faire CETTE SEMAINE (contacter quelqu''un, visiter un salon, tester une compétence, s''inscrire à quelque chose...). Fais-la.',
'Un plan sans action n''est qu''un rêve. Chaque petite action te rapproche de la clarté. L''orientation se construit pas à pas, pas en une grande décision.',
'Fais au moins une action concrète pour ton orientation chaque semaine.',
'["Tu avanceras concrètement","Tu gagneras en clarté","Tu passeras du rêve à la réalité"]',
'Action, Concret, Progrès',
'orientation', 100, 'fr', true, 'leader')
ON CONFLICT (id) DO UPDATE SET 
  titre = EXCLUDED.titre,
  instruction = EXCLUDED.instruction,
  lecon_strategique = EXCLUDED.lecon_strategique,
  conseil_continuite = EXCLUDED.conseil_continuite,
  impact_long_terme = EXCLUDED.impact_long_terme,
  objectifs = EXCLUDED.objectifs,
  category = EXCLUDED.category,
  xp = EXCLUDED.xp,
  age_level = EXCLUDED.age_level;

-- ============================================
-- LEADERSHIP (10 défis)
-- ============================================

INSERT INTO daily_challenge_templates (id, titre, instruction, lecon_strategique, conseil_continuite, impact_long_terme, objectifs, category, xp, language, is_active, age_level)
VALUES 
('LEAD-01', 'PRENDS L''INITIATIVE DANS UN GROUPE',
'Aujourd''hui, dans une situation de groupe (classe, amis, famille, sport...), prends l''initiative sur quelque chose : propose une idée, organise une activité, tranche une décision. Ne reste pas passif.',
'Les leaders ne sont pas ceux qui ont le titre, mais ceux qui agissent. L''initiative crée l''opportunité. Pendant que les autres attendent, toi tu avances.',
'Fais de l''initiative une habitude. Chaque jour, trouve une occasion de proposer ou d''organiser.',
'["Tu seras vu comme un leader naturel","Tu créeras plus d''opportunités","Tu développeras ta confiance"]',
'Initiative, Leadership, Action',
'leadership', 100, 'fr', true, 'leader'),

('LEAD-02', 'INSPIRE QUELQU''UN',
'Partage avec quelqu''un (conversation, message, post) une idée, une vision, ou une histoire qui te tient à cœur. Essaie de transmettre ton enthousiasme et de les faire réfléchir.',
'Les leaders inspirent. Ils partagent une vision qui donne envie aux autres d''agir. Tu n''as pas besoin d''un titre pour inspirer : tes idées et ton énergie suffisent.',
'Entraîne-toi à exprimer tes convictions avec passion. L''inspiration est contagieuse.',
'["Tu développeras ton charisme","Tu influenceras positivement les autres","Tu renforceras tes convictions"]',
'Inspiration, Communication, Vision',
'leadership', 100, 'fr', true, 'leader'),

('LEAD-03', 'DÉLÈGUE UNE TÂCHE',
'Identifie une tâche que tu fais habituellement seul(e) et confie-la à quelqu''un d''autre. Donne des instructions claires, puis laisse faire. Résiste à l''envie de tout contrôler.',
'Tout faire seul ne marche pas à grande échelle. Les meilleurs leaders s''entourent de gens compétents et leur font confiance. Déléguer est une compétence qui s''apprend.',
'Pratique la délégation régulièrement. C''est inconfortable au début mais essentiel.',
'["Tu pourras gérer des projets plus grands","Tu développeras les autres","Tu gagneras du temps"]',
'Délégation, Confiance, Efficacité',
'leadership', 100, 'fr', true, 'leader'),

('LEAD-04', 'DONNE UN FEEDBACK CONSTRUCTIF',
'Donne un retour constructif à quelqu''un sur son travail ou comportement. Utilise la méthode : 1) Ce qui va bien, 2) Ce qui pourrait être amélioré (avec suggestions), 3) Encouragement.',
'Le feedback bien donné fait grandir les gens. Mal donné, il les blesse. Les grands leaders maîtrisent l''art du feedback : honnête mais bienveillant, critique mais constructif.',
'Pratique le feedback régulièrement. C''est un cadeau quand c''est bien fait.',
'["Tu aideras les autres à progresser","Tu seras respecté pour ton honnêteté","Tu amélioreras tes relations"]',
'Feedback, Communication, Développement',
'leadership', 100, 'fr', true, 'leader'),

('LEAD-05', 'GÈRE UN MINI-CONFLIT',
'Si tu observes ou es impliqué dans un désaccord/tension, joue le rôle de médiateur. Écoute les deux parties, identifie le vrai problème, propose une solution où tout le monde gagne quelque chose.',
'Les conflits sont normaux mais la façon de les gérer fait la différence. Les leaders ne fuient pas les conflits, ils les transforment en opportunités de clarification et de rapprochement.',
'Apprends à voir les conflits comme des opportunités, pas des problèmes.',
'["Tu seras un pacificateur respecté","Tu amélioreras l''ambiance autour de toi","Tu développeras ton intelligence émotionnelle"]',
'Médiation, Résolution, Diplomatie',
'leadership', 100, 'fr', true, 'leader'),

('LEAD-06', 'RECONNAIS LE MÉRITE DES AUTRES',
'Aujourd''hui, félicite publiquement quelqu''un pour son travail ou sa contribution. Sois spécifique sur ce qu''il/elle a bien fait.',
'Les grands leaders mettent les autres en lumière. Reconnaître le mérite motive, crée de la loyauté, et ne te diminue pas. Au contraire, ça te grandit.',
'Fais de la reconnaissance une habitude quotidienne. Les gens ne l''oublient pas.',
'["Tu créeras de la loyauté","Tu motiveras ton entourage","Tu seras apprécié comme leader"]',
'Reconnaissance, Motivation, Humilité',
'leadership', 100, 'fr', true, 'leader'),

('LEAD-07', 'ASSUME UNE DÉCISION DIFFICILE',
'Identifie une décision que tu repousses par peur ou inconfort. Prends-la aujourd''hui. Assume les conséquences, bonnes ou mauvaises.',
'Les leaders décident quand les autres hésitent. Toutes les décisions comportent des risques. L''indécision est souvent pire qu''une décision imparfaite.',
'Entraîne-toi à décider rapidement avec les infos disponibles. La perfection n''existe pas.',
'["Tu gagneras le respect","Tu avanceras plus vite","Tu développeras ta confiance"]',
'Décision, Courage, Responsabilité',
'leadership', 100, 'fr', true, 'leader'),

('LEAD-08', 'MENTOR QUELQU''UN',
'Identifie quelqu''un de moins expérimenté que toi dans un domaine (camarade plus jeune, collègue nouveau...). Offre-lui ton aide ou tes conseils sur quelque chose que tu maîtrises.',
'Enseigner est le meilleur moyen d''apprendre. En aidant les autres, tu renforces tes propres compétences et tu crées des relations de confiance. Les leaders développent les autres.',
'Trouve régulièrement des occasions de partager ton savoir.',
'["Tu renforceras tes compétences","Tu créeras des alliés","Tu te sentiras utile"]',
'Mentorat, Générosité, Enseignement',
'leadership', 100, 'fr', true, 'leader'),

('LEAD-09', 'DEMANDE DU FEEDBACK SUR TON LEADERSHIP',
'Demande à 2-3 personnes de confiance : "Comment je pourrais être un meilleur leader/collègue/ami ?" Écoute vraiment leur réponse sans te justifier.',
'Les meilleurs leaders cherchent le feedback. Ils savent qu''ils ont des angles morts. Demander humblement comment s''améliorer est un signe de force, pas de faiblesse.',
'Demande du feedback régulièrement à des personnes différentes.',
'["Tu découvriras tes angles morts","Tu t''amélioreras rapidement","Tu montreras ton humilité"]',
'Humilité, Amélioration, Écoute',
'leadership', 100, 'fr', true, 'leader'),

('LEAD-10', 'MÈNE UN MINI-PROJET',
'Lance un petit projet cette semaine (organiser quelque chose, créer quelque chose, résoudre un problème). Définis l''objectif, planifie les étapes, et mène-le jusqu''au bout.',
'Le leadership se pratique en menant des projets. Plus tu en mènes, plus tu apprends. Commence petit pour apprendre les bases.',
'Lance régulièrement des projets, même petits. C''est ton terrain d''entraînement.',
'["Tu apprendras la gestion de projet","Tu auras des résultats concrets","Tu gagneras en confiance"]',
'Projet, Action, Résultat',
'leadership', 100, 'fr', true, 'leader')
ON CONFLICT (id) DO UPDATE SET 
  titre = EXCLUDED.titre,
  instruction = EXCLUDED.instruction,
  lecon_strategique = EXCLUDED.lecon_strategique,
  conseil_continuite = EXCLUDED.conseil_continuite,
  impact_long_terme = EXCLUDED.impact_long_terme,
  objectifs = EXCLUDED.objectifs,
  category = EXCLUDED.category,
  xp = EXCLUDED.xp,
  age_level = EXCLUDED.age_level;

-- ============================================
-- FINANCE PERSONNELLE (10 défis)
-- ============================================

INSERT INTO daily_challenge_templates (id, titre, instruction, lecon_strategique, conseil_continuite, impact_long_terme, objectifs, category, xp, language, is_active, age_level)
VALUES 
('FINA-01', 'TRACE TES DÉPENSES 7 JOURS',
'Pendant 7 jours, note TOUTES tes dépenses, même les petites (café, snack, app...). À la fin, catégorise : besoins vs envies. Analyse : où va vraiment ton argent ?',
'On ne peut pas gérer ce qu''on ne mesure pas. La plupart des gens n''ont aucune idée de où va leur argent. Cette conscience est le premier pas vers le contrôle.',
'Garde cette habitude 1 mois complet. Tu seras surpris des patterns.',
'["Tu sauras où va ton argent","Tu identifieras les fuites","Tu pourras optimiser"]',
'Budget, Conscience, Contrôle',
'finance', 100, 'fr', true, 'leader'),

('FINA-02', 'CRÉE TON PREMIER BUDGET',
'Avec les données de ta semaine de tracking, crée un budget mensuel simple : Revenus - Besoins - Envies - Épargne. Fixe-toi un objectif d''épargne, même petit.',
'Un budget n''est pas une prison, c''est une boussole. Il te dit où tu en es et t''aide à faire des choix. Les gens riches ne sont pas ceux qui gagnent le plus, mais ceux qui gèrent le mieux.',
'Révise ton budget chaque mois et ajuste selon ta réalité.',
'["Tu contrôleras ton argent","Tu atteindras tes objectifs","Tu éviteras le stress financier"]',
'Budget, Planification, Objectifs',
'finance', 100, 'fr', true, 'leader'),

('FINA-03', 'LE DÉFI DES 48 HEURES',
'Cette semaine, chaque fois que tu veux acheter quelque chose qui n''est pas un besoin, attends 48h. Après 48h, demande-toi : je le veux toujours ? Combien d''achats as-tu évités ?',
'Les achats impulsifs sont l''ennemi de l''épargne. La règle des 48h élimine les envies passagères. Si tu la veux encore après 48h, c''est peut-être un vrai désir.',
'Fais de la règle des 48h une habitude permanente pour les achats non essentiels.',
'["Tu économiseras beaucoup","Tu éviteras les regrets","Tu consommeras plus consciemment"]',
'Impulsion, Épargne, Conscience',
'finance', 100, 'fr', true, 'leader'),

('FINA-04', 'CALCULE TON TAUX HORAIRE RÉEL',
'Si tu as un job/argent de poche, calcule combien tu gagnes par heure réellement. Puis, pour chaque achat, calcule combien d''heures de travail il représente. Ça change ta perspective ?',
'Voir les prix en heures de travail change tout. Ce jean à 50€ = 5h de travail. Ce café à 4€ = 25 min. Est-ce que ça vaut vraiment ce temps de ta vie ?',
'Pense en heures de travail avant chaque achat. Ça aide à prioriser.',
'["Tu valoriseras plus ton argent","Tu feras des choix plus conscients","Tu dépenseras pour ce qui compte"]',
'Valeur, Perspective, Priorités',
'finance', 100, 'fr', true, 'leader'),

('FINA-05', 'OUVRE UN COMPTE ÉPARGNE',
'Si tu n''en as pas, renseigne-toi sur comment ouvrir un compte épargne (Livret A, Livret Jeune...). Si tu en as déjà un, mets-y quelque chose cette semaine, même 10€.',
'L''épargne est le fondement de la liberté financière. Avoir de l''argent de côté = avoir des options. Commence petit, l''important est de commencer.',
'Mets de côté un petit montant chaque mois, automatiquement si possible.',
'["Tu construiras une sécurité","Tu prendras de bonnes habitudes","Tu seras préparé pour l''avenir"]',
'Épargne, Sécurité, Habitude',
'finance', 100, 'fr', true, 'leader'),

('FINA-06', 'SIMULE LES INTÉRÊTS COMPOSÉS',
'Utilise un simulateur en ligne. Simule : 50€/mois pendant 40 ans à 7%. Compare avec 100€/mois pendant 20 ans. Note ta surprise et ce que tu apprends.',
'Les intérêts composés = les intérêts de tes intérêts. C''est exponentiel avec le temps. Einstein appelait ça "la 8ème merveille du monde". Commencer TÔT est crucial.',
'Comprends ce principe et mets-le en action dès que possible.',
'["Tu comprendras la puissance du temps","Tu seras motivé à commencer tôt","Tu optimiseras ton futur"]',
'Intérêts composés, Temps, Investissement',
'finance', 100, 'fr', true, 'leader'),

('FINA-07', 'APPRENDS UN CONCEPT FINANCIER',
'Choisis un concept financier que tu ne maîtrises pas (inflation, actions, obligations, ETF, cryptos, impôts...). Fais 20 minutes de recherches. Note ce que tu apprends.',
'La finance n''est pas enseignée à l''école mais elle impacte toute ta vie. Chaque concept que tu maîtrises te donne plus de pouvoir sur ton avenir.',
'Apprends un nouveau concept chaque semaine. Tu deviendras financièrement cultivé.',
'["Tu prendras de meilleures décisions","Tu ne te feras pas arnaquer","Tu optimiseras tes finances"]',
'Éducation financière, Culture, Autonomie',
'finance', 100, 'fr', true, 'leader'),

('FINA-08', 'NÉGOCIE QUELQUE CHOSE',
'Cette semaine, négocie quelque chose : le prix d''un objet d''occasion, un service, un tarif... La pire réponse est "non", et tu auras pratiqué.',
'La négociation est une compétence de vie. Tout est négociable : salaires, prix, conditions... Les gens qui négocient obtiennent plus. Ça s''apprend en pratiquant.',
'Ose négocier régulièrement. Tu seras surpris de ce que tu obtiens.',
'["Tu obtiendras de meilleures conditions","Tu économiseras de l''argent","Tu développeras ta confiance"]',
'Négociation, Économies, Courage',
'finance', 100, 'fr', true, 'leader'),

('FINA-09', 'IDENTIFIE TES FUITES D''ARGENT',
'Revois tes dépenses des 3 derniers mois. Identifie 3 "fuites" : abonnements oubliés, achats répétitifs évitables, frais inutiles. Supprime ou réduis-les.',
'Les petites fuites font les grands trous. 10€/mois de trucs inutiles = 120€/an = 1200€ en 10 ans. Colmater les fuites est le moyen le plus facile d''épargner plus.',
'Fais cet audit tous les 3 mois. De nouvelles fuites apparaissent régulièrement.',
'["Tu récupéreras de l''argent perdu","Tu simplifieras ta vie","Tu épargneras sans effort"]',
'Optimisation, Audit, Efficacité',
'finance', 100, 'fr', true, 'leader'),

('FINA-10', 'OBJECTIF FINANCIER À 1 AN',
'Fixe-toi un objectif financier atteignable en 1 an : épargner X€, acheter quelque chose d''important, rembourser quelque chose... Décompose en étapes mensuelles.',
'Un objectif sans plan n''est qu''un vœu. Décomposer en petites étapes rend l''objectif atteignable et mesurable. Chaque mois, tu vois ta progression.',
'Choisis toujours un objectif financier en cours. Ça guide tes décisions.',
'["Tu atteindras ton objectif","Tu développeras la discipline","Tu gagneras en confiance financière"]',
'Objectifs, Planification, Discipline',
'finance', 100, 'fr', true, 'leader')
ON CONFLICT (id) DO UPDATE SET 
  titre = EXCLUDED.titre,
  instruction = EXCLUDED.instruction,
  lecon_strategique = EXCLUDED.lecon_strategique,
  conseil_continuite = EXCLUDED.conseil_continuite,
  impact_long_terme = EXCLUDED.impact_long_terme,
  objectifs = EXCLUDED.objectifs,
  category = EXCLUDED.category,
  xp = EXCLUDED.xp,
  age_level = EXCLUDED.age_level;

-- ============================================
-- MONDE PROFESSIONNEL (10 défis)
-- ============================================

INSERT INTO daily_challenge_templates (id, titre, instruction, lecon_strategique, conseil_continuite, impact_long_terme, objectifs, category, xp, language, is_active, age_level)
VALUES 
('PROF-01', 'CRÉE OU AMÉLIORE TON CV',
'Crée (ou améliore) ton CV : coordonnées, formation, expériences (jobs, stages, bénévolat, projets perso), compétences, langues. 1 page max. Utilise des verbes d''action.',
'Ton CV est ta carte de visite professionnelle. Un recruteur passe 6 secondes dessus. Il doit être clair, lisible, et montrer ta valeur. Pas de pavés de texte !',
'Fais relire ton CV par un adulte ou utilise des templates pro.',
'["Tu seras prêt pour les opportunités","Tu te présenteras professionnellement","Tu gagneras en confiance"]',
'CV, Présentation, Préparation',
'professional', 100, 'fr', true, 'leader'),

('PROF-02', 'PRÉPARE TON PITCH',
'Écris et répète un pitch de 2 minutes sur toi : Qui tu es, 2-3 expériences/compétences clés, tes objectifs. Enregistre-toi et améliore jusqu''à ce que ce soit fluide.',
'"Parlez-moi de vous" est la question n°1 en entretien. Avoir un pitch préparé te donne confiance et fait bonne impression. Ni trop long, ni récité comme un robot.',
'Adapte ton pitch selon le contexte mais garde la structure.',
'["Tu seras prêt pour les entretiens","Tu feras bonne impression","Tu te présenteras avec assurance"]',
'Pitch, Entretien, Communication',
'professional', 100, 'fr', true, 'leader'),

('PROF-03', 'CRÉE TON PROFIL LINKEDIN',
'Crée (ou optimise) ton profil LinkedIn : photo pro, titre accrocheur (pas juste "Étudiant"), résumé qui montre ta valeur, expériences détaillées.',
'LinkedIn est l''outil n°1 du networking professionnel. Les recruteurs y vont systématiquement. Un bon profil te rend visible et crédible.',
'Mets à jour ton LinkedIn régulièrement avec tes nouvelles expériences.',
'["Tu seras visible professionnellement","Tu pourras networker efficacement","Tu attireras des opportunités"]',
'LinkedIn, Présence pro, Visibilité',
'professional', 100, 'fr', true, 'leader'),

('PROF-04', 'CARTOGRAPHIE TON RÉSEAU',
'Liste tous les adultes que tu connais (famille, amis de parents, profs, anciens collègues...). Pour chacun, note son métier/secteur. Tu as déjà un réseau plus grand que tu ne penses !',
'70-80% des opportunités ne sont jamais publiées. Elles circulent par le bouche-à-oreille. Ton réseau = tes antennes. Prends conscience de ce que tu as déjà.',
'Entretiens tes contacts. Un message de temps en temps suffit.',
'["Tu verras les opportunités cachées","Tu utiliseras mieux tes contacts","Tu développeras ton réseau"]',
'Networking, Contacts, Opportunités',
'professional', 100, 'fr', true, 'leader'),

('PROF-05', 'CONTACTE UN PROFESSIONNEL',
'Identifie quelqu''un sur LinkedIn ou dans ton réseau qui a un parcours intéressant. Envoie-lui un message poli demandant 15 minutes de son temps pour des conseils.',
'Les gens aiment aider et parler de leur parcours. La plupart des sollicitations polies reçoivent une réponse positive. C''est ainsi que se crée un réseau.',
'Contacte régulièrement des professionnels. 1 sur 3 répondra positivement.',
'["Tu créeras des contacts précieux","Tu obtiendras des conseils","Tu développeras ton réseau"]',
'Networking, Initiative, Contacts',
'professional', 100, 'fr', true, 'leader'),

('PROF-06', 'SIMULE UN ENTRETIEN',
'Demande à un adulte de te faire passer un faux entretien. Prépare les questions classiques : "Parlez-moi de vous", "Vos qualités/défauts", "Pourquoi ce poste", "Des questions ?"',
'La pratique élimine le stress. Les questions d''entretien sont prévisibles. En les pratiquant, tu seras calme et confiant le jour J.',
'Fais plusieurs simulations avec différentes personnes.',
'["Tu seras moins stressé","Tu répondras mieux","Tu augmenteras tes chances"]',
'Entretien, Préparation, Confiance',
'professional', 100, 'fr', true, 'leader'),

('PROF-07', 'APPRENDS LES CODES PROS',
'Renseigne-toi sur les codes du monde professionnel : comment écrire un email pro, les règles de réunion, le dress code selon les secteurs, les erreurs à éviter...',
'Le monde pro a ses propres codes. Ne pas les connaître peut te faire paraître amateur. Les maîtriser te donne un avantage sur les autres débutants.',
'Observe les pros autour de toi et apprends leurs codes.',
'["Tu paraîtras professionnel","Tu éviteras les faux pas","Tu t''intégreras plus facilement"]',
'Codes, Professionnalisme, Intégration',
'professional', 100, 'fr', true, 'leader'),

('PROF-08', 'ÉCRIS UN EMAIL PRO',
'Rédige un email professionnel parfait : objet clair, salutation appropriée, paragraphes courts, demande/action claire, formule de politesse adaptée, signature pro.',
'L''email est ton image écrite. Un email mal écrit te dessert. Un email bien écrit inspire confiance et professionnalisme. Maîtrise cet art.',
'Relis toujours tes emails pro avant d''envoyer. Les erreurs coûtent cher.',
'["Tu communiqueras professionnellement","Tu seras pris au sérieux","Tu éviteras les malentendus"]',
'Email, Communication, Professionnalisme',
'professional', 100, 'fr', true, 'leader'),

('PROF-09', 'INTERVIEW UN JUNIOR',
'Trouve quelqu''un qui a commencé à travailler dans les 2 dernières années. Demande : Qu''est-ce qui t''a surpris ? Qu''aurais-tu aimé savoir avant ? Quels conseils ?',
'Les juniors récents ont la mémoire fraîche de ce qui était difficile. Leurs conseils sont souvent plus pertinents que ceux des seniors qui ont oublié.',
'Parle à plusieurs juniors de différents secteurs.',
'["Tu auras des conseils concrets","Tu éviteras des erreurs","Tu seras mieux préparé"]',
'Conseil, Préparation, Réalisme',
'professional', 100, 'fr', true, 'leader'),

('PROF-10', 'PLANIFIE TES 90 PREMIERS JOURS',
'Imagine que tu commences un job/stage lundi. Planifie tes 90 premiers jours : Semaines 1-2 (observer, apprendre), Semaines 3-6 (premiers projets), Semaines 7-12 (apporter de la valeur).',
'Les 90 premiers jours définissent ta réputation. Arrive avec un plan, pas avec l''idée de "voir comment ça se passe". Sois intentionnel dès le départ.',
'Applique cette logique à chaque nouvelle situation (école, job, équipe...).',
'["Tu feras bonne impression","Tu t''intégreras plus vite","Tu apporteras de la valeur rapidement"]',
'Intégration, Planification, Impact',
'professional', 100, 'fr', true, 'leader')
ON CONFLICT (id) DO UPDATE SET 
  titre = EXCLUDED.titre,
  instruction = EXCLUDED.instruction,
  lecon_strategique = EXCLUDED.lecon_strategique,
  conseil_continuite = EXCLUDED.conseil_continuite,
  impact_long_terme = EXCLUDED.impact_long_terme,
  objectifs = EXCLUDED.objectifs,
  category = EXCLUDED.category,
  xp = EXCLUDED.xp,
  age_level = EXCLUDED.age_level;

