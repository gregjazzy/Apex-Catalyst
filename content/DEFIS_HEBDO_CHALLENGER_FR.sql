-- DÉFIS HEBDO CHALLENGER (13-15 ans) - 40 défis
-- À exécuter sur Supabase

-- ============================================
-- ESPRIT CRITIQUE (10 défis)
-- ============================================

INSERT INTO daily_challenge_templates (id, titre, instruction, lecon_strategique, conseil_continuite, impact_long_terme, objectifs, category, xp, language, is_active, age_level)
VALUES 
('CRIT-01', 'VÉRIFIE UNE INFO VIRALE', 
'Tu as vu une info surprenante sur les réseaux cette semaine. Avant de la croire ou de la partager, applique la méthode SIFT : Stop (ne partage pas), Investigate (cherche qui est la source), Find (trouve d''autres sources), Trace (remonte à l''origine). Note ce que tu découvres.',
'Les fake news jouent sur tes émotions pour que tu partages sans réfléchir. Plus c''est choquant, plus tu dois te méfier. Les vraies infos sont rarement "INCROYABLE" ou "URGENT". Vérifier prend 2 minutes et te rend plus intelligent que 90% des gens.',
'Chaque semaine, choisis une info "trop belle pour être vraie" et vérifie-la. Tu développeras un réflexe automatique.',
'["Tu deviendras quelqu''un qu''on ne peut pas manipuler","Tu gagneras la confiance des autres car tu ne partages que des infos fiables","Tu développeras un esprit analytique précieux dans tous les domaines"]',
'Esprit critique, Recherche, Discernement',
'critical_thinking', 75, 'fr', true, 'challenger'),

('CRIT-02', 'IDENTIFIE UN BIAIS CHEZ TOI',
'Aujourd''hui, observe tes propres pensées et décisions. Repère un moment où tu as peut-être eu un biais : confirmation (chercher ce qui confirme ton opinion), effet de halo (juger sur une première impression), conformisme (suivre le groupe). Note-le honnêtement.',
'Notre cerveau utilise des raccourcis qui nous trompent souvent. Reconnaître ses propres biais est le signe d''une vraie intelligence. Les personnes qui réussissent sont celles qui questionnent leurs propres certitudes.',
'Tiens un "journal de biais" pendant un mois. Tu seras surpris de voir à quel point ton cerveau te joue des tours.',
'["Tu prendras de meilleures décisions","Tu seras plus humble et ouvert aux autres points de vue","Tu éviteras des erreurs coûteuses dans ta vie"]',
'Introspection, Esprit critique, Lucidité',
'critical_thinking', 75, 'fr', true, 'challenger'),

('CRIT-03', 'DÉFENDS LE POINT DE VUE OPPOSÉ',
'Choisis une opinion que tu as (sur un sujet, une personne, une tendance). Maintenant, trouve 3 arguments SOLIDES pour le point de vue opposé. Écris-les sérieusement, comme si tu devais convaincre quelqu''un.',
'Les personnes intelligentes peuvent défendre des positions qu''elles ne partagent pas. Cet exercice élargit ta vision et te rend plus difficile à manipuler. Tu comprendras mieux les autres et tes propres arguments seront plus forts.',
'Fais cet exercice chaque fois que tu as une opinion forte. "Et si j''avais tort ?" est la question des génies.',
'["Tu seras plus nuancé et moins dogmatique","Tu gagneras le respect dans les débats","Tu éviteras les conflits inutiles en comprenant les autres"]',
'Ouverture d''esprit, Argumentation, Empathie',
'critical_thinking', 75, 'fr', true, 'challenger'),

('CRIT-04', 'REPÈRE UN SOPHISME',
'Dans une discussion, une pub, une vidéo ou un article, repère un sophisme (argument trompeur) : attaque personnelle, faux dilemme, appel à la popularité, homme de paille... Note-le et explique pourquoi c''est trompeur.',
'Les sophismes sont partout : pubs, politiques, influenceurs. Savoir les repérer te rend imperméable à la manipulation. Un argument n''est pas valide juste parce qu''il semble convaincant.',
'Deviens un "chasseur de sophismes". Plus tu en repères, plus ton esprit critique se muscle.',
'["Tu ne te feras plus avoir par les beaux parleurs","Tu construiras des arguments solides","Tu seras respecté pour ta lucidité"]',
'Logique, Analyse, Protection mentale',
'critical_thinking', 75, 'fr', true, 'challenger'),

