-- Mise à jour CONC-01-FR : PAS DE TÉLÉPHONE PENDANT 1H → 2H
UPDATE daily_challenge_templates
SET 
    titre = 'PAS DE TÉLÉPHONE PENDANT 2H',
    instruction = E'Aujourd''hui, éteins ton téléphone (ou mets-le dans une autre pièce) pendant 2 HEURES COMPLÈTES. Fais autre chose !\nIdées :\n• Joue\n• Lis\n• Dessine\n• Parle avec ta famille',
    lecon_strategique = 'Les gens qui fabriquent les téléphones veulent que tu passes du temps dessus pour devenir dépendant du téléphone. Quand tu t''éteins, ton cerveau respire et tu te reconnectes à la vraie vie. Liberté = pouvoir !',
    conseil_continuite = 'Si tu te déconnectes 2 heures par jour pendant 1 semaine, tu réaliseras combien de temps tu gagnes et comme tu te sens mieux. Se déconnecter = vivre !'
WHERE id = 'CONC-01-FR';

-- Mise à jour CONC-01-EN : NO PHONE FOR 1 HOUR → 2 HOURS
UPDATE daily_challenge_templates
SET 
    titre = 'NO PHONE FOR 2 HOURS',
    instruction = E'Today, turn off your phone (or put it in another room) for 2 FULL HOURS. Do something else!\nIdeas:\n• Play\n• Read\n• Draw\n• Talk with family',
    lecon_strategique = 'The people who make phones want you to spend time on them to become dependent on the phone. When you turn it off, your brain breathes and you reconnect with real life. Freedom = power!',
    conseil_continuite = 'If you disconnect 2 hours a day for 1 week, you''ll realize how much time you gain and how much better you feel. Disconnecting = living!'
WHERE id = 'CONC-01-EN';

