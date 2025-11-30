-- ============================================================
-- DÉFIS HEBDOMADAIRES EN - ADAPTÉ CULTURE US
-- 80 défis (40 Challenger + 40 Leader)
-- Adapté pour adolescents américains (13-18 ans)
-- ============================================================

INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language, age_level)
VALUES 

-- ============================================================
-- CHALLENGER (13-15 ans) - Middle School / Early High School
-- ============================================================

-- CRITICAL THINKING (10 défis)
('CRIT-01-EN', 'VERIFY A VIRAL INFO', 
'You saw surprising info on social media this week. Before believing or sharing it, apply the SIFT method: Stop (don''t share), Investigate (find the source), Find (find other sources), Trace (go back to origin). Note what you discover.',
'critical_thinking', '{"Manipulation","Fake news"}', '{"Critical thinking","Research","Discernment"}', 75,
'Fake news plays on your emotions so you share without thinking. The more shocking, the more suspicious. Real news is rarely "INCREDIBLE" or "BREAKING". Verifying takes 2 minutes and makes you smarter than 90% of people.',
'Each week, pick an info that''s "too good to be true" and verify it. You''ll develop an automatic reflex.',
'{"You''ll become someone who can''t be manipulated","You''ll gain trust as someone who shares reliable info","You''ll develop analytical thinking valuable in all areas"}',
NULL, 'en', 'challenger'),

('CRIT-02-EN', 'SPOT A BIAS IN YOURSELF',
'Observe your thoughts this week and spot ONE bias: 1) Did you believe info because it confirmed what you already thought? (confirmation bias) 2) Did you judge someone by their look before talking to them? (halo effect) 3) Did you change your mind because your friends thought differently? (conformity). Note the specific situation.',
'critical_thinking', '{"Cognitive biases","Manipulation"}', '{"Introspection","Critical thinking","Lucidity"}', 75,
'Our brain uses shortcuts that trick us. Examples: you like an anti-school video because you don''t like classes (confirmation), you find someone intelligent because they dress well (halo), you change your restaurant choice because friends want something else (conformity). Recognizing these traps = becoming smarter.',
'Keep a "bias journal" for a month. Note each time you get tricked. You''ll be surprised!',
'{"You''ll make better decisions","You''ll be more humble and open to other viewpoints","You''ll avoid costly mistakes in life"}',
NULL, 'en', 'challenger'),

('CRIT-03-EN', 'DEFEND THE OPPOSITE VIEW',
'Choose an opinion you have (on a topic, a person, a trend). Now, find 3 SOLID arguments for the opposite viewpoint. Write them seriously, as if you had to convince someone.',
'critical_thinking', '{"Dogmatism","Conflicts"}', '{"Open-mindedness","Argumentation","Empathy"}', 75,
'Intelligent people can defend positions they don''t share. This exercise broadens your vision and makes you harder to manipulate. You''ll better understand others and your own arguments will be stronger.',
'Do this exercise every time you have a strong opinion. "What if I''m wrong?" is the question of geniuses.',
'{"You''ll be more nuanced and less dogmatic","You''ll earn respect in debates","You''ll avoid unnecessary conflicts by understanding others"}',
NULL, 'en', 'challenger'),

('CRIT-04-EN', 'SPOT A FALLACY',
'In a discussion, ad, YouTube video, or TikTok, spot a fallacy (deceptive argument): personal attack, false dilemma, appeal to popularity, straw man... Note it and explain why it''s misleading.',
'critical_thinking', '{"Manipulation","Fallacious arguments"}', '{"Logic","Analysis","Mental protection"}', 75,
'Fallacies are everywhere: ads, politicians, influencers, even friends. Knowing how to spot them makes you immune to manipulation. An argument isn''t valid just because it seems convincing.',
'Become a "fallacy hunter". The more you spot, the stronger your critical thinking.',
'{"You won''t be fooled by smooth talkers","You''ll build solid arguments","You''ll be respected for your clear thinking"}',
NULL, 'en', 'challenger'),

('CRIT-05-EN', 'QUESTION A POPULAR BELIEF',
'Choose something "everyone believes" (a common belief, superstition, repeated "truth"). Research: is it really true? Where does it come from? Note your discoveries.',
'critical_thinking', '{"Common beliefs","Conformity"}', '{"Curiosity","Research","General knowledge"}', 75,
'Many "truths" are repeated myths. "We only use 10% of our brain" (false), "Goldfish have 3-second memory" (false), "You need 8 glasses of water daily" (not exactly)... Questioning what "everyone knows" is the start of real knowledge.',
'Keep a list of myths you''ve debunked. You''ll be surprised how many false beliefs you had.',
'{"You''ll have stronger knowledge than others","You''ll impress with your knowledge","You won''t repeat nonsense"}',
NULL, 'en', 'challenger'),

('CRIT-06-EN', 'ANALYZE AN AD',
'Watch an ad carefully (TV, Instagram, TikTok, YouTube). Dissect it: what emotions is it trying to trigger? What techniques does it use? What does it NOT tell you about the product?',
'critical_thinking', '{"Marketing","Manipulation"}', '{"Analysis","Responsible consumption","Freedom"}', 75,
'Brands spend billions to manipulate you: fear, desire, belonging, urgency, FOMO... Understanding their techniques makes you free. You''ll buy what YOU want, not what they make you want.',
'Analyze one ad per week. After a few months, marketing tricks will automatically jump out at you.',
'{"You''ll spend money more wisely","You''ll be less influenceable","You''ll understand how marketing works"}',
NULL, 'en', 'challenger'),

('CRIT-07-EN', 'FIND THE ORIGINAL SOURCE',
'Find a statistic or fact cited in an article or video. Trace back to the original source: where does it really come from? Does the study exist? Does it really say that? Note what you discover.',
'critical_thinking', '{"Disinformation","False statistics"}', '{"Research","Rigor","Reliability"}', 75,
'Numbers are often distorted, taken out of context, or made up. "80% of people think that..." Who did this survey? Of whom? How? Tracing back to sources is the superpower of critical thinking.',
'Every time you see an impressive number, ask: source? method? context?',
'{"You won''t be fooled by fake statistics","You''ll have solid arguments","You''ll be a reliable source for others"}',
NULL, 'en', 'challenger'),

('CRIT-08-EN', 'LISTEN TO AN OPINION YOU HATE',
'Find content (video, podcast, article) defending a viewpoint you find stupid or wrong. Listen to it IN FULL with an open mind. Note: is there a single valid point? Why do these people think this?',
'critical_thinking', '{"Filter bubble","Intolerance"}', '{"Openness","Tolerance","Maturity"}', 75,
'Living in a bubble of similar opinions makes you close-minded. Even ideas you disagree with sometimes have a grain of truth or internal logic. Understanding ≠ agreeing. But understanding makes you stronger.',
'Regularly expose yourself to different ideas. Your thinking will be enriched.',
'{"You''ll be hard to destabilize in a debate","You''ll better understand world complexity","You''ll avoid the trap of extremes"}',
NULL, 'en', 'challenger'),

('CRIT-09-EN', 'SPOT THE CLICKBAIT',
'Today, note 5 article or video titles using clickbait (sensational titles to make you click). For each, explain the technique: mystery, exaggerated promise, emotion, urgency...',
'critical_thinking', '{"Time wasted","Manipulation"}', '{"Discernment","Time management","Protection"}', 75,
'"This trick will CHANGE your life", "You WON''T believe what...", "Doctors HATE this method", "Only 1% know this secret"... Clickbait plays on your curiosity and emotions. The content rarely lives up to the title.',
'Before clicking, ask: is this title playing on my emotions? Will the content really be worth my time?',
'{"You''ll waste less time on mediocre content","You''ll spot scams","You''ll better choose what you consume"}',
NULL, 'en', 'challenger'),