('CRIT-05', 'QUESTIONNE UNE CROYANCE POPULAIRE',
'Choisis quelque chose que "tout le monde croit" (une idée reçue, une superstition, une "vérité" répétée). Fais des recherches : est-ce vraiment vrai ? D''où ça vient ? Note tes découvertes.',
'Beaucoup de "vérités" sont des mythes répétés. "On n''utilise que 10% de notre cerveau" (faux), "Les caméléons changent de couleur pour se camoufler" (faux)... Questionner ce que "tout le monde sait" est le début de la vraie connaissance.',
'Garde une liste des mythes que tu as débunkés. Tu seras surpris de combien de fausses croyances tu avais.',
'["Tu auras des connaissances plus solides que les autres","Tu impressionneras par ta culture","Tu ne répéteras plus de bêtises"]',
'Curiosité, Recherche, Culture générale',
'critical_thinking', 75, 'fr', true, 'challenger'),

('CRIT-06', 'ANALYSE UNE PUB',
'Regarde attentivement une publicité (TV, réseaux, affiche). Décortique-la : quelles émotions essaie-t-elle de déclencher ? Quelles techniques utilise-t-elle ? Que ne te dit-elle PAS sur le produit ?',
'Les pubs dépensent des millions pour te manipuler : peur, désir, appartenance, urgence... Comprendre leurs techniques te rend libre. Tu achèteras ce que TU veux, pas ce qu''on te fait vouloir.',
'Analyse une pub par semaine. Tu verras, après quelques mois, les techniques te sauteront aux yeux automatiquement.',
'["Tu dépenseras ton argent plus intelligemment","Tu seras moins influençable","Tu comprendras comment fonctionne le marketing"]',
'Analyse, Consommation responsable, Liberté',
'critical_thinking', 75, 'fr', true, 'challenger'),

('CRIT-07', 'CHERCHE LA SOURCE ORIGINALE',
'Trouve une statistique ou un fait cité dans un article ou une vidéo. Remonte à la source originale : d''où ça vient vraiment ? L''étude existe-t-elle ? Dit-elle vraiment ça ? Note ce que tu découvres.',
'Les chiffres sont souvent déformés, sortis de leur contexte, ou carrément inventés. "80% des gens pensent que..." Qui a fait ce sondage ? Auprès de qui ? Comment ? Remonter aux sources est le superpower de l''esprit critique.',
'Chaque fois que tu vois un chiffre impressionnant, demande-toi : source ? méthode ? contexte ?',
'["Tu ne te feras plus avoir par les statistiques bidon","Tu auras des arguments solides","Tu seras une source fiable pour les autres"]',
'Recherche, Rigueur, Fiabilité',
'critical_thinking', 75, 'fr', true, 'challenger'),

('CRIT-08', 'ÉCOUTE UN AVIS QUE TU DÉTESTES',
'Trouve un contenu (vidéo, podcast, article) qui défend un point de vue que tu trouves stupide ou révoltant. Écoute-le EN ENTIER avec l''esprit ouvert. Note : y a-t-il un seul point valide ? Pourquoi ces gens pensent-ils ça ?',
'Vivre dans une bulle d''opinions similaires rend bête. Même les idées qu''on déteste ont parfois un fond de vérité ou une logique interne. Comprendre ≠ être d''accord. Mais comprendre te rend plus fort.',
'Expose-toi régulièrement à des idées différentes des tiennes. Ta pensée s''enrichira.',
'["Tu seras difficile à déstabiliser dans un débat","Tu comprendras mieux la complexité du monde","Tu éviteras le piège des extrêmes"]',
'Ouverture, Tolérance, Maturité',
'critical_thinking', 75, 'fr', true, 'challenger'),

('CRIT-09', 'REPÈRE LE CLICKBAIT',
'Aujourd''hui, note 5 titres d''articles ou vidéos qui utilisent le clickbait (titre racoleur pour te faire cliquer). Pour chacun, explique la technique : mystère, promesse exagérée, émotion, urgence...',
'"Cette astuce va CHANGER ta vie", "Tu ne vas PAS croire ce qui...", "Les médecins DÉTESTENT cette méthode"... Le clickbait joue sur ta curiosité et tes émotions. Le contenu est rarement à la hauteur du titre.',
'Avant de cliquer, demande-toi : ce titre joue-t-il sur mes émotions ? Le contenu vaudra-t-il vraiment mon temps ?',
'["Tu perdras moins de temps sur du contenu médiocre","Tu repéreras les arnaques","Tu choisiras mieux ce que tu consommes"]',
'Discernement, Gestion du temps, Protection',
'critical_thinking', 75, 'fr', true, 'challenger'),

