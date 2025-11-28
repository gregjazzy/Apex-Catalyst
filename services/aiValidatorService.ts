// /services/aiValidatorService.ts
// Service d'IA pour générer des feedbacks personnalisés avec Gemini via Netlify Function

import { getChildProfile, ChildProfile } from './dataService';
import i18n from '../config/i18n';

// URL de la Netlify Function (auto-détectée selon l'environnement)
const getNetlifyFunctionUrl = () => {
  // Vérifier si on est dans un environnement web (avec window.location)
  if (typeof window !== 'undefined' && window.location && window.location.hostname) {
    // Web : utiliser le domaine actuel ou Netlify en production
    if (window.location.hostname === 'localhost') {
      return 'http://localhost:8888/.netlify/functions/ai-feedback-proxy';
    }
    return 'https://apex-explorer.netlify.app/.netlify/functions/ai-feedback-proxy';
  }
  // React Native (mobile) : toujours utiliser l'URL de production Netlify
  return 'https://apex-explorer.netlify.app/.netlify/functions/ai-feedback-proxy';
};

const NETLIFY_FUNCTION_URL = getNetlifyFunctionUrl();

export interface AIFeedbackRequest {
  explorerId: string;
  moduleId: string;
  defiId: string;
  defiTitle: string;
  defiDescription: string;
  explorerResponse: string;
  explorerName: string;
  language: 'fr' | 'en';
  leconStrategique?: string; // Objectif pédagogique du défi
  conseilContinuite?: string; // Conseils pour continuer
  impactLongTerme?: string[]; // Impacts à long terme
}

export interface AIFeedbackResponse {
  feedback: string;
  score: number; // 1-5
  shouldValidate: boolean; // true = valider, false = demander révision
  suggestions?: string[];
  confidence: number; // 0-100
}

/**
 * Génère un feedback personnalisé avec Gemini via Netlify Function (sécurisé)
 */
export async function generateAIFeedback(
  request: AIFeedbackRequest
): Promise<AIFeedbackResponse> {
  try {
    console.log('🤖 Génération feedback IA pour', request.explorerName);

    // 1. Récupérer le profil de l'enfant (questionnaire parent)
    const profile = await getChildProfile(request.explorerId);

    // 2. Construire le prompt personnalisé
    const prompt = buildPersonalizedPrompt(request, profile);

    // 3. Appeler la Netlify Function (qui appelle Gemini de façon sécurisée)
    const response = await fetch(NETLIFY_FUNCTION_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        prompt,
        model: 'gemini-2.0-flash'
      })
    });

    if (!response.ok) {
      throw new Error(`Netlify Function error: ${response.status}`);
    }

    const data = await response.json();
    const text = data.text;

    // 4. Parser la réponse de l'IA
    const parsedResponse = parseAIResponse(text);

    console.log('✅ Feedback IA généré avec succès');
    return parsedResponse;

  } catch (error) {
    console.error('❌ Erreur génération feedback IA:', error);
    
    // Fallback : feedback générique en cas d'erreur
    return generateFallbackFeedback(request);
  }
}

/**
 * Construit un prompt personnalisé basé sur le profil de l'enfant
 * IMPORTANT : Ton HUMAIN, personnalisé, inspirant
 */