('CRIT-10-EN', 'CREATE YOUR ANTI-MANIPULATION CHECKLIST',
'Create your own checklist of 5-7 questions to ask yourself BEFORE believing info, buying something, or making a decision influenced by someone. Keep it in your Notes app.',
'critical_thinking', '{"Impulsive decisions","Manipulation"}', '{"Personal system","Decision","Autonomy"}', 75,
'A personal checklist is a powerful tool. It forces you to slow down and think before acting impulsively. The best decision-makers have systems to avoid mistakes.',
'Use your checklist for 1 month. Improve it with experience. It''ll become a reflex.',
'{"You''ll make better decisions","You''ll avoid regrets","You''ll be harder to manipulate"}',
NULL, 'en', 'challenger'),

-- CREATIVITY (10 défis)
('CREA-01-EN', 'GENERATE 20 IDEAS IN 10 MINUTES',
'Choose a simple problem (how to improve your school? your room? an app you use?). In 10 timed minutes, write down 20 ideas. NO JUDGMENT during the exercise. Quantity first, quality will come.',
'creativity', '{"Creative block","Lack of ideas"}', '{"Creativity","Innovation","Productivity"}', 75,
'The secret of creativity: quantity leads to quality. The first 5 ideas are boring. The next 10 start getting interesting. The last ones are often the best because your brain has to dig deeper.',
'Do this exercise regularly on different topics. You''re training your "creative muscle".',
'{"You''ll find solutions nobody saw","You''ll be more innovative in your projects","You''ll impress with your creativity"}',
NULL, 'en', 'challenger'),

('CREA-02-EN', 'IMPOSSIBLE CONNECTIONS',
'Take 2 random objects (look around you). Find 5 ways to combine them into something new and useful. The more absurd at first, the more interesting.',
'creativity', '{"Linear thinking","Lack of innovation"}', '{"Innovation","Lateral thinking","Originality"}', 75,
'The best innovations come from unexpected connections. The smartphone = phone + computer + camera. Uber = taxi + app. Airbnb = hotel + regular people. DoorDash = restaurant + delivery. Your creative brain loves to combine.',
'Train yourself to see connections everywhere. "What if we combined X and Y?"',
'{"You''ll see opportunities others miss","You''ll innovate naturally","You''ll be a creative problem solver"}',
NULL, 'en', 'challenger'),

('CREA-03-EN', 'DO SOMETHING DIFFERENTLY',
'Choose an activity you always do the same way (getting ready in the morning, doing homework, your route to school...). Do it COMPLETELY differently today. Note what you discover.',
'creativity', '{"Routine","Rigidity"}', '{"Adaptability","Novelty","Flexibility"}', 75,
'Routine kills creativity. Changing habits forces the brain to adapt and creates new neural connections. Creative people cultivate change and discomfort.',
'Once a week, change something in your routine. You''ll stay mentally flexible.',
'{"You''ll easily leave your comfort zone","You''ll adapt better to change","You''ll have more original ideas"}',
NULL, 'en', 'challenger'),

('CREA-04-EN', 'SOLVE IN REVERSE',
'Take a problem you have. Instead of looking for "how to solve X", ask "how to make X as WORSE as possible?" List 5 ways to make it worse. Then reverse each idea to find solutions.',
'creativity', '{"Block","Unsolvable problem"}', '{"Problem solving","Reverse thinking","Innovation"}', 75,
'Sometimes thinking backwards unlocks solutions invisible otherwise. It''s the inversion technique. If "making classes boring" = "speaking in monotone", then the reverse = "vary tone and add energy".',
'Use this technique whenever you''re stuck. It works every time.',
'{"You''ll solve problems others find impossible","You''ll think differently","You''ll find original angles"}',
NULL, 'en', 'challenger'),

('CREA-05-EN', 'CREATIVE CONSTRAINT',
'Create something (drawing, text, video, TikTok, project...) with an ABSURD CONSTRAINT: using only 3 colors, writing without the letter "e", doing it in 5 minutes max... Note how the constraint forced you to be creative.',
'creativity', '{"Choice paralysis","Block"}', '{"Creativity","Constraints","Ingenuity"}', 75,
'Paradox: constraints BOOST creativity! When everything is possible, you''re paralyzed. Limits force you to find ingenious solutions. Twitter created a literary genre with 280 characters. TikTok made short-form art.',
'Impose artificial constraints on your projects. You''ll be surprised by the results.',
'{"You''ll create under pressure","You''ll find elegant solutions","You''ll unblock yourself more easily"}',
NULL, 'en', 'challenger'),

('CREA-06-EN', 'COPY THEN TRANSFORM',
'Choose a work you admire (song, video, design, post...). Analyze what makes it good. Then create something inspired by it, but with YOUR personal touch.',
'creativity', '{"Lack of style","Creative block"}', '{"Inspiration","Personal style","Creation"}', 75,
'All creatives start by copying. "Good artists copy, great artists steal" (attributed to Picasso). Copying lets you learn techniques. Transforming makes you original. It''s the natural creation process.',
'Be inspired without shame, then always add your personal signature.',
'{"You''ll learn from the best","You''ll develop your unique style","You''ll create more easily"}',
NULL, 'en', 'challenger'),

('CREA-07-EN', 'OBSERVE LIKE AN ARTIST',
'Spend 15 minutes carefully observing something ordinary (an object, a place, a scene). Note 10 details you never noticed. Draw or describe what you see.',
'creativity', '{"Inattention","Lack of inspiration"}', '{"Observation","Attention","Perception"}', 75,
'Creative people see what others miss. They observe details, textures, colors, behaviors. This attention to the world feeds their imagination. Creativity starts with observation.',
'Train yourself to really observe, not just look. The world is full of fascinating details.',
'{"You''ll see beauty everywhere","You''ll have more material to create","You''ll be more present and aware"}',
NULL, 'en', 'challenger'),

('CREA-08-EN', 'WRITE 3 ALTERNATIVE ENDINGS',
'Take a story you know (movie, book, series, video game). Write 3 COMPLETELY different endings. They can be funny, tragic, absurd... Let your imagination run wild.',
'creativity', '{"Limited imagination","Single thinking"}', '{"Imagination","Storytelling","Divergent thinking"}', 75,
'Imagining alternatives trains your narrative creativity. It''s also a divergent thinking exercise: there''s not ONE right answer. Creative people explore all possibilities before choosing.',
'Do this with stories you consume. "What if it ended differently?"',
'{"You''ll develop your imagination","You''ll write better","You''ll see more possibilities in life"}',
NULL, 'en', 'challenger'),

('CREA-09-EN', 'IMPROVE AN EVERYDAY OBJECT',
'Choose a mundane object you use (pen, backpack, water bottle, app...). Imagine 5 possible improvements. Draw or describe your improved version. Think: design, functionality, sustainability, fun...',
'creativity', '{"Lack of innovation","Passive acceptance"}', '{"Design thinking","Innovation","Observation"}', 75,
'Incremental innovation = improving what exists. 90% of inventions are improvements, not revolutions. Looking at everyday life with "designer eyes" makes you permanently creative.',
'Train yourself to see flaws and improvement opportunities everywhere.',
'{"You''ll think like an innovator","You''ll see business opportunities","You''ll improve your own life"}',
NULL, 'en', 'challenger'),