('CRIT-10', 'CRÉE TA CHECKLIST ANTI-MANIPULATION',
'Crée ta propre checklist de 5-7 questions à te poser AVANT de croire une info, acheter quelque chose, ou prendre une décision influencée par quelqu''un. Garde-la sur ton téléphone.',
'Une checklist personnelle est un outil puissant. Elle t''oblige à ralentir et réfléchir avant d''agir impulsivement. Les meilleurs décideurs ont des systèmes pour éviter les erreurs.',
'Utilise ta checklist pendant 1 mois. Améliore-la avec l''expérience. Elle deviendra un réflexe.',
'["Tu prendras de meilleures décisions","Tu éviteras les regrets","Tu seras plus difficile à manipuler"]',
'Système personnel, Décision, Autonomie',
'critical_thinking', 75, 'fr', true, 'challenger')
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
-- CRÉATIVITÉ (10 défis)
-- ============================================

INSERT INTO daily_challenge_templates (id, titre, instruction, lecon_strategique, conseil_continuite, impact_long_terme, objectifs, category, xp, language, is_active, age_level)
VALUES 
('CREA-01', 'GÉNÈRE 20 IDÉES EN 10 MINUTES',
'Choisis un problème simple (comment améliorer les cours ? ta chambre ? une app que tu utilises ?). En 10 minutes chrono, note 20 idées. PAS DE JUGEMENT pendant l''exercice. La quantité d''abord, la qualité viendra.',
'Le secret de la créativité : la quantité mène à la qualité. Les 5 premières idées sont banales. Les 10 suivantes commencent à être intéressantes. Les dernières sont souvent les meilleures car ton cerveau doit creuser plus profond.',
'Fais cet exercice régulièrement sur différents sujets. Tu entraînes ton "muscle créatif".',
'["Tu trouveras des solutions que personne n''a vues","Tu seras plus innovant dans tes projets","Tu impressionneras par ta créativité"]',
'Créativité, Innovation, Productivité',
'creativity', 75, 'fr', true, 'challenger'),

('CREA-02', 'CONNEXIONS IMPOSSIBLES',
'Prends 2 objets au hasard (regarde autour de toi). Trouve 5 façons de les combiner en quelque chose de nouveau et utile. Plus c''est absurde au départ, plus c''est intéressant.',
'Les meilleures innovations viennent de connexions inattendues. Le smartphone = téléphone + ordinateur + appareil photo. Uber = taxi + app. Airbnb = hôtel + particuliers. Ton cerveau créatif adore combiner.',
'Entraîne-toi à voir des connexions partout. "Et si on combinait X et Y ?"',
'["Tu verras des opportunités que les autres ratent","Tu innoveras naturellement","Tu seras un résolveur de problèmes créatif"]',
'Innovation, Pensée latérale, Originalité',
'creativity', 75, 'fr', true, 'challenger'),

('CREA-03', 'FAIS QUELQUE CHOSE DIFFÉREMMENT',
'Choisis une activité que tu fais toujours de la même façon (te préparer le matin, faire tes devoirs, aller quelque part...). Fais-la COMPLÈTEMENT différemment aujourd''hui. Note ce que tu découvres.',
'La routine tue la créativité. Changer ses habitudes force le cerveau à s''adapter et crée de nouvelles connexions neuronales. Les créatifs cultivent le changement et l''inconfort.',
'Une fois par semaine, change quelque chose dans ta routine. Tu resteras mentalement agile.',
'["Tu sortiras facilement de ta zone de confort","Tu t''adapteras mieux au changement","Tu auras plus d''idées originales"]',
'Adaptabilité, Nouveauté, Flexibilité',
'creativity', 75, 'fr', true, 'challenger'),

