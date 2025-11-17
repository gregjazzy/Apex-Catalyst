-- ═══════════════════════════════════════════════════════════════
-- 140 DÉFIS QUOTIDIENS EN ANGLAIS
-- À copier-coller dans Supabase SQL Editor
-- ═══════════════════════════════════════════════════════════════
-- IMPORTANT : Exécute d'abord le script ALTER TABLE + CREATE FUNCTION
-- avant d'exécuter ce fichier !
-- ═══════════════════════════════════════════════════════════════


-- 📱 COMMUNICATION (15 challenges) - ENGLISH TRANSLATIONS

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('COMM-01-EN', 'LISTEN WITH ATTENTION', 'Today, ALL DAY LONG, when someone speaks to you (parent, teacher, friend), listen with ATTENTION. Show your interest by looking them in the eyes, nodding your head, and letting them finish BEFORE you respond. Count to 3 in your head before speaking.', 'communication', '{"Shyness","Social difficulty","Anger management"}', '{"Social relationships","Communication","Emotion management"}', 30, 'Really listening to others is a SUPERPOWER. When you listen with attention, people feel important and respected. You saw today how they reacted differently! Those who listen well are loved and respected by everyone.', 'If you continue to listen with attention EVERY DAY for 1 week, you''ll see incredible changes in your relationships. People will listen to you more too!', '{"People will listen MORE when you speak","Your friends will trust you more","You''ll become someone people listen to and respect","You''ll make friends more easily"}', NULL, 'en');

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('COMM-02-EN', 'ASK 3 QUESTIONS', 'Today, when you talk with {best_friend}, ask them 3 REAL questions about what they''re telling you. Questions that show you''re interested.

Examples of real questions:
• "Why do you like that?"
• "How did you feel?"
• "What was the best moment?"', 'communication', '{"Shyness","Social difficulty"}', '{"Social relationships","Communication","Self-confidence"}', 30, 'Asking real questions shows others they are IMPORTANT to you. You discovered things about your friend you didn''t know! People love when you''re really interested in them. That''s how you create a REAL connection.', 'If you ask real questions to your friends every day for 1 week, you''ll discover lots of things about them and become a better friend. Try with other people too!', '{"Your friends will trust you much more","People will LOVE talking with you","You''ll discover fascinating things about others","You''ll become someone people love spending time with"}', '{"{best_friend}"}', 'en');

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
VALUES ('COMM-10-EN', 'SHARE A SECRET', 'Today, share a small secret with {best_friend} (something you like, a dream, a fear). Something true about you.

Example:
• "Actually, I''m a little scared of..."
• "My dream is to..."
• "What I really love is..."', 'communication', '{"Shyness","Social difficulty"}', '{"Trust","Social relationships","Self-confidence"}', 30, 'When you share something personal, you create REAL connections. True friendships are built on trust and authenticity. You just showed you trust your friend, and that creates a special bond.', 'If you share more personal things with your friends for 1 week, your friendships will become much stronger and more real. People love when you trust them.', '{"You''ll have deeper friendships","Your friends will trust you more","You''ll feel more understood","You''ll have friends you can talk to about anything"}', '{"{best_friend}"}', 'en');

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
• Play with {favorite_game}
• Go outside', 'emotions', '{"Anxiety","Stress","Sadness"}', '{"Emotion management","Self-care","Coping strategies"}', 30, 'Having activities that calm you is ESSENTIAL. It''s your emotional first aid kit. You just discovered your personal tool for feeling better!', 'If you use your calming activities for 1 week, you''ll have powerful tools to feel better anytime. Self-care = strength!', '{"You''ll have tools to feel better","You''ll be less overwhelmed by emotions","You''ll feel calmer more often","You''ll know how to take care of yourself"}', '{"{favorite_game}"}', 'en');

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
2. Play {favorite_game}
3. Call {best_friend}', 'organization', '{"Procrastination","Disorganization"}', '{"Organization","Planning","Time management"}', 30, 'Planning your day is what SUCCESSFUL people do. When you write what you want to do, you do 3X more things. Planning = power!', 'If you plan your day for 1 week, you''ll accomplish much more and feel prouder. Organization = efficiency!', '{"You''ll accomplish much more","You''ll feel prouder","You''ll waste less time","You''ll be more efficient"}', '{"{favorite_game}","{best_friend}"}', 'en');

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
VALUES ('SOC-10-EN', 'INVITE SOMEONE HOME', 'Today, invite {best_friend} or someone else to come to your house (to play, work, eat...).

Example:
• "Do you want to come to my house Saturday?"
• "Do you want to come play?"', 'social', '{"Shyness","Social difficulty"}', '{"Social relationships","Initiative","Friendship"}', 30, 'Inviting people home is a sign of TRUST. You open your world to them and it creates strong bonds. Hospitality = friendship!', 'If you invite people home for 1 week, your friendships will become much stronger. Opening your home = opening your heart!', '{"You''ll have stronger friendships","You''ll have more fun","People will invite you too","You''ll feel connected"}', '{"{best_friend}"}', 'en');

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
VALUES ('SCREEN-02-EN', 'NO {addiction_detail} TODAY', 'Today, do NOT play {addiction_detail} at all. Do something else instead!

Alternatives:
• Play a different game
• Go outside
• Play with {best_friend}
• Do {favorite_activity}', 'screens', '{"Screen addiction","Video game addiction"}', '{"Self-control","Balance","Alternatives"}', 30, 'Breaking a habit for 1 day shows you''re STRONGER than the game. You control it, not the other way. That''s freedom!', 'If you take breaks from {addiction_detail} regularly, you''ll enjoy it MORE when you play and have a more balanced life. Control = freedom!', '{"You''ll be more balanced","You''ll enjoy more when you play","You''ll discover other activities","You''ll have more control"}', '{"{addiction_detail}","{best_friend}","{favorite_activity}"}', 'en');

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
VALUES ('FAM-03-EN', 'PLAY WITH {sibling_name}', 'Today, play with {sibling_name} for AT LEAST 30 minutes. Do something THEY want!

Rules:
• Let them choose
• No arguing
• Be patient
• Have fun together', 'family', '{"Sibling conflicts","Egocentrism"}', '{"Family bonds","Empathy","Generosity"}', 30, 'Siblings are your FIRST friends. When you play together nicely, you create memories forever. Sibling love = special!', 'If you play with siblings regularly, your bond will be unbreakable. Siblings = lifelong friends!', '{"Stronger sibling bond","Fewer conflicts","Better memories","Lifelong friendship"}', '{"{sibling_name}"}', 'en');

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
VALUES ('FAM-06-EN', 'MAKE PEACE WITH SIBLING', 'Today, if you''re fighting with {sibling_name}, take the first step to MAKE PEACE.

Actions:
• Say sorry if needed
• Suggest talking
• Offer to play together
• Give a hug', 'family', '{"Sibling conflicts","Pride"}', '{"Conflict resolution","Humility","Family bonds"}', 30, 'Taking the first step to make peace shows STRENGTH, not weakness. Siblings are forever, fights are temporary!', 'If you make peace quickly, you''ll have fewer conflicts and stronger sibling love. Peace = strength!', '{"Fewer sibling conflicts","Stronger sibling bond","More peace at home","Better family"}', '{"{sibling_name}"}', 'en');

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