('CREA-10-EN', 'CREATE WITHOUT JUDGING',
'Create something (anything: drawing, text, music, video) in 30 minutes with ONE RULE: no judging or criticizing while you create. Judge only after.',
'creativity', '{"Perfectionism","Self-criticism"}', '{"Creative freedom","Flow","Production"}', 75,
'The inner critic kills creativity. "It''s bad", "I can''t do this", "Others are better"... These thoughts block creative flow. Separating creation and judgment frees your potential.',
'Create first, judge later. It''s the golden rule of professional creatives.',
'{"You''ll create more and better","You''ll overcome blank page fear","You''ll enjoy creating more"}',
NULL, 'en', 'challenger'),

-- SELF-ASSERTION (10 défis)
('AFFI-01-EN', 'SAY NO TO A SMALL REQUEST',
'This week, politely decline a small request you would normally have accepted just to be nice or avoid awkwardness. Use the formula: "No, [short reason], but [positive element]."',
'self_assertion', '{"Difficulty saying no","Overload"}', '{"Assertion","Boundaries","Self-respect"}', 75,
'Saying no is a muscle that develops. Start small to gain confidence. Each respectful no reinforces your ability to set boundaries. People actually respect more those who can say no.',
'Practice regularly on small things. When you need to say no on something important, it''ll be easier.',
'{"You''ll respect yourself more","You''ll have more time for what matters","Others will respect you more"}',
NULL, 'en', 'challenger'),

('AFFI-02-EN', 'EXPRESS AN UNPOPULAR OPINION',
'In a group discussion, express a different opinion from the majority (on a light topic: movie, music, trend, sports team...). Own it calmly, without over-explaining.',
'self_assertion', '{"Conformity","Fear of judgment"}', '{"Authenticity","Courage","Independence"}', 75,
'Daring to be different is the foundation of self-assertion. You don''t need everyone to agree with you. Thought leaders are those who dare to think differently.',
'Train yourself to express your real opinions, even when they''re in the minority.',
'{"You''ll be more authentic","You''ll attract people who truly appreciate you","You''ll develop your leadership"}',
NULL, 'en', 'challenger'),

('AFFI-03-EN', 'ASK FOR WHAT YOU WANT',
'Identify something you want but haven''t dared to ask for (help, information, a favor, an opportunity...). Ask for it today, clearly and directly.',
'self_assertion', '{"Shyness","Passivity"}', '{"Initiative","Communication","Opportunities"}', 75,
'"Ask and you shall receive." Many people don''t get what they want simply because they don''t ask. The worst that can happen? A no. And you survive a no just fine.',
'Make it a rule: if you want something, ask. No is just the starting point of negotiation.',
'{"You''ll get more of what you want","You''ll create more opportunities","You''ll be seen as confident"}',
NULL, 'en', 'challenger'),

('AFFI-04-EN', 'ACCEPT A COMPLIMENT WITHOUT DEFLECTING',
'When someone gives you a compliment this week, simply respond "Thank you, that means a lot" without deflecting ("Oh no, it''s nothing", "Really?", "Not really...").',
'self_assertion', '{"Lack of confidence","Self-deprecation"}', '{"Confidence","Gratitude","Acceptance"}', 75,
'Deflecting compliments is a form of low self-esteem. When you reject a compliment, you also reject the other person''s opinion. Accepting gracefully shows you know your worth.',
'Train yourself to receive compliments with a simple sincere thank you. It''s harder than it seems!',
'{"You''ll reinforce your confidence","You''ll make the complimenter feel good","You''ll better recognize your qualities"}',
NULL, 'en', 'challenger'),

('AFFI-05-EN', 'SET A CLEAR BOUNDARY',
'Identify a situation where your boundaries aren''t respected (time, space, energy...). Communicate your boundary clearly to the person: "I need..." or "It doesn''t work for me when..."',
'self_assertion', '{"Fuzzy boundaries","Exhaustion"}', '{"Boundaries","Communication","Healthy relationships"}', 75,
'Your boundaries define your personal space. If you don''t communicate them, others can''t respect them. Setting boundaries isn''t selfish, it''s necessary for healthy relationships.',
'Identify your non-negotiable boundaries and communicate them clearly. Good people will respect them.',
'{"You''ll preserve your energy","You''ll avoid resentment","You''ll have healthier relationships"}',
NULL, 'en', 'challenger'),

('AFFI-06-EN', 'SAY "I WAS WRONG"',
'This week, find a past situation where you were wrong (even small) and admit it to the person. Simple formula: "I thought about [situation]. I was wrong about [point]. My bad." No need to overdo it, just be honest.',
'self_assertion', '{"Fear of being wrong","Misplaced pride"}', '{"Honesty","Humility","Maturity"}', 75,
'Admitting you''re wrong takes COURAGE. Most people prefer to look right than admit their mistake. Those who say "I was wrong" earn enormous respect. It''s a sign of maturity and strength, not weakness.',
'Train yourself to say "you''re right" or "my bad" as soon as it''s true. It gets easier with time.',
'{"People will trust you more","You''ll have healthier relationships","You''ll be at peace with yourself"}',
NULL, 'en', 'challenger'),

('AFFI-07-EN', 'SPEAK FIRST',
'In a meeting, class, or group, be the first to speak or ask a question. Don''t wait for others to start.',
'self_assertion', '{"Shyness","Invisibility"}', '{"Leadership","Courage","Visibility"}', 75,
'Speaking first takes courage but creates a positive impression. You show you have things to say and aren''t afraid. Often, others will thank you for breaking the ice.',
'Train yourself to be "the one who starts". It''s a leader habit.',
'{"You''ll be more visible","You''ll develop your leadership","You''ll overcome fear of public speaking"}',
NULL, 'en', 'challenger'),

('AFFI-08-EN', 'REFUSE TO OVER-EXPLAIN',
'Today, when you make a choice or give an opinion, don''t justify for more than 30 seconds. Your short answer is enough. Notice the temptation to over-explain.',
'self_assertion', '{"Need for approval","Over-justification"}', '{"Confidence","Assertiveness","Freedom"}', 75,
'Long justifications show a need for approval. Sometimes, a simple "It''s my choice" or "I prefer this" is enough. You don''t need to convince everyone.',
'Train yourself to give short, confident answers. Confidence shows in brevity.',
'{"You''ll appear more confident","You''ll save time","You''ll feel freer"}',
NULL, 'en', 'challenger'),

('AFFI-09-EN', 'START A CONVERSATION',
'Start a conversation with someone you don''t know well (classmate, neighbor, someone in line...). Ask a question or make a comment to break the ice.',
'self_assertion', '{"Social shyness","Isolation"}', '{"Social initiative","Courage","Connection"}', 75,
'Initiating social contact takes courage. Most people wait for others to make the first move. Being the one who initiates gives you a social advantage.',
'Make it a goal to initiate at least one conversation with someone new per week.',
'{"You''ll expand your network","You''ll feel more socially comfortable","You''ll create more opportunities"}',
NULL, 'en', 'challenger'),

('AFFI-10-EN', 'CELEBRATE A WIN',
'Identify something you did well recently. Celebrate it openly: tell someone, write it down, treat yourself. No false modesty.',
'self_assertion', '{"Self-deprecation","False modesty"}', '{"Confidence","Celebration","Positivity"}', 75,
'Recognizing your wins isn''t bragging, it''s mental health. You must be your first supporter. If you don''t celebrate your victories, who will?',
'Keep a "wins journal" and celebrate regularly. It reinforces your confidence.',
'{"You''ll have more self-confidence","You''ll be more motivated for what''s next","You''ll attract more positivity"}',
NULL, 'en', 'challenger'),