('CREA-04', 'RÉSOUS À L''ENVERS',
'Prends un problème que tu as. Au lieu de chercher "comment résoudre X", demande-toi "comment EMPIRER X au maximum ?" Liste 5 façons d''empirer. Puis inverse chaque idée pour trouver des solutions.',
'Parfois, penser à l''envers débloque des solutions invisibles autrement. C''est la technique de l''inversion. Si "rendre les cours ennuyeux" = "parler en monotone", alors l''inverse = "varier le ton et le rythme".',
'Utilise cette technique chaque fois que tu es bloqué. Elle marche à tous les coups.',
'["Tu résoudras des problèmes que les autres trouvent impossibles","Tu penseras différemment","Tu trouveras des angles originaux"]',
'Résolution de problèmes, Pensée inversée, Innovation',
'creativity', 75, 'fr', true, 'challenger'),

('CREA-05', 'CONTRAINTE CRÉATIVE',
'Crée quelque chose (dessin, texte, vidéo, projet...) avec une CONTRAINTE absurde : utiliser seulement 3 couleurs, écrire sans la lettre "e", faire en 5 minutes max... Note comment la contrainte t''a forcé à être créatif.',
'Paradoxe : les contraintes BOOSTENT la créativité ! Quand tout est possible, on est paralysé. Les limites forcent à trouver des solutions ingénieuses. Twitter a créé un genre littéraire avec 140 caractères.',
'Impose-toi des contraintes artificielles dans tes projets. Tu seras surpris des résultats.',
'["Tu créeras sous pression","Tu trouveras des solutions élégantes","Tu te débloqueras plus facilement"]',
'Créativité, Contraintes, Ingéniosité',
'creativity', 75, 'fr', true, 'challenger'),

('CREA-06', 'COPIE PUIS TRANSFORME',
'Choisis une œuvre que tu admires (chanson, vidéo, design, texte...). Analyse ce qui la rend bonne. Puis crée quelque chose d''inspiré par elle, mais avec TA touche personnelle.',
'Tous les créatifs commencent par copier. "Les bons artistes copient, les grands artistes volent" (Picasso). Copier te permet d''apprendre les techniques. Transformer te rend original. C''est le processus naturel de la création.',
'Inspire-toi sans honte, puis ajoute toujours ta signature personnelle.',
'["Tu apprendras des meilleurs","Tu développeras ton style unique","Tu créeras avec plus de facilité"]',
'Inspiration, Style personnel, Création',
'creativity', 75, 'fr', true, 'challenger'),

('CREA-07', 'OBSERVE COMME UN ARTISTE',
'Passe 15 minutes à observer attentivement quelque chose de banal (un objet, un lieu, une scène). Note 10 détails que tu n''avais jamais remarqués. Dessine ou décris ce que tu vois.',
'Les créatifs voient ce que les autres ratent. Ils observent les détails, les textures, les couleurs, les comportements. Cette attention au monde nourrit leur imagination. La créativité commence par l''observation.',
'Entraîne-toi à observer vraiment, pas juste regarder. Le monde est plein de détails fascinants.',
'["Tu verras la beauté partout","Tu auras plus de matière pour créer","Tu seras plus présent et attentif"]',
'Observation, Attention, Perception',
'creativity', 75, 'fr', true, 'challenger'),

('CREA-08', 'ÉCRIS 3 FINS ALTERNATIVES',
'Prends une histoire que tu connais (film, livre, série). Écris 3 fins COMPLÈTEMENT différentes. Elles peuvent être drôles, tragiques, absurdes... Laisse ton imagination délirer.',
'Imaginer des alternatives entraîne ta créativité narrative. C''est aussi un exercice de pensée divergente : il n''y a pas UNE bonne réponse. Les créatifs explorent toutes les possibilités avant de choisir.',
'Fais ça avec les histoires que tu consommes. "Et si ça se terminait autrement ?"',
'["Tu développeras ton imagination","Tu écriras mieux","Tu verras plus de possibilités dans la vie"]',
'Imagination, Narration, Pensée divergente',
'creativity', 75, 'fr', true, 'challenger'),

('CREA-09', 'AMÉLIORE UN OBJET DU QUOTIDIEN',
'Choisis un objet banal que tu utilises (stylo, sac, chaise, app...). Imagine 5 améliorations possibles. Dessine ou décris ta version améliorée. Pense : design, fonctionnalité, écologie, fun...',
'L''innovation incrémentale = améliorer ce qui existe. 90% des inventions sont des améliorations, pas des révolutions. Regarder le quotidien avec des "yeux de designer" te rend créatif en permanence.',
'Entraîne-toi à voir les défauts et opportunités d''amélioration partout.',
'["Tu penseras comme un innovateur","Tu verras des opportunités business","Tu amélioreras ta propre vie"]',
'Design thinking, Innovation, Observation',
'creativity', 75, 'fr', true, 'challenger'),

