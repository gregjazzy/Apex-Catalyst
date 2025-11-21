-- Templates de Défis Quotidiens (EXEMPLES)
-- À insérer dans la table daily_challenge_templates après la migration

-- Défi 1 : Application - Opérations
INSERT INTO daily_challenge_templates (title, description, challenge_type, goal, tips)
VALUES (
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
);

-- Défi 2 : Réflexion
INSERT INTO daily_challenge_templates (title, description, challenge_type, goal, tips)
VALUES (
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
);

-- Défi 3 : Créatif
INSERT INTO daily_challenge_templates (title, description, challenge_type, goal, tips)
VALUES (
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
);

-- Défi 4 : Pratique - Temps
INSERT INTO daily_challenge_templates (title, description, challenge_type, goal, tips)
VALUES (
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
);

-- Défi 5 : Application - Argent
INSERT INTO daily_challenge_templates (title, description, challenge_type, goal, tips)
VALUES (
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
);

-- Défi 6 : Réflexion - Comparaison
INSERT INTO daily_challenge_templates (title, description, challenge_type, goal, tips)
VALUES (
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
);

-- Défi 7 : Créatif - Séquences
INSERT INTO daily_challenge_templates (title, description, challenge_type, goal, tips)
VALUES (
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
);

-- Défi 8 : Pratique - Portions
INSERT INTO daily_challenge_templates (title, description, challenge_type, goal, tips)
VALUES (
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
);

-- Défi 9 : Application - Patterns
INSERT INTO daily_challenge_templates (title, description, challenge_type, goal, tips)
VALUES (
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
);

-- Défi 10 : Réflexion - Estimation
INSERT INTO daily_challenge_templates (title, description, challenge_type, goal, tips)
VALUES (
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

-- INSTRUCTIONS POUR L'UTILISATION :
-- 1. Exécuter d'abord la migration principale (daily_challenges_migration.sql)
-- 2. Exécuter ce fichier dans Supabase SQL Editor
-- 3. Les défis seront disponibles pour la génération automatique
-- 4. Vous pouvez en ajouter d'autres suivant le même format !