-- DIGITAL LIFE (10 défis)
('DIGI-01-EN', 'AUDIT YOUR SCREEN TIME',
'Check your real screen time from last week (in Settings > Screen Time on iPhone or Digital Wellbeing on Android). Compare with what you thought. Note the 3 apps where you spend the most time. Are they worth it?',
'digital_life', '{"Screen addiction","Time wasting"}', '{"Awareness","Time","Control"}', 75,
'We always underestimate our screen time by about 50%. The first step to change is awareness. Are these hours invested or wasted?',
'Check your screen time every Sunday. Set app limits and track your progress.',
'{"You''ll take back control of your time","You''ll be more productive","You''ll be more present in real life"}',
NULL, 'en', 'challenger'),

('DIGI-02-EN', 'UNFOLLOW 10 ACCOUNTS',
'Go through your subscriptions: unfollow/unsubscribe from 10 accounts that bring you nothing positive (make you feel bad, waste your time, or are just noise).',
'digital_life', '{"Toxic feed","Comparison"}', '{"Curation","Digital wellbeing","Quality"}', 75,
'Your feed is your mental diet. You become what you consume. Keep only what inspires, educates, or genuinely makes you laugh. The rest pollutes your brain.',
'Do a monthly cleanup of your subscriptions. Your feed should evolve with you.',
'{"You''ll consume more valuable content","You''ll feel better after social media","You''ll save time"}',
NULL, 'en', 'challenger'),

('DIGI-03-EN', 'FIRST HOUR PHONE-FREE',
'Tomorrow morning, don''t touch your phone for the first hour after waking up. Do your routine without screens. Note how you feel.',
'digital_life', '{"Phone dependency","Morning stress"}', '{"Routine","Wellbeing","Productivity"}', 75,
'The first hour sets the tone for your day. Starting with phone = starting with others'' demands, notifications, stress. Starting without = starting for yourself.',
'Make the first phone-free hour a habit. Your mornings will be transformed.',
'{"You''ll be calmer in the morning","You''ll be more productive","You''ll start the day for yourself"}',
NULL, 'en', 'challenger'),

('DIGI-04-EN', 'NOTIFICATIONS OFF',
'Turn off notifications from all non-essential apps (keep just calls, texts from family, real emergencies). Live a day without constant buzzing. Note the difference.',
'digital_life', '{"Constant distraction","Stress"}', '{"Focus","Control","Calm"}', 75,
'Each notification pulls you from what you''re doing and takes 20+ minutes to fully refocus. You don''t control your attention when apps can interrupt you anytime.',
'Keep notifications off by default. Check apps when YOU decide.',
'{"You''ll focus better","You''ll be less stressed","You''ll take back control"}',
NULL, 'en', 'challenger'),

('DIGI-05-EN', 'CHECK YOUR PRIVACY SETTINGS',
'Take 15 minutes to check privacy settings of your 3 main apps (Instagram, TikTok, Snapchat...). Who can see what? What data is collected? Tighten what''s too open.',
'digital_life', '{"Exposed privacy","Data collection"}', '{"Privacy","Security","Control"}', 75,
'Most people never look at their privacy settings. Apps count on this to collect maximum data. Taking control is an act of freedom.',
'Check your settings every 3 months. Apps change them regularly.',
'{"You''ll protect your privacy","You''ll be tracked less","You''ll take back control of your data"}',
NULL, 'en', 'challenger'),

('DIGI-06-EN', 'TRAIN YOUR ALGORITHM',
'For one week, DON''T engage with content that makes you feel bad (comparison, envy, stress...). Like and save only truly useful or positive content. Watch your feed change.',
'digital_life', '{"Negative feed","Toxic algorithm"}', '{"Algorithm","Wellbeing","Intentionality"}', 75,
'The algorithm shows you more of what you engage with. If you watch negative content, it''ll show more. You can train it to show positive by being intentional with your likes and watch time.',
'Be aware of every like and minute spent. You''re training the algorithm constantly.',
'{"Your feed will become more positive","You''ll feel better online","You''ll consume elevating content"}',
NULL, 'en', 'challenger'),

('DIGI-07-EN', 'GOOGLE YOURSELF',
'Type your name in Google (in incognito/private mode). Check images too. This is what colleges, employers, and new friends see when they search you. What would you want to change?',
'digital_life', '{"Neglected online reputation","Uncontrolled image"}', '{"Online reputation","Control","Image"}', 75,
'Your digital identity exists whether you want it or not. Might as well control it. College admissions, employers, coaches, future friends... everyone googles everyone.',
'Google yourself regularly. Work to make the first results positive.',
'{"You''ll control your online reputation","You''ll avoid bad surprises","You''ll present yourself better to the world"}',
NULL, 'en', 'challenger'),

('DIGI-08-EN', 'MINI DIGITAL DETOX',
'Choose a half-day this weekend where you''ll use no social media. Put your phone on airplane mode or in another room. Note what you do with this time.',
'digital_life', '{"Dependency","FOMO"}', '{"Detox","Freedom","Discovery"}', 75,
'Even short breaks show you how dependent you might be and let you take back control. You''ll also discover the world goes on fine without you being connected.',
'Do a mini detox regularly. It builds your ability to disconnect.',
'{"You''ll take back control","You''ll discover other activities","You''ll prove you''re not addicted"}',
NULL, 'en', 'challenger'),

('DIGI-09-EN', 'COMPARE LESS',
'For 3 days, every time you compare yourself to someone on social media and feel worse, write it down. At the end, reread your notes and remember: you''re comparing your behind-the-scenes to their highlight reel.',
'digital_life', '{"Social comparison","Anxiety"}', '{"Wellbeing","Perspective","Gratitude"}', 75,
'Social media shows the highlight reel, not reality. Nobody posts their failures, doubts, bad days. Comparison is the thief of joy.',
'Every time you compare, remember: what you see is curated and filtered.',
'{"You''ll feel better about yourself","You''ll be less anxious","You''ll appreciate your own life more"}',
NULL, 'en', 'challenger'),

('DIGI-10-EN', 'CREATE MORE, CONSUME LESS',
'This week, for every hour spent consuming content (videos, posts, scrolling...), spend 30 minutes CREATING something (photo, text, video, project...). Track the ratio.',
'digital_life', '{"Passive consumption","Time wasting"}', '{"Creation","Action","Productivity"}', 75,
'Passive consumption makes you passive. Active creation makes you active. Successful people create more than they consume. What''s your current ratio?',
'Gradually increase your creation/consumption ratio. You''ll go from spectator to creator.',
'{"You''ll develop real skills","You''ll have something to show","You''ll be more fulfilled"}',
NULL, 'en', 'challenger'),

-- ============================================================
-- LEADER (16-18 ans) - High School Juniors/Seniors
-- ============================================================

-- ORIENTATION / COLLEGE & CAREER (10 défis)
('ORIE-01-EN', 'IDENTIFY YOUR 5 KEY VALUES',
'List 20 values (freedom, security, creativity, family, money, adventure, recognition, impact, autonomy...). Eliminate them one by one until you keep only 5. Rank these 5 by importance.',
'orientation', '{"Confusion","Lack of direction"}', '{"Self-knowledge","Values","Direction"}', 100,
'Your values are your internal compass. They guide decisions when the path isn''t clear. A major or job that doesn''t respect your values will make you unhappy, even if it pays well.',
'Review your values every year. They can evolve with experience.',
'{"You''ll make choices aligned with who you are","You''ll avoid major mistakes","You''ll be more fulfilled in your career"}',
NULL, 'en', 'leader'),

('ORIE-02-EN', 'DISCOVER YOUR NATURAL STRENGTHS',
'Answer honestly: 1) What activities make you lose track of time? 2) What do people often ask you for help with? 3) What do you do better than average without much effort?',
'orientation', '{"Wrong path","Burnout"}', '{"Strengths","Talents","Direction"}', 100,
'Your strengths ≠ your skills. A strength is natural and gives you energy. You can be skilled at something that drains you. The ideal career uses your STRENGTHS.',
'Also ask 3 people who know you well what your strengths are. Their answers might surprise you.',
'{"You''ll choose a path that fits you","You''ll naturally excel","You''ll be happier in your career"}',
NULL, 'en', 'leader'),