('CREA-10', 'CRÉE SANS JUGER',
'Crée quelque chose (n''importe quoi : dessin, texte, musique, vidéo) en 30 minutes avec UNE RÈGLE : interdiction de juger ou de critiquer pendant que tu crées. Juge seulement après.',
'Le juge intérieur tue la créativité. "C''est nul", "Je n''y arriverai pas", "Les autres font mieux"... Ces pensées bloquent le flux créatif. Séparer création et jugement libère ton potentiel.',
'Crée d''abord, juge ensuite. C''est la règle d''or des créatifs professionnels.',
'["Tu créeras plus et mieux","Tu surmonteras la peur de la page blanche","Tu prendras plus de plaisir à créer"]',
'Liberté créative, Flow, Production',
'creativity', 75, 'fr', true, 'challenger')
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
-- AFFIRMATION DE SOI (10 défis)
-- ============================================

INSERT INTO daily_challenge_templates (id, titre, instruction, lecon_strategique, conseil_continuite, impact_long_terme, objectifs, category, xp, language, is_active, age_level)
VALUES 
('AFFI-01', 'DIS NON À UNE PETITE DEMANDE',
'Aujourd''hui, refuse poliment une petite demande que tu aurais normalement acceptée par facilité ou pour faire plaisir. Utilise la formule : "Non, [raison courte], mais [élément positif]."',
'Dire non est un muscle qui se développe. Commence petit pour gagner en confiance. Chaque non respectueux renforce ta capacité à poser des limites. Les gens respectent plus ceux qui savent dire non.',
'Pratique régulièrement sur des petites choses. Quand tu devras dire non sur quelque chose d''important, ce sera plus facile.',
'["Tu te respecteras davantage","Tu auras plus de temps pour ce qui compte","Les autres te respecteront plus"]',
'Affirmation, Limites, Respect de soi',
'self_assertion', 75, 'fr', true, 'challenger'),

('AFFI-02', 'EXPRIME UNE OPINION IMPOPULAIRE',
'Dans une discussion de groupe, exprime une opinion différente de la majorité (sur un sujet léger : film, musique, tendance...). Assume-la avec calme, sans te justifier pendant 10 minutes.',
'Oser être différent est la base de l''affirmation de soi. Tu n''as pas besoin que tout le monde soit d''accord avec toi. Les leaders d''opinion sont ceux qui osent penser différemment.',
'Entraîne-toi à exprimer tes vraies opinions, même quand elles sont minoritaires.',
'["Tu seras plus authentique","Tu attireras des gens qui t''apprécient vraiment","Tu développeras ton leadership"]',
'Authenticité, Courage, Indépendance',
'self_assertion', 75, 'fr', true, 'challenger'),

('AFFI-03', 'DEMANDE CE QUE TU VEUX',
'Identifie quelque chose que tu veux mais que tu n''as pas osé demander (aide, information, faveur, opportunité...). Demande-le aujourd''hui, clairement et directement.',
'"Demandez et vous recevrez." Beaucoup de gens n''obtiennent pas ce qu''ils veulent simplement parce qu''ils ne demandent pas. Le pire qu''il puisse arriver ? Un non. Et tu survis très bien à un non.',
'Fais-toi une règle : si tu veux quelque chose, demande. Le non est le point de départ de la négociation.',
'["Tu obtiendras plus de ce que tu veux","Tu créeras plus d''opportunités","Tu seras perçu comme quelqu''un de confiant"]',
'Initiative, Communication, Opportunités',
'self_assertion', 75, 'fr', true, 'challenger'),

('AFFI-04', 'ACCEPTE UN COMPLIMENT SANS MINIMISER',
'Quand quelqu''un te fait un compliment aujourd''hui, réponds simplement "Merci, ça me fait plaisir" sans minimiser ("Oh non, c''est rien", "Tu trouves ?", "Pas vraiment...").',
'Minimiser les compliments est une forme de manque de confiance. Quand tu rejettes un compliment, tu rejettes aussi l''opinion de l''autre. Accepter avec grâce montre que tu connais ta valeur.',
'Entraîne-toi à recevoir les compliments avec un simple merci sincère. C''est plus difficile qu''il n''y paraît !',
'["Tu renforceras ta confiance","Tu feras plaisir à ceux qui te complimentent","Tu intégreras mieux tes qualités"]',
'Confiance, Gratitude, Acceptation',
'self_assertion', 75, 'fr', true, 'challenger'),