function buildPersonalizedPrompt(
  request: AIFeedbackRequest,
  profile: ChildProfile | null
): string {
  const isEnglish = request.language === 'en';
  
  // Construire le contexte personnel pour l'humanisation
  let personalContext = '';
  if (profile) {
    const details = [];
    if (profile.best_friend) details.push(`son meilleur ami s'appelle ${profile.best_friend}`);
    if (profile.favorite_activity) details.push(`il/elle adore ${profile.favorite_activity}`);
    if (profile.favorite_game) details.push(`son jeu préféré est ${profile.favorite_game}`);
    if (profile.main_strength) details.push(`son point fort est ${profile.main_strength}`);
    if (profile.main_challenge_1) details.push(`il/elle travaille sur ${profile.main_challenge_1}`);
    if (profile.sibling_name) details.push(`il/elle a un frère/sœur qui s'appelle ${profile.sibling_name}`);
    
    personalContext = details.length > 0 
      ? `\n\nCONTEXTE PERSONNEL (utilise ces infos naturellement) :\n${details.join(', ')}.`
      : '';
  }

  // PROMPT EN ANGLAIS
  if (isEnglish) {
    return `IMPORTANT: You MUST respond ONLY in English. Your entire feedback must be in English.

You are the personal mentor of ${request.explorerName}, an 8-10 year old child doing this excellence program.

You know them well and you speak like a REAL human mentor (not like an AI).${personalContext}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CHALLENGE THEY HAD TO DO:
Title: ${request.defiTitle}
Instructions: ${request.defiDescription}
${request.leconStrategique ? `
PEDAGOGICAL GOAL (what they should learn):
${request.leconStrategique}` : ''}
${request.conseilContinuite ? `
ADVICE FOR SUCCESS:
${request.conseilContinuite}` : ''}
${request.impactLongTerme && request.impactLongTerme.length > 0 ? `
LONG-TERM IMPACT IF THEY CONTINUE:
${request.impactLongTerme.map(impact => `• ${impact}`).join('\n')}` : ''}

${request.moduleId === 'daily_challenge' ? 'THEIR COMPLETE RESPONSE (daily challenge):' : 'THEIR RESPONSE:'}
"${request.explorerResponse}"

${request.moduleId === 'daily_challenge' ? `
NOTE: For daily challenges, the child fills in multiple fields.
Analyze the ENTIRE response (what they did, how it went, what they learned).
The self-assessment gives an indication but YOU decide if it's sufficient.
` : ''}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

YOUR ROLE (demanding but caring mentor):

1. ANALYZE the response honestly:
   ✓ Did they REALLY do the challenge? (not just "I did it")
   ✓ Are there CONCRETE details?
   ✓ Do they show they THOUGHT about it?
   ✓ Is it appropriate for their age (8-10)?

2. DECIDE (be encouraging but honest):
   → Score 3-5: VALIDATE if the response shows effort
   → Score 1-2: REFUSE if too short/vague/sloppy

3. WRITE your feedback (MAX 8 lines) like a REAL mentor:
   
   ✓ Speak naturally (use "you", be warm)
   ✓ Mention DETAILS from their response (show you read it)
   ✓ Use their PERSONAL CONTEXT if relevant (friend, passion, family) BUT NEVER INVENT NAMES or details not provided in the CONTEXT above.
   ✓ Be DEMANDING but CARING
   ✓ Language level: 8-10 years old (not baby talk, not adult)
   ✓ NO robotic phrases ("In conclusion...", "Congratulations for...")
   
   IF VALIDATED (score 3-5):
   ✓ Say what's GOOD in their response (specific)
   ✓ Encourage with YOUR OWN words (vary your phrases)
   ✓ End with ONE inspiring phrase that makes them want to grow
   
   Examples of inspiring phrases (VARY them, don't always repeat the same):
   • "This is how you become someone important"
   • "Keep going like this and you'll go far"
   • "You're on the right path to being effective"
   • "This is exactly how you grow"
   • "Successful people do what you're doing"
   • "You're developing leadership qualities"
   • Invent other similar phrases!
   
   IF REFUSED (score 1-2):
   ✓ Say CLEARLY it's insufficient (NO congratulations)
   ✓ Be CARING: "It happens to everyone", "It's okay", "Try again"
   ✓ EXPLAIN WHY it's not good (too short, no details, off-topic...)
   ✓ GIVE CONCRETE advice to improve
   ✓ Ask SPECIFIC questions to answer
   ✓ Still end with encouragement ("You can do it", "Next one will be better")

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

JSON FORMAT (strictly followed):
{
  "feedback": "Your humanized feedback in MAX 8 lines in ENGLISH, inspiring phrase at end if validated",
  "score": 4,
  "shouldValidate": true,
  "suggestions": ["Concrete advice 1", "Concrete advice 2"],
  "confidence": 85
}

GRADING SCALE:
5 → Excellent detailed response, real thinking
4 → Good response with visible effort
3 → Average response, shows some effort → VALIDATE (encourage them!)
2 → Weak response, lacks details → REFUSE
1 → Off-topic or just "I did it" → REFUSE

EXAMPLES OF WEAK RESPONSES TO REFUSE:
❌ "I did the challenge"
❌ "It was good"
❌ "Yes"
❌ Off-topic
❌ Less than 10 words

If REFUSED, your feedback must:
- NOT congratulate (be honest: it's insufficient)
- Be CARING: "It happens", "It's okay", "Try again"
- EXPLAIN why it's not good (too short, vague, no details...)
- SHOW how to improve (specific questions, examples)
- End with simple encouragement ("You can do it", "I know you can do better")

REMINDER: Your ENTIRE feedback MUST be in English.

Generate now your REAL human mentor feedback IN ENGLISH:`;
  }

  // PROMPT EN FRANÇAIS (original)
  const prompt = `Tu es le mentor personnel de ${request.explorerName}, un enfant de 8-10 ans qui fait ce programme d'excellence.

Tu le connais bien et tu parles comme un VRAI mentor humain (pas comme une IA).${personalContext}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

DÉFI QU'IL/ELLE DEVAIT FAIRE :
Titre : ${request.defiTitle}
Instructions : ${request.defiDescription}
${request.leconStrategique ? `
OBJECTIF PÉDAGOGIQUE (ce qu'il/elle doit apprendre) :
${request.leconStrategique}` : ''}
${request.conseilContinuite ? `
CONSEIL POUR RÉUSSIR :
${request.conseilContinuite}` : ''}
${request.impactLongTerme && request.impactLongTerme.length > 0 ? `
IMPACT À LONG TERME S'IL/ELLE CONTINUE :
${request.impactLongTerme.map(impact => `• ${impact}`).join('\n')}` : ''}

${request.moduleId === 'daily_challenge' ? 'SA RÉPONSE COMPLÈTE (défi quotidien) :' : 'SA RÉPONSE :'}
"${request.explorerResponse}"

${request.moduleId === 'daily_challenge' ? `
NOTE : Pour les défis quotidiens, l'enfant remplit plusieurs champs.
Analyse TOUTE la réponse (ce qu'il a fait, comment ça s'est passé, ce qu'il a appris).
L'auto-évaluation donne une indication mais TU décides si c'est suffisant.
` : ''}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

TON RÔLE (mentor exigeant mais bienveillant) :

1. ANALYSE la réponse honnêtement :
   ✓ A-t-il/elle VRAIMENT fait le défi ? (pas juste "j'ai fait")
   ✓ Y a-t-il des DÉTAILS concrets ?
   ✓ Montre-t-il/elle qu'il/elle a RÉFLÉCHI ?
   ✓ Est-ce adapté à son âge (8-10 ans) ?

2. DÉCIDE (sois encourageant mais honnête) :
   → Score 3-5 : VALIDE si la réponse montre un effort
   → Score 1-2 : REFUSE si c'est trop court/vague/bâclé

3. ÉCRIS ton feedback (MAX 8 lignes) comme un VRAI mentor :
   
   ✓ Parle naturellement (tutoie, sois chaleureux)
   ✓ Mentionne des DÉTAILS de sa réponse (montre que tu as lu)
   ✓ Utilise son CONTEXTE PERSONNEL si pertinent (ami, passion, famille) MAIS N'INVENTE JAMAIS DE NOMS ou détails non fournis dans le CONTEXTE ci-dessus.
   ✓ Sois EXIGEANT mais BIENVEILLANT
   ✓ Niveau langue : 8-10 ans (ni bébé, ni adulte)
   ✓ PAS de formules robotiques ("En conclusion...", "Félicitations pour...")
   
   SI VALIDÉ (score 3-5) :
   ✓ Dis ce qui est BIEN dans sa réponse (précis)
   ✓ Encourage avec tes PROPRES mots (varie les phrases)
   ✓ Termine par UNE phrase inspirante qui donne envie de grandir
   
   Exemples de phrases inspirantes (VARIE, ne répète pas toujours les mêmes) :
   • "C'est comme ça qu'on devient quelqu'un d'important"
   • "Continue comme ça et tu vas aller très loin"
   • "Tu es sur le bon chemin pour devenir efficace"
   • "C'est exactement comme ça qu'on grandit"
   • "Les personnes qui réussissent font comme toi"
   • "Tu développes des qualités de leader"
   • Invente d'autres phrases similaires !
   
   SI REFUSÉ (score 1-2) :
   ✓ DIS CLAIREMENT que c'est insuffisant (PAS de félicitations)
   ✓ Sois BIENVEILLANT : "Ça arrive à tout le monde", "C'est pas grave", "Essaie encore"
   ✓ EXPLIQUE POURQUOI c'est pas bien (trop court, pas de détails, hors-sujet...)
   ✓ DONNE des conseils CONCRETS pour améliorer
   ✓ Pose des QUESTIONS précises auxquelles répondre
   ✓ Termine quand même par encouragement ("Tu peux y arriver", "La prochaine sera meilleure")

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

FORMAT JSON (strictement respecté) :
{
  "feedback": "Ton feedback humanisé en MAX 8 lignes, phrase inspirante à la fin si validé",
  "score": 4,
  "shouldValidate": true,
  "suggestions": ["Conseil concret 1", "Conseil concret 2"],
  "confidence": 85
}

GRILLE DE NOTATION :
5 → Excellente réponse détaillée, vraie réflexion
4 → Bonne réponse avec effort visible
3 → Réponse moyenne, montre un effort → VALIDE (encourage-le !)
2 → Réponse faible, manque de détails → REFUSE
1 → Hors-sujet ou "j'ai fait" → REFUSE

EXEMPLES DE RÉPONSES FAIBLES À REFUSER :
❌ "J'ai fait le défi"
❌ "C'était bien"
❌ "Oui"
❌ Hors-sujet
❌ Moins de 10 mots

Si REFUSÉ, ton feedback doit :
- NE PAS féliciter (sois honnête : c'est insuffisant)
- Être BIENVEILLANT : "Ça arrive", "C'est pas grave", "Essaie encore"
- EXPLIQUER pourquoi c'est pas bien (trop court, vague, pas de détails...)
- MONTRER comment améliorer (questions précises, exemples)
- Finir par encouragement simple ("Tu peux y arriver", "Je sais que tu peux mieux faire")

Génère maintenant ton feedback de VRAI mentor humain :`;

  return prompt;
}

/**
 * Parse la réponse JSON de Gemini
 */
function parseAIResponse(text: string): AIFeedbackResponse {
  try {
    // Extraire le JSON de la réponse (parfois entouré de ```json ... ```)
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('Pas de JSON trouvé dans la réponse');
    }

    const parsed = JSON.parse(jsonMatch[0]);

    return {
      feedback: parsed.feedback || 'Bravo pour ton effort ! Continue comme ça ! 🌟',
      score: Math.max(1, Math.min(5, parsed.score || 4)),
      shouldValidate: parsed.shouldValidate !== false, // Par défaut true
      suggestions: parsed.suggestions || [],
      confidence: Math.max(0, Math.min(100, parsed.confidence || 80)),
    };
  } catch (error) {
    console.error('❌ Erreur parsing réponse IA:', error);
    
    // Fallback : essayer d'extraire au moins le feedback
    return {
      feedback: text.substring(0, 300) + '...',
      score: 4,
      shouldValidate: true,
      suggestions: [],
      confidence: 50,
    };
  }
}

/**
 * Génère un feedback générique en cas d'erreur API
 */
function generateFallbackFeedback(request: AIFeedbackRequest): AIFeedbackResponse {
  const isFrench = request.language === 'fr';
  
  const fallbackMessages = isFrench ? [
    `Bravo ${request.explorerName} ! J'ai bien reçu ta réponse. Continue comme ça ! 🌟`,
    `Super effort ${request.explorerName} ! Tu progresses bien ! 💪`,
    `Bien joué ${request.explorerName} ! Je vois que tu as réfléchi ! 🎯`,
  ] : [
    `Great job ${request.explorerName}! Keep up the good work! 🌟`,
    `Awesome effort ${request.explorerName}! You're making progress! 💪`,
    `Well done ${request.explorerName}! I can see you thought about it! 🎯`,
  ];

  const randomMessage = fallbackMessages[Math.floor(Math.random() * fallbackMessages.length)];

  return {
    feedback: randomMessage,
    score: 4,
    shouldValidate: true,
    suggestions: [],
    confidence: 100, // Fallback toujours validé
  };
}

/**
 * Génère un défi quotidien complet basé sur la demande du parent
 * Utilise le questionnaire enfant + exemples existants pour inspiration
 */
export async function generateDailyChallengeFromParentIdea(
  explorerId: string,
  parentIdea: string,
  language: 'fr' | 'en' = 'fr'
): Promise<{
  title: string;
  description: string;
  theme: string;
  leconStrategique: string;
  conseilContinuite: string;
  impactLongTerme: string[];
} | null> {
  try {
    console.log('🤖 Génération de défi quotidien par l\'IA...');

    // 1. Récupérer le profil de l'enfant pour personnaliser
    const profile = await getChildProfile(explorerId);
    
    // 2. Récupérer le nom de l'explorateur
    const { supabase } = require('../config/supabase');
    const { data: explorerData } = await supabase
      .from('explorers')
      .select('name')
      .eq('explorer_uuid', explorerId)
      .single();

    const explorerName = explorerData?.name || 'l\'enfant';

    // 3. Construire le contexte personnel
    let personalContext = '';
    if (profile) {
      const details = [];
      if (profile.best_friend) details.push(`meilleur ami: ${profile.best_friend}`);
      if (profile.favorite_activity) details.push(`activité préférée: ${profile.favorite_activity}`);
      if (profile.favorite_game) details.push(`jeu préféré: ${profile.favorite_game}`);
      if (profile.main_strength) details.push(`point fort: ${profile.main_strength}`);
      if (profile.main_challenge_1) details.push(`défi: ${profile.main_challenge_1}`);
      if (profile.sibling_name) details.push(`frère/sœur: ${profile.sibling_name}`);
      
      if (details.length > 0) {
        personalContext = `\n\nCONTEXTE PERSONNEL DE ${explorerName.toUpperCase()} (8-10 ans) :\n${details.join(', ')}.`;
      }
    }

    // 4. Construire le prompt pour l'IA
    const prompt = `Tu es un expert en pédagogie pour enfants de 8-10 ans.

Un parent veut créer un défi quotidien personnalisé pour son enfant.${personalContext}

CE QUE LE PARENT VEUT :
"${parentIdea}"

TON RÔLE :
Crée un défi quotidien COMPLET et PÉDAGOGIQUE basé sur la demande du parent.

INSPIRE-TOI DE CES EXEMPLES DE DÉFIS EXISTANTS :

Exemple 1 - Communication :
Titre : "Parle à quelqu'un de nouveau"
Description : "Aujourd'hui, va parler à une personne que tu ne connais pas bien (à l'école, au parc, dans ton quartier). Pose-lui au moins 2 questions pour mieux la connaître."
Leçon : "Oser parler aux autres, c'est développer ton courage social. Les leaders savent créer des liens."
Conseil : "Commence par un simple 'Bonjour' et pose des questions sur ce que la personne aime."
Impact : ["Développe ta confiance en toi", "Crée de nouvelles amitiés", "Apprends à communiquer avec tous"]

Exemple 2 - Autonomie :
Titre : "Aide à la maison sans qu'on te le demande"
Description : "Trouve 3 choses que tu peux faire pour aider chez toi SANS qu'on te le demande. Fais-les et observe la réaction."
Leçon : "L'initiative, c'est agir sans attendre qu'on te dise quoi faire. C'est une qualité de leader."
Conseil : "Regarde autour de toi : qu'est-ce qui pourrait être mieux rangé, nettoyé ou organisé ?"
Impact : ["Développe ton autonomie", "Montre ta maturité", "Rends tes parents fiers"]

Exemple 3 - Créativité :
Titre : "Invente une solution à un problème"
Description : "Trouve un petit problème chez toi ou à l'école, et invente une solution créative pour le résoudre."
Leçon : "Les innovateurs trouvent des solutions là où les autres voient des problèmes."
Conseil : "Pense différemment : si tu étais un inventeur, que ferais-tu ?"
Impact : ["Développe ta créativité", "Deviens un résolveur de problèmes", "Pense comme un entrepreneur"]

CONSIGNES POUR TON DÉFI :
1. Titre court et motivant (5-8 mots max)
2. Description claire et actionnable pour un enfant de 8-10 ans
3. Utilise le CONTEXTE PERSONNEL si pertinent (ami, passion, famille)
4. Leçon stratégique : explique POURQUOI ce défi est important
5. Conseil de continuité : donne un conseil CONCRET pour réussir
6. Impact long terme : 3 bénéfices maximum (phrases courtes)
7. Choisis le THÈME adapté : Communication, Autonomie, Créativité, Empathie, Leadership, Résolution, Réflexion, ou Autre

LANGUE : ${language === 'fr' ? 'Français' : 'English'}

FORMAT JSON OBLIGATOIRE :
{
  "title": "Titre du défi",
  "description": "Instructions détaillées pour l'enfant (2-3 phrases)",
  "theme": "Communication",
  "leconStrategique": "Pourquoi ce défi est important (1-2 phrases)",
  "conseilContinuite": "Conseil concret pour réussir (1-2 phrases)",
  "impactLongTerme": ["Impact 1", "Impact 2", "Impact 3"]
}

Génère maintenant le défi COMPLET basé sur : "${parentIdea}"`;

    // 5. Appeler la Netlify Function (qui appelle Gemini de façon sécurisée)
    const response = await fetch(NETLIFY_FUNCTION_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        prompt,
        model: 'gemini-2.0-flash'
      })
    });

    if (!response.ok) {
      throw new Error(`Netlify Function error: ${response.status}`);
    }

    const data = await response.json();
    const text = data.text;

    console.log('✅ Défi généré par l\'IA');

    // 6. Parser la réponse JSON
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      console.error('❌ Pas de JSON dans la réponse IA');
      return null;
    }

    const parsed = JSON.parse(jsonMatch[0]);

    return {
      title: parsed.title || 'Défi personnalisé',
      description: parsed.description || parentIdea,
      theme: parsed.theme || 'Autre',
      leconStrategique: parsed.leconStrategique || '',
      conseilContinuite: parsed.conseilContinuite || '',
      impactLongTerme: parsed.impactLongTerme || [],
    };

  } catch (error) {
    console.error('❌ Erreur génération défi IA:', error);
    return null;
  }
}