('ORIE-03-EN', 'EXPLORE AN UNKNOWN CAREER',
'Search for a career you''ve never heard of (unusual jobs, jobs of the future, emerging fields). Do 20 minutes of research: what does it involve? What''s the path? What''s the daily life?',
'orientation', '{"Limited vision","Following the crowd"}', '{"Exploration","Curiosity","New horizons"}', 100,
'Many of 2030''s top jobs don''t exist yet. Don''t limit yourself to careers you know. The professional world evolves fast and incredible opportunities exist in unexpected fields.',
'Explore a new career every week. You''ll considerably broaden your horizons.',
'{"You''ll discover hidden opportunities","You''ll think outside the box","You''ll make a more informed choice"}',
NULL, 'en', 'leader'),

('ORIE-04-EN', 'INTERVIEW A PROFESSIONAL',
'Contact someone (family, parents'' friends, LinkedIn, your school''s alumni network) who does a job that interests you. Ask 5 questions: How did you get there? What do you like most/least? What advice for someone starting out?',
'orientation', '{"Unrealistic expectations","No real info"}', '{"Networking","Research","Realistic view"}', 100,
'Nothing beats talking to someone living the job daily. Job descriptions don''t tell everything. Reality is often different (better or worse) from what we imagine.',
'Do at least 5 informational interviews in different fields before choosing your major.',
'{"You''ll get firsthand info","You''ll create useful contacts","You''ll avoid bad surprises"}',
NULL, 'en', 'leader'),

('ORIE-05-EN', 'CREATE YOUR IKIGAI',
'Draw 4 overlapping circles: What you love | What you''re good at | What the world needs | What you can be paid for. Fill each circle, then look for what''s at the center of all 4.',
'orientation', '{"Lack of vision","Passion vs paycheck conflict"}', '{"Purpose","Balance","Vision"}', 100,
'The Japanese Ikigai is a powerful compass. The sweet spot at the center of 4 circles = your calling. It''s rare to find on first try, but this exercise guides your search.',
'Redo your Ikigai every 6 months. It''ll evolve with experience.',
'{"You''ll find a motivating direction","You''ll balance passion and practicality","You''ll have a clear vision"}',
NULL, 'en', 'leader'),

('ORIE-06-EN', 'PLAN A, B, AND C',
'Define 3 paths: PLAN A (your ideal), PLAN B (close alternative if A doesn''t work), PLAN C (something completely different). For each, note the next 3 concrete steps.',
'orientation', '{"All eggs in one basket","Stress about future"}', '{"Planning","Flexibility","Security"}', 100,
'Life is unpredictable. Having alternatives makes you adaptable. Many successful people followed a very different path from their original plan. Flexibility is a strength.',
'Review your plans regularly. They should evolve with new opportunities.',
'{"You''ll be less stressed about the future","You''ll adapt to surprises","You''ll always have options"}',
NULL, 'en', 'leader'),

('ORIE-07-EN', 'RESEARCH A COLLEGE PROGRAM',
'Identify a program that could lead to your Plan A (college major, trade school, certification, gap year program...). Research: prerequisites, cost, outcomes, student reviews on Reddit or forums. Note your findings.',
'orientation', '{"Wrong program choice","Wasted money"}', '{"Research","Education","Strategy"}', 100,
'Not all programs are equal. Some open doors, others lead to debt. Do your research to avoid expensive mistakes. Student testimonials and outcome data are gold.',
'Compare at least 3 different programs before deciding.',
'{"You''ll make an informed choice","You''ll avoid predatory programs","You''ll optimize your path"}',
NULL, 'en', 'leader'),

('ORIE-08-EN', 'GET REAL EXPERIENCE',
'Identify an opportunity for an internship, summer job, shadowing day, or volunteer position in a field that interests you. Take one step today to make it happen.',
'orientation', '{"Theory without practice","Uncertainty"}', '{"Experience","Action","Discovery"}', 100,
'Real experience is worth 100 job descriptions. Even one shadowing day gives you more insight than hours of online research. Plus it strengthens your college applications and resume.',
'Stack real experiences before committing to a path.',
'{"You''ll discover job reality","You''ll boost your resume","You''ll make real connections"}',
NULL, 'en', 'leader'),

('ORIE-09-EN', 'IDENTIFY YOUR DEAL-BREAKERS',
'List 5 things you ABSOLUTELY DON''T want in your work life (repetitive tasks, strict schedules, office politics, constant travel...). These deal-breakers are as important as your goals.',
'orientation', '{"Wrong choice","Career unhappiness"}', '{"Clarity","Elimination","Self-knowledge"}', 100,
'Knowing what you don''t want is as powerful as knowing what you want. Your deal-breakers quickly eliminate options that would make you miserable.',
'Keep your deal-breakers in mind for every career decision.',
'{"You''ll avoid costly mistakes","You''ll target your search better","You''ll be happier with your choice"}',
NULL, 'en', 'leader'),

('ORIE-10-EN', 'ONE ACTION THIS WEEK',
'Identify ONE concrete action related to your future that you can do THIS WEEK (contact someone, visit a campus, take a free online course, update your LinkedIn...). Do it.',
'orientation', '{"Procrastination","Paralysis"}', '{"Action","Progress","Momentum"}', 100,
'A plan without action is just a dream. Each small action brings you closer to clarity. Your path is built step by step, not in one big decision.',
'Do at least one concrete career/college action each week.',
'{"You''ll make real progress","You''ll gain clarity","You''ll go from dreaming to doing"}',
NULL, 'en', 'leader'),

-- LEADERSHIP (10 défis)
('LEAD-01-EN', 'TAKE INITIATIVE IN A GROUP',
'Today, in a group situation (class project, club, team, family...), take initiative on something: suggest an idea, organize something, make a decision. Don''t stay passive.',
'leadership', '{"Passivity","Being invisible"}', '{"Initiative","Leadership","Action"}', 100,
'Leaders aren''t those with titles, but those who act. Initiative creates opportunity. While others wait, you move forward.',
'Make initiative a habit. Every day, find an opportunity to propose or organize.',
'{"You''ll be seen as a natural leader","You''ll create more opportunities","You''ll develop confidence"}',
NULL, 'en', 'leader'),

('LEAD-02-EN', 'SHARE AN IDEA THAT CHANGED YOU',
'Think of an idea, quote, video, book, or podcast that changed how you see things. Share it with someone (in person, text, or post) explaining WHY it struck you and what it changed for you.',
'leadership', '{"Keeping ideas to yourself","Missed influence"}', '{"Inspiration","Communication","Impact"}', 100,
'Inspiring others isn''t about giving speeches. It''s simply sharing what moved you with authenticity. When you explain why an idea matters to you, others connect to it. Leaders share their discoveries.',
'Every time something strikes you, ask: who could benefit from this?',
'{"You''ll develop positive influence","People will come to you for advice","You''ll reinforce your own ideas by teaching them"}',
NULL, 'en', 'leader'),

('LEAD-03-EN', 'DELEGATE A TASK',
'Identify a task you usually do alone and entrust it to someone else. Give clear instructions, then let them do it. Resist the urge to micromanage.',
'leadership', '{"Doing everything yourself","Control issues"}', '{"Delegation","Trust","Efficiency"}', 100,
'Doing everything alone doesn''t scale. The best leaders surround themselves with capable people and trust them. Delegation is a skill that''s learned by practicing.',
'Practice delegation regularly. It''s uncomfortable at first but essential.',
'{"You''ll handle bigger projects","You''ll develop others","You''ll free up your time"}',
NULL, 'en', 'leader'),