('AFFI-05', 'FIXE UNE LIMITE CLAIRE',
'Identifie une situation où tes limites ne sont pas respectées (temps, espace, énergie...). Communique ta limite clairement à la personne concernée : "J''ai besoin que..." ou "Ce n''est pas OK pour moi quand..."',
'Tes limites définissent ton espace vital. Si tu ne les communiques pas, les autres ne peuvent pas les respecter. Fixer des limites n''est pas égoïste, c''est nécessaire pour des relations saines.',
'Identifie tes limites non-négociables et communique-les clairement. Les bonnes personnes les respecteront.',
'["Tu préserveras ton énergie","Tu éviteras le ressentiment","Tu auras des relations plus saines"]',
'Limites, Communication, Santé relationnelle',
'self_assertion', 75, 'fr', true, 'challenger'),

('AFFI-06', 'ASSUME UNE ERREUR PUBLIQUEMENT',
'Si tu fais une erreur aujourd''hui (ou pense à une récente), assume-la ouvertement devant les personnes concernées. Pas d''excuses, pas de justifications : "J''ai fait une erreur, voilà ce que je vais faire pour corriger."',
'Assumer ses erreurs est un signe de force, pas de faiblesse. Les gens respectent énormément ceux qui reconnaissent leurs torts. Nier ou se justifier te fait paraître faible.',
'Fais de l''honnêteté sur tes erreurs une habitude. Ta réputation d''intégrité grandira.',
'["Tu gagneras le respect des autres","Tu apprendras plus vite","Tu seras plus serein avec toi-même"]',
'Honnêteté, Responsabilité, Intégrité',
'self_assertion', 75, 'fr', true, 'challenger'),

('AFFI-07', 'PRENDS LA PAROLE EN PREMIER',
'Dans une réunion, un cours, ou un groupe, sois le/la premier(e) à prendre la parole ou à poser une question. N''attends pas que les autres se lancent.',
'Prendre la parole en premier demande du courage mais crée un précédent positif. Tu montres que tu as des choses à dire et que tu n''as pas peur. Souvent, d''autres te remercieront d''avoir brisé la glace.',
'Entraîne-toi à être "celui/celle qui commence". C''est une habitude de leader.',
'["Tu seras plus visible","Tu développeras ton leadership","Tu vaincras ta peur de parler en public"]',
'Leadership, Courage, Visibilité',
'self_assertion', 75, 'fr', true, 'challenger'),

('AFFI-08', 'REFUSE DE TE JUSTIFIER',
'Aujourd''hui, quand tu fais un choix ou donnes une opinion, ne te justifie pas pendant plus de 30 secondes. Ta réponse courte suffit. Observe la tentation de sur-expliquer.',
'Se justifier longuement montre un besoin d''approbation. Parfois, un simple "C''est mon choix" ou "Je préfère ça" suffit. Tu n''as pas besoin de convaincre tout le monde.',
'Entraîne-toi à donner des réponses courtes et assumées. La confiance se lit dans la concision.',
'["Tu paraîtras plus confiant","Tu gagneras du temps","Tu te sentiras plus libre"]',
'Confiance, Assertivité, Liberté',
'self_assertion', 75, 'fr', true, 'challenger'),

('AFFI-09', 'INITIE UNE CONVERSATION',
'Engage la conversation avec quelqu''un que tu ne connais pas bien (camarade de classe, voisin, personne dans une file d''attente...). Pose une question ou fais un commentaire pour briser la glace.',
'Initier le contact social demande du courage. La plupart des gens attendent que les autres fassent le premier pas. Être celui/celle qui initie te donne un avantage social.',
'Fais-toi une règle d''initier au moins une conversation avec un inconnu par semaine.',
'["Tu élargiras ton réseau","Tu te sentiras plus à l''aise socialement","Tu créeras plus d''opportunités"]',
'Initiative sociale, Courage, Connexion',
'self_assertion', 75, 'fr', true, 'challenger'),