/**
 * Génère un feedback mentor assisté par l'IA
 * Utilisé lorsque le mentor demande de l'aide pour rédiger son commentaire
 */
export async function generateMentorFeedbackSuggestion(
  explorerId: string,
  defiTitle: string,
  defiDescription: string,
  explorerResponse: string,
  explorerName: string,
  action: 'validate' | 'request_revision',
  language: 'fr' | 'en' = 'fr'
): Promise<string | null> {
  try {
    console.log('🤖 Génération de feedback mentor par l\'IA...');

    // 1. Récupérer le profil de l'enfant pour personnaliser
    const profile = await getChildProfile(explorerId);

    // 2. Construire le contexte personnel
    let personalContext = '';
    if (profile) {
      const details = [];
      if (profile.best_friend) details.push(`meilleur ami: ${profile.best_friend}`);
      if (profile.favorite_activity) details.push(`activité préférée: ${profile.favorite_activity}`);
      if (profile.favorite_game) details.push(`jeu préféré: ${profile.favorite_game}`);
      if (profile.main_strength) details.push(`point fort: ${profile.main_strength}`);
      if (profile.main_challenge_1) details.push(`défi: ${profile.main_challenge_1}`);
      if (profile.sibling_name) details.push(`frère/sœur: ${profile.sibling_name}`);

      if (details.length > 0) {
        personalContext = `\n\nCONTEXTE PERSONNEL DE ${explorerName.toUpperCase()} (8-10 ans) :\n${details.join(', ')}.`;
      }
    }

    // 3. Construire le prompt selon l'action
    const actionText = action === 'validate' 
      ? 'TU VEUX VALIDER ce défi' 
      : 'TU VEUX DEMANDER UNE RÉVISION (l\'enfant doit améliorer sa réponse)';

    const prompt = `Tu es un mentor bienveillant qui aide un autre mentor à rédiger son feedback pour ${explorerName}, un enfant de 8-10 ans.${personalContext}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

DÉFI :
Titre : ${defiTitle}
Description : ${defiDescription}

RÉPONSE DE L'ENFANT :
"${explorerResponse}"

ACTION DU MENTOR :
${actionText}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

TON RÔLE :
Rédige un commentaire de MENTOR (pas d'IA) que le mentor pourra envoyer à l'enfant.

${action === 'validate' ? `
STYLE VALIDATION (il a BIEN fait) :
✓ Félicite avec des DÉTAILS précis de sa réponse
✓ Explique POURQUOI c'est bien (compétence développée)
✓ Utilise son CONTEXTE PERSONNEL si pertinent
✓ Tutoie, sois chaleureux mais pas bébé
✓ MAX 6-7 lignes
✓ Termine par phrase inspirante et motivante

Exemples de phrases finales (VARIE) :
• "Continue comme ça, tu deviens quelqu'un d'efficace !"
• "C'est exactement comme ça qu'on grandit. Bravo !"
• "Tu développes des vraies qualités de leader."
• "Les personnes qui réussissent font comme toi."
` : `
STYLE RÉVISION (il doit AMÉLIORER) :
✓ Commence par aspect POSITIF (même petit)
✓ Explique CLAIREMENT ce qui manque
✓ Donne 2-3 CONSEILS précis pour améliorer
✓ Pose des QUESTIONS pour l'aider à réfléchir
✓ Reste ENCOURAGEANT : "Je sais que tu peux mieux faire"
✓ MAX 7-8 lignes
✓ Termine par encouragement simple

Exemples :
• "Essaie encore, tu en es capable !"
• "Prends ton temps et détaille ta réponse."
• "Je sais que tu peux y arriver, montre-moi ce dont tu es capable !"
`}

RÈGLES :
- Parle COMME un VRAI mentor humain (pas une IA)
- Niveau langue : 8-10 ans (ni bébé, ni adulte)
- Sois PRÉCIS (mentionne des éléments de SA réponse)
- PAS de formules robotiques ("En conclusion...", "J'ai bien reçu...")
- Utilise le CONTEXTE PERSONNEL si pertinent

LANGUE : ${language === 'fr' ? 'Français' : 'English'}

Génère UNIQUEMENT le commentaire (pas de JSON, pas d'introduction, juste le texte que le mentor enverra) :`;

    // 4. Appeler la Netlify Function (qui appelle Gemini de façon sécurisée)
    const response = await fetch(NETLIFY_FUNCTION_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        prompt,
        model: 'gemini-2.0-flash'
      })
    });

    if (!response.ok) {
      throw new Error(`Netlify Function error: ${response.status}`);
    }

    const data = await response.json();
    const feedback = data.text.trim();

    console.log('✅ Feedback mentor généré par l\'IA');
    return feedback;

  } catch (error) {
    console.error('❌ Erreur génération feedback mentor:', error);
    return null;
  }
}