('LEAD-04-EN', 'GIVE CONSTRUCTIVE FEEDBACK',
'Give someone constructive feedback on their work or behavior. Use the method: 1) What''s working well, 2) What could be better (with specific suggestions), 3) Encouragement.',
'leadership', '{"Hurtful criticism","Staying silent"}', '{"Feedback","Communication","Development"}', 100,
'Well-delivered feedback helps people grow. Poorly delivered, it damages. Great leaders master the art of feedback: honest but kind, critical but constructive.',
'Practice giving feedback regularly. It''s a gift when done right.',
'{"You''ll help others improve","You''ll be respected for your honesty","You''ll strengthen relationships"}',
NULL, 'en', 'leader'),

('LEAD-05-EN', 'NAVIGATE A CONFLICT',
'If you observe or are involved in a disagreement, step up as mediator. Listen to both sides, identify the real issue, and propose a solution where everyone gains something.',
'leadership', '{"Unresolved drama","Toxic environment"}', '{"Mediation","Resolution","Diplomacy"}', 100,
'Conflicts are normal, but how you handle them makes the difference. Leaders don''t avoid conflicts, they transform them into opportunities for clarity and connection.',
'Learn to see conflicts as opportunities, not problems.',
'{"You''ll be a respected peacemaker","You''ll improve the atmosphere around you","You''ll develop emotional intelligence"}',
NULL, 'en', 'leader'),

('LEAD-06-EN', 'GIVE CREDIT TO OTHERS',
'Today, publicly acknowledge someone for their work or contribution. Be specific about what they did well.',
'leadership', '{"Demotivated team","No recognition culture"}', '{"Recognition","Motivation","Humility"}', 100,
'Great leaders shine the spotlight on others. Giving credit motivates people, builds loyalty, and doesn''t diminish you. On the contrary, it elevates you.',
'Make recognition a daily habit. People never forget who appreciated them.',
'{"You''ll build loyalty","You''ll motivate those around you","You''ll be appreciated as a leader"}',
NULL, 'en', 'leader'),

('LEAD-07-EN', 'MAKE THAT DECISION',
'You probably have a decision you''ve been putting off: respond to a tough message, choose an option, have a difficult conversation... This week, DECIDE. Even without perfect information. Write your decision and act.',
'leadership', '{"Indecision","Procrastination"}', '{"Decision-making","Courage","Action"}', 100,
'Indecision is a decision: letting others or chance decide for you. Leaders decide with the info they have and adjust later. An imperfect decision beats no decision.',
'When you''re stuck, give yourself a deadline: "I decide by tomorrow evening." Then honor it.',
'{"You''ll move faster in life","You''ll gain confidence","People will follow you because you know where you''re going"}',
NULL, 'en', 'leader'),

('LEAD-08-EN', 'MENTOR SOMEONE',
'Identify someone less experienced than you in something (younger student, new team member, underclassman...). Offer your help or advice on something you''ve mastered.',
'leadership', '{"Hoarding knowledge","Isolation"}', '{"Mentoring","Generosity","Teaching"}', 100,
'Teaching is the best way to learn. By helping others, you reinforce your own skills and create trust relationships. Leaders develop other leaders.',
'Regularly find opportunities to share what you know.',
'{"You''ll reinforce your own skills","You''ll create allies","You''ll feel useful"}',
NULL, 'en', 'leader'),

('LEAD-09-EN', 'ASK FOR FEEDBACK ON YOUR LEADERSHIP',
'Ask 2-3 people you trust: "How could I be a better leader/teammate/friend?" Really listen without getting defensive.',
'leadership', '{"Blind spots","Stagnation"}', '{"Humility","Growth","Listening"}', 100,
'The best leaders actively seek feedback. They know they have blind spots. Humbly asking how to improve is a sign of strength, not weakness.',
'Ask for feedback regularly from different people.',
'{"You''ll discover your blind spots","You''ll improve quickly","You''ll show your maturity"}',
NULL, 'en', 'leader'),

('LEAD-10-EN', 'LEAD A MINI-PROJECT',
'Launch a small project this week (organize an event, create something, solve a problem in your school/community). Define the goal, plan the steps, and see it through.',
'leadership', '{"All talk, no action","Abandoned projects"}', '{"Project management","Execution","Results"}', 100,
'Leadership is practiced by leading projects. The more you lead, the more you learn. Start small to build the fundamentals.',
'Regularly launch projects, even small ones. It''s your training ground.',
'{"You''ll learn project management","You''ll have concrete results to show","You''ll build confidence"}',
NULL, 'en', 'leader'),

-- FINANCE (10 défis)
('FINA-01-EN', 'TRACK MONEY FOR A WEEK',
'For 7 days, note all money you see flowing: your own spending (allowance, job earnings, gifts), your family''s (groceries, gas, subscriptions, bills). Categorize: needs vs wants. You''ll be surprised!',
'finance', '{"Financial unawareness","No context"}', '{"Budgeting","Awareness","Observation"}', 100,
'Even if you don''t have much money now, observing financial flows teaches a lot. You''ll understand where money actually goes and prepare for when you manage your own.',
'Continue this observation regularly. Ask your parents what things cost. You''ll learn fast.',
'{"You''ll understand the value of money","You''ll be prepared to manage yours","You''ll make smarter choices"}',
NULL, 'en', 'leader'),

('FINA-02-EN', 'CREATE YOUR FIRST BUDGET',
'With data from your tracking week, create a simple monthly budget: Income - Needs - Wants - Savings. Set a savings goal, even if small.',
'finance', '{"Spending without thinking","No savings"}', '{"Budgeting","Planning","Goals"}', 100,
'A budget isn''t a prison, it''s a GPS. It tells you where you are and helps you get where you want. Wealthy people aren''t always those who earn most, but those who manage best.',
'Review your budget monthly and adjust to reality.',
'{"You''ll control your money","You''ll reach your goals","You''ll avoid financial stress"}',
NULL, 'en', 'leader'),

('FINA-03-EN', 'THE 48-HOUR RULE',
'This week, every time you want to buy something that''s not a need, wait 48 hours. After 48h, ask: do I still want it? How many purchases did you avoid?',
'finance', '{"Impulse buying","Regrets"}', '{"Impulse control","Savings","Awareness"}', 100,
'Impulse purchases are the enemy of savings. The 48-hour rule eliminates passing cravings. If you still want it after 48h, maybe it''s worth it.',
'Make the 48-hour rule permanent for non-essential purchases.',
'{"You''ll save significantly","You''ll avoid regrets","You''ll consume more intentionally"}',
NULL, 'en', 'leader'),

('FINA-04-EN', 'CONVERT PRICES TO HOURS',
'Pick a reference: your allowance, a part-time job, or minimum wage ($10-15/h depending on your state). This week, convert every price to work hours. A $60 video game = how many hours? A $5 latte?',
'finance', '{"Thoughtless spending","No perspective"}', '{"Value","Perspective","Priorities"}', 100,
'Seeing prices in work hours changes EVERYTHING. Those $80 sneakers = 6-8 hours of work. That $15 lunch = over an hour. Is it really worth that chunk of your life? This perspective helps prioritize what truly matters.',
'Before each purchase, quickly calculate: how many work hours? You''ll cut impulse buys.',
'{"You''ll value money more","You''ll make conscious choices","You''ll spend on what really matters"}',
NULL, 'en', 'leader'),