('AFFI-10', 'CÉLÈBRE UNE RÉUSSITE',
'Identifie quelque chose que tu as bien fait récemment. Célèbre-le ouvertement : dis-le à quelqu''un, écris-le, fais-toi un petit plaisir. Pas de fausse modestie.',
'Reconnaître ses réussites n''est pas de la vantardise, c''est de la santé mentale. Tu dois être ton premier supporter. Si tu ne célèbres pas tes victoires, qui le fera ?',
'Tiens un "journal de victoires" et célèbre régulièrement. Ça renforce ta confiance.',
'["Tu auras plus confiance en toi","Tu seras plus motivé pour la suite","Tu attireras plus de positif"]',
'Confiance, Célébration, Positivité',
'self_assertion', 75, 'fr', true, 'challenger')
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
-- VIE DIGITALE (10 défis)
-- ============================================

INSERT INTO daily_challenge_templates (id, titre, instruction, lecon_strategique, conseil_continuite, impact_long_terme, objectifs, category, xp, language, is_active, age_level)
VALUES 
('DIGI-01', 'AUDIT TON TEMPS D''ÉCRAN',
'Vérifie ton temps d''écran réel de la semaine dernière (dans les paramètres de ton téléphone). Compare avec ce que tu pensais. Note les 3 apps où tu passes le plus de temps. Sont-elles utiles ?',
'On sous-estime toujours notre temps d''écran de 50% environ. La première étape du changement est la prise de conscience. Ces heures sont-elles investies ou perdues ?',
'Vérifie ton temps d''écran chaque dimanche. Fixe-toi des limites et observe ton évolution.',
'["Tu reprendras le contrôle de ton temps","Tu seras plus productif","Tu seras plus présent dans la vraie vie"]',
'Conscience, Temps, Contrôle',
'digital_life', 75, 'fr', true, 'challenger'),

('DIGI-02', 'UNFOLLOW 10 COMPTES',
'Fais le tri dans tes abonnements : unfollow/unsubscribe 10 comptes qui ne t''apportent rien de positif (te font sentir mal, perdre du temps, ou sont juste du bruit).',
'Ton feed est ton environnement mental. Tu deviens ce que tu consommes. Garde uniquement ce qui t''inspire, t''éduque, ou te fait vraiment rire. Le reste pollue ton cerveau.',
'Fais un tri mensuel de tes abonnements. Ton feed doit évoluer avec toi.',
'["Tu consommeras du contenu plus utile","Tu te sentiras mieux après les réseaux","Tu gagneras du temps"]',
'Curation, Bien-être digital, Qualité',
'digital_life', 75, 'fr', true, 'challenger'),

('DIGI-03', 'PREMIÈRE HEURE SANS TÉLÉPHONE',
'Demain matin, ne touche pas ton téléphone pendant la première heure après le réveil. Fais ta routine sans écran. Note comment tu te sens.',
'La première heure conditionne ta journée. Commencer par le téléphone = commencer par les urgences des autres, les notifications, le stress. Commencer sans = commencer par toi.',
'Fais de la première heure sans téléphone une habitude. Tes matins seront transformés.',
'["Tu seras plus calme le matin","Tu seras plus productif","Tu commenceras la journée pour toi"]',
'Routine, Bien-être, Productivité',
'digital_life', 75, 'fr', true, 'challenger'),

('DIGI-04', 'NOTIFICATIONS OFF',
'Désactive les notifications de toutes les apps non essentielles (garde juste appels, SMS, et vraies urgences). Vis une journée sans buzz constants. Note la différence.',
'Chaque notification te sort de ce que tu fais et te prend 20+ minutes pour te reconcentrer. Tu ne contrôles pas ton attention quand les apps peuvent t''interrompre à tout moment.',
'Garde les notifications désactivées par défaut. Consulte les apps quand TU le décides.',
'["Tu te concentreras mieux","Tu seras moins stressé","Tu reprendras le contrôle"]',
'Concentration, Contrôle, Calme',
'digital_life', 75, 'fr', true, 'challenger'),

