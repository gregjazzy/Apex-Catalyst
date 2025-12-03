// Netlify Function - Proxy sécurisé vers Gemini AI
// La clé API est stockée côté serveur (plus sécurisé)

const fetch = require('node-fetch');

exports.handler = async (event, context) => {
  // Handle CORS
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Content-Type': 'application/json',
  };

  // Handle preflight request
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers,
      body: '',
    };
  }

  // Only allow POST
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: 'Method not allowed' }),
    };
  }

  try {
    // Récupérer la clé API depuis les variables d'environnement Netlify
    const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
    
    if (!GEMINI_API_KEY) {
      console.error('❌ GEMINI_API_KEY non configurée');
      throw new Error('GEMINI_API_KEY not configured');
    }

    // Parse la requête
    const { prompt, model = 'gemini-2.0-flash', imageBase64, imageMimeType } = JSON.parse(event.body);

    if (!prompt) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: 'Missing prompt' }),
      };
    }

    console.log('🤖 Appel Gemini via Netlify Function', imageBase64 ? '(avec image)' : '(texte seul)');

    // Construire les parts de la requête
    const parts = [{ text: prompt }];
    
    // Ajouter l'image si fournie
    if (imageBase64) {
      parts.push({
        inline_data: {
          mime_type: imageMimeType || 'image/jpeg',
          data: imageBase64
        }
      });
    }

    // Appeler l'API Gemini
    const geminiResponse = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: parts
          }],
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: imageBase64 ? 200 : 1024,
          }
        })
      }
    );

    if (!geminiResponse.ok) {
      const error = await geminiResponse.text();
      console.error('❌ Erreur Gemini:', error);
      throw new Error(`Gemini API error: ${geminiResponse.status}`);
    }

    const data = await geminiResponse.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '';

    console.log('✅ Réponse Gemini reçue');

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ text }),
    };

  } catch (error) {
    console.error('❌ Erreur Netlify Function:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: error.message }),
    };
  }
};