('FINA-05-EN', 'LEARN ABOUT SAVINGS ACCOUNTS',
'Research: what''s a high-yield savings account? What are current rates? How do they compare to regular banks? Ask your parents if they can help you open one (even with $25). Note what you learn.',
'finance', '{"Not knowing the tools","Not prepared"}', '{"Savings","Knowledge","Preparation"}', 100,
'You might not have much money now, but UNDERSTANDING how savings work prepares you for when you do. Online banks often offer 10-20x better rates than traditional banks. The key is knowing your options.',
'Discuss with your parents how they manage savings. You''ll learn a lot.',
'{"You''ll be ready when you have income","You''ll understand financial tools","You''ll be ahead of your peers"}',
NULL, 'en', 'leader'),

('FINA-06-EN', 'SIMULATE COMPOUND INTEREST',
'Use an online calculator. Simulate: $100/month for 40 years at 7%. Compare with $200/month for 20 years. Note your surprise and what you learn.',
'finance', '{"Money sitting idle","Missed opportunity"}', '{"Compound interest","Time value","Investing"}', 100,
'Compound interest = earning interest on your interest. It grows exponentially over time. Einstein reportedly called it "the 8th wonder of the world". Starting EARLY is the secret.',
'Understand this principle and start acting on it as soon as possible, even with small amounts.',
'{"You''ll understand the power of time","You''ll be motivated to start early","You''ll optimize your future"}',
NULL, 'en', 'leader'),

('FINA-07-EN', 'LEARN ONE FINANCIAL CONCEPT',
'Choose a financial concept you don''t fully understand (inflation, stocks, bonds, index funds, 401k, Roth IRA, credit scores, taxes...). Do 20 minutes of research. Note what you learn.',
'finance', '{"Financial illiteracy","Getting scammed"}', '{"Financial education","Knowledge","Independence"}', 100,
'Personal finance isn''t taught in most schools but impacts your entire life. Each concept you master gives you more control over your future.',
'Learn a new concept each week. You''ll become financially literate.',
'{"You''ll make better decisions","You won''t get scammed","You''ll optimize your finances"}',
NULL, 'en', 'leader'),

('FINA-08-EN', 'NEGOTIATE SOMETHING',
'This week, negotiate something: the price of a used item on Marketplace, a service, a subscription you want to cancel... The worst answer is "no", and you''ll have practiced.',
'finance', '{"Accepting listed prices","Lack of confidence"}', '{"Negotiation","Savings","Confidence"}', 100,
'Negotiation is a life skill. Almost everything is negotiable: salaries, prices, terms... People who negotiate get more. It''s learned through practice.',
'Dare to negotiate regularly. You''ll be surprised what you can get.',
'{"You''ll get better deals","You''ll save money","You''ll develop confidence"}',
NULL, 'en', 'leader'),

('FINA-09-EN', 'FIND YOUR MONEY LEAKS',
'Review your spending from the last 3 months (or your parents'' with permission). Identify 3 "leaks": forgotten subscriptions, avoidable repeat purchases, unnecessary fees. Eliminate or reduce them.',
'finance', '{"Wasted money","Forgotten subscriptions"}', '{"Optimization","Audit","Efficiency"}', 100,
'Small leaks make big holes. $10/month of useless stuff = $120/year = $1,200 in 10 years. Plugging leaks is the easiest way to save more.',
'Do this audit every 3 months. New leaks appear regularly.',
'{"You''ll recover wasted money","You''ll simplify your life","You''ll save without extra effort"}',
NULL, 'en', 'leader'),

('FINA-10-EN', 'SET A 1-YEAR MONEY GOAL',
'Set an achievable 1-year financial goal: save $X for something specific, build an emergency fund, pay for something yourself... Break it into monthly targets.',
'finance', '{"No goal","No motivation"}', '{"Goals","Planning","Discipline"}', 100,
'A goal without a plan is just a wish. Breaking it into monthly steps makes it achievable and trackable. Each month, you see your progress.',
'Always have an active financial goal. It guides your daily choices.',
'{"You''ll reach your goal","You''ll develop discipline","You''ll gain financial confidence"}',
NULL, 'en', 'leader'),

-- PROFESSIONAL PREPARATION (10 défis)
('PROF-01-EN', 'CREATE OR UPDATE YOUR RESUME',
'Create (or update) your resume: contact info, education, experiences (jobs, internships, volunteering, clubs, personal projects), skills, relevant coursework. Keep it to 1 page. Use action verbs.',
'professional', '{"No resume","Weak resume"}', '{"Resume","Presentation","Preparation"}', 100,
'Your resume is your professional first impression. A recruiter or college admissions officer spends about 6 seconds on it. It must be clear, scannable, and show your value. No walls of text!',
'Have an adult or career counselor review your resume. Use professional templates.',
'{"You''ll be ready for opportunities","You''ll present yourself professionally","You''ll gain confidence"}',
NULL, 'en', 'leader'),

('PROF-02-EN', 'PREPARE YOUR ELEVATOR PITCH',
'Write and practice a 2-minute pitch about yourself: Who you are, 2-3 key experiences or skills, what you''re looking for. Record yourself and improve until it flows naturally.',
'professional', '{"Interview anxiety","Unclear presentation"}', '{"Pitch","Interview","Communication"}', 100,
'"Tell me about yourself" is the #1 interview and networking question. Having a prepared pitch gives you confidence and makes a strong impression. Not too long, not robotic.',
'Adapt your pitch to different contexts but keep the core structure.',
'{"You''ll be ready for interviews","You''ll make strong first impressions","You''ll present yourself with confidence"}',
NULL, 'en', 'leader'),

('PROF-03-EN', 'BUILD YOUR LINKEDIN PROFILE',
'Create (or optimize) your LinkedIn profile: professional photo, compelling headline (not just "Student"), summary that shows your value, detailed experiences with impact.',
'professional', '{"Professional invisibility","Weak network"}', '{"LinkedIn","Professional presence","Visibility"}', 100,
'LinkedIn is the #1 professional networking platform. Recruiters, college alumni, and professionals use it constantly. A strong profile makes you visible and credible.',
'Update your LinkedIn regularly with new experiences and achievements.',
'{"You''ll be professionally visible","You''ll network effectively","You''ll attract opportunities"}',
NULL, 'en', 'leader'),

('PROF-04-EN', 'MAP YOUR NETWORK',
'List all adults you know (family, parents'' friends, teachers, coaches, neighbors, people from church/community...). For each, note their job/industry. You already have a bigger network than you think!',
'professional', '{"Underused connections","Missed opportunities"}', '{"Networking","Contacts","Opportunities"}', 100,
'70-80% of jobs are never posted publicly. They''re filled through connections and word of mouth. Your network = your opportunity radar. First step: realize what you already have.',
'Maintain your contacts. An occasional message or holiday greeting is enough.',
'{"You''ll see hidden opportunities","You''ll use your connections better","You''ll grow your network"}',
NULL, 'en', 'leader'),

('PROF-05-EN', 'REACH OUT TO A PROFESSIONAL',
'Identify someone on LinkedIn or through your network with an interesting career path. Send a polite message asking for 15 minutes of their time for informational advice.',
'professional', '{"Isolation","Lack of guidance"}', '{"Networking","Initiative","Contacts"}', 100,
'Most people love to help and share their story. Most polite requests get a positive response. This is how real networks are built.',
'Reach out to professionals regularly. About 1 in 3 will respond positively.',
'{"You''ll create valuable contacts","You''ll get real advice","You''ll grow your network"}',
NULL, 'en', 'leader'),