('DIGI-05', 'CHECK TES PARAMÈTRES DE VIE PRIVÉE',
'Prends 15 minutes pour vérifier les paramètres de confidentialité de tes 3 apps principales. Qui peut voir quoi ? Quelles données sont collectées ? Resserre ce qui est trop permissif.',
'La plupart des gens ne regardent jamais leurs paramètres de vie privée. Les apps comptent là-dessus pour collecter un maximum de données. Prendre le contrôle est un acte de liberté.',
'Vérifie tes paramètres tous les 3 mois. Les apps les changent régulièrement.',
'["Tu protégeras ta vie privée","Tu seras moins pisté","Tu reprendras le contrôle de tes données"]',
'Vie privée, Sécurité, Contrôle',
'digital_life', 75, 'fr', true, 'challenger'),

('DIGI-06', 'ENTRAÎNE TON ALGORITHME',
'Pendant une semaine, ne regarde PAS les contenus qui te font te sentir mal (comparaison, envie, stress...). Like et sauvegarde uniquement les contenus vraiment utiles ou positifs. Observe le changement dans ton feed.',
'L''algorithme te donne ce que tu consommes. Si tu regardes des trucs négatifs, il t''en montrera plus. Tu peux l''entraîner à te montrer du positif en étant intentionnel dans tes interactions.',
'Sois conscient de chaque like et chaque minute passée. Tu entraînes l''algo en permanence.',
'["Ton feed deviendra plus positif","Tu te sentiras mieux en ligne","Tu consommeras du contenu qui t''élève"]',
'Algorithme, Bien-être, Intentionnalité',
'digital_life', 75, 'fr', true, 'challenger'),

('DIGI-07', 'GOOGLE-TOI',
'Tape ton nom dans Google (en navigation privée). Regarde les images aussi. C''est ce que les gens voient quand ils te cherchent. Que voudrais-tu changer ?',
'Ton identité numérique existe que tu le veuilles ou non. Autant la contrôler. Les recruteurs, les facs, les futurs amis... tout le monde googlelise tout le monde.',
'Googlise-toi régulièrement. Travaille à ce que les premiers résultats soient positifs.',
'["Tu contrôleras ta e-réputation","Tu éviteras de mauvaises surprises","Tu te présenteras mieux au monde"]',
'E-réputation, Contrôle, Image',
'digital_life', 75, 'fr', true, 'challenger'),

('DIGI-08', 'JOURNÉE DETOX MINI',
'Choisis une demi-journée ce week-end où tu n''utiliseras aucun réseau social. Mets ton téléphone en mode avion ou laisse-le dans une autre pièce. Note ce que tu fais de ce temps.',
'Le sevrage, même court, te montre à quel point tu es accro et te permet de reprendre le contrôle. Tu découvriras aussi que le monde continue sans que tu sois connecté.',
'Fais une mini detox régulièrement. Ça muscle ta capacité à vivre sans.',
'["Tu reprendras le contrôle","Tu découvriras d''autres activités","Tu prouveras que tu n''es pas dépendant"]',
'Detox, Liberté, Découverte',
'digital_life', 75, 'fr', true, 'challenger'),

('DIGI-09', 'COMPARE MOINS',
'Pendant 3 jours, chaque fois que tu te compares à quelqu''un sur les réseaux et que ça te fait sentir moins bien, note-le. À la fin, relis tes notes et rappelle-toi : tu compares tes coulisses à leur scène.',
'Les réseaux montrent le highlight reel, pas la réalité. Personne ne poste ses échecs, ses doutes, ses moments moches. La comparaison est le voleur de joie.',
'Chaque fois que tu te compares, rappelle-toi : ce que tu vois est une mise en scène.',
'["Tu te sentiras mieux avec toi-même","Tu seras moins anxieux","Tu apprécieras plus ta propre vie"]',
'Bien-être, Lucidité, Gratitude',
'digital_life', 75, 'fr', true, 'challenger'),

('DIGI-10', 'CRÉE PLUS, CONSOMME MOINS',
'Cette semaine, pour chaque heure passée à consommer du contenu (vidéos, posts...), passe 30 minutes à CRÉER quelque chose (photo, texte, vidéo, projet...). Note le ratio.',
'La consommation passive rend passif. La création active rend actif. Les personnes qui réussissent créent plus qu''elles ne consomment. Quel est ton ratio actuel ?',
'Augmente progressivement ton ratio création/consommation. Tu passeras de spectateur à acteur.',
'["Tu développeras des compétences","Tu auras quelque chose à montrer","Tu seras plus épanoui"]',
'Création, Action, Productivité',
'digital_life', 75, 'fr', true, 'challenger')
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