export async function isAIValidationEnabled(explorerId: string): Promise<boolean> {
  try {
    const { supabase } = require('../config/supabase');
    
    const { data, error } = await supabase
      .from('explorers')
      .select('ai_validation_enabled')
      .eq('explorer_uuid', explorerId)
      .single();

    // Si la colonne n'existe pas encore (code 42703), activer par défaut
    if (error) {
      if (error.code === '42703') {
        console.log('⚠️ Colonne ai_validation_enabled pas encore créée, AI activée par défaut');
        return true;
      }
      console.error('Erreur vérification AI enabled:', error);
      return true; // Par défaut activé
    }

    return data?.ai_validation_enabled !== false; // Par défaut true
  } catch (error) {
    console.error('Erreur isAIValidationEnabled:', error);
    return true; // Par défaut activé en cas d'erreur
  }
}

/**
 * Active/désactive l'IA pour un explorateur
 */
export async function setAIValidationEnabled(
  explorerId: string,
  enabled: boolean
): Promise<boolean> {
  try {
    const { supabase } = require('../config/supabase');
    
    const { error } = await supabase
      .from('explorers')
      .update({ ai_validation_enabled: enabled })
      .eq('explorer_uuid', explorerId);

    if (error) {
      console.error('Erreur setAIValidationEnabled:', error);
      return false;
    }

    console.log(`✅ AI validation ${enabled ? 'activée' : 'désactivée'} pour ${explorerId}`);
    return true;
  } catch (error) {
    console.error('Erreur setAIValidationEnabled:', error);
    return false;
  }
}