('PROF-06-EN', 'DO A MOCK INTERVIEW',
'Ask an adult (parent, teacher, counselor, family friend) to give you a mock interview. Prepare for classic questions: "Tell me about yourself", "Strengths and weaknesses", "Why are you interested?", "Questions for us?"',
'professional', '{"Interview nerves","Weak answers"}', '{"Interview skills","Preparation","Confidence"}', 100,
'Practice eliminates nerves. Interview questions are predictable. By practicing, you''ll be calm and confident when it''s real.',
'Do mock interviews with different people. Each perspective helps.',
'{"You''ll be less nervous","You''ll answer better","You''ll increase your chances"}',
NULL, 'en', 'leader'),

('PROF-07-EN', 'LEARN PROFESSIONAL NORMS',
'Research professional world norms: how to write a professional email, meeting etiquette, dress codes by industry, common mistakes to avoid...',
'professional', '{"Looking unprofessional","Amateur mistakes"}', '{"Professionalism","Norms","Integration"}', 100,
'The professional world has unwritten rules. Not knowing them makes you look inexperienced. Mastering them gives you an edge over other newcomers.',
'Observe professionals around you and learn their norms.',
'{"You''ll appear professional","You''ll avoid embarrassing mistakes","You''ll integrate more easily"}',
NULL, 'en', 'leader'),

('PROF-08-EN', 'WRITE A PROFESSIONAL EMAIL',
'Write a perfect professional email: clear subject line, appropriate greeting, short paragraphs, clear request or call to action, professional sign-off, proper signature.',
'professional', '{"Unprofessional emails","Unclear communication"}', '{"Email etiquette","Communication","Professionalism"}', 100,
'Your emails are your written reputation. A sloppy email hurts you. A polished email builds trust and credibility. Master this skill early.',
'Always proofread professional emails before sending. Small mistakes are costly.',
'{"You''ll communicate professionally","You''ll be taken seriously","You''ll avoid miscommunication"}',
NULL, 'en', 'leader'),

('PROF-09-EN', 'TALK TO A RECENT GRAD',
'Find someone who started working or entered college in the last 2 years. Ask: What surprised you most? What do you wish you''d known before? What advice would you give?',
'professional', '{"Unrealistic expectations","Unpreparedness"}', '{"Real advice","Preparation","Realistic expectations"}', 100,
'Recent grads and new employees remember what was hard. Their advice is often more relevant than veterans who''ve forgotten what it was like to be new.',
'Talk to several recent grads from different paths.',
'{"You''ll get practical advice","You''ll avoid common mistakes","You''ll be better prepared"}',
NULL, 'en', 'leader'),

('PROF-10-EN', 'PLAN YOUR FIRST 90 DAYS',
'Imagine you start a new job or college next Monday. Plan your first 90 days: Weeks 1-2 (observe, learn, ask questions), Weeks 3-6 (start contributing), Weeks 7-12 (deliver real value).',
'professional', '{"Bad first impression","Slow start"}', '{"Integration","Planning","Making an impact"}', 100,
'Your first 90 days define your reputation. Arrive with a plan, not just "I''ll figure it out." Be intentional from day one.',
'Apply this mindset to every new situation (new school year, new job, new team...).',
'{"You''ll make a strong first impression","You''ll integrate faster","You''ll deliver value quickly"}',
NULL, 'en', 'leader')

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
  variables = EXCLUDED.variables,
  language = EXCLUDED.language,
  age_level = EXCLUDED.age_level;


-- ============================================================
-- MISE À JOUR launch_week POUR PRIORISATION
-- (Même priorisation que les défis FR correspondants)
-- ============================================================

-- CHALLENGER (20 défis prioritaires)
UPDATE daily_challenge_templates SET launch_week = 18 WHERE id = 'CRIT-01-EN';
UPDATE daily_challenge_templates SET launch_week = 1 WHERE id = 'CRIT-02-EN';
UPDATE daily_challenge_templates SET launch_week = 6 WHERE id = 'CRIT-03-EN';
UPDATE daily_challenge_templates SET launch_week = 15 WHERE id = 'CRIT-04-EN';
UPDATE daily_challenge_templates SET launch_week = 10 WHERE id = 'CRIT-06-EN';
UPDATE daily_challenge_templates SET launch_week = 13 WHERE id = 'CRIT-10-EN';
UPDATE daily_challenge_templates SET launch_week = 2 WHERE id = 'CREA-02-EN';
UPDATE daily_challenge_templates SET launch_week = 8 WHERE id = 'CREA-05-EN';
UPDATE daily_challenge_templates SET launch_week = 9 WHERE id = 'AFFI-01-EN';
UPDATE daily_challenge_templates SET launch_week = 17 WHERE id = 'AFFI-03-EN';
UPDATE daily_challenge_templates SET launch_week = 12 WHERE id = 'AFFI-04-EN';
UPDATE daily_challenge_templates SET launch_week = 3 WHERE id = 'AFFI-06-EN';
UPDATE daily_challenge_templates SET launch_week = 14 WHERE id = 'AFFI-07-EN';
UPDATE daily_challenge_templates SET launch_week = 5 WHERE id = 'AFFI-09-EN';
UPDATE daily_challenge_templates SET launch_week = 20 WHERE id = 'AFFI-10-EN';
UPDATE daily_challenge_templates SET launch_week = 4 WHERE id = 'DIGI-01-EN';
UPDATE daily_challenge_templates SET launch_week = 7 WHERE id = 'DIGI-03-EN';
UPDATE daily_challenge_templates SET launch_week = 16 WHERE id = 'DIGI-04-EN';
UPDATE daily_challenge_templates SET launch_week = 11 WHERE id = 'DIGI-06-EN';
UPDATE daily_challenge_templates SET launch_week = 19 WHERE id = 'DIGI-10-EN';

-- LEADER (20 défis prioritaires)
UPDATE daily_challenge_templates SET launch_week = 5 WHERE id = 'ORIE-01-EN';
UPDATE daily_challenge_templates SET launch_week = 8 WHERE id = 'ORIE-04-EN';
UPDATE daily_challenge_templates SET launch_week = 2 WHERE id = 'ORIE-05-EN';
UPDATE daily_challenge_templates SET launch_week = 17 WHERE id = 'ORIE-06-EN';
UPDATE daily_challenge_templates SET launch_week = 12 WHERE id = 'ORIE-09-EN';
UPDATE daily_challenge_templates SET launch_week = 6 WHERE id = 'LEAD-02-EN';
UPDATE daily_challenge_templates SET launch_week = 13 WHERE id = 'LEAD-03-EN';
UPDATE daily_challenge_templates SET launch_week = 9 WHERE id = 'LEAD-04-EN';
UPDATE daily_challenge_templates SET launch_week = 16 WHERE id = 'LEAD-06-EN';
UPDATE daily_challenge_templates SET launch_week = 3 WHERE id = 'LEAD-07-EN';
UPDATE daily_challenge_templates SET launch_week = 19 WHERE id = 'LEAD-09-EN';
UPDATE daily_challenge_templates SET launch_week = 14 WHERE id = 'FINA-02-EN';
UPDATE daily_challenge_templates SET launch_week = 7 WHERE id = 'FINA-03-EN';
UPDATE daily_challenge_templates SET launch_week = 1 WHERE id = 'FINA-04-EN';
UPDATE daily_challenge_templates SET launch_week = 10 WHERE id = 'FINA-06-EN';
UPDATE daily_challenge_templates SET launch_week = 18 WHERE id = 'FINA-08-EN';
UPDATE daily_challenge_templates SET launch_week = 15 WHERE id = 'PROF-01-EN';
UPDATE daily_challenge_templates SET launch_week = 11 WHERE id = 'PROF-02-EN';
UPDATE daily_challenge_templates SET launch_week = 4 WHERE id = 'PROF-04-EN';
UPDATE daily_challenge_templates SET launch_week = 20 WHERE id = 'PROF-10-EN';
