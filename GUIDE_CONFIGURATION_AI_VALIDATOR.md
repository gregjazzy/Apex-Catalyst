# 🤖 Guide de Configuration - AI Validator (Gemini 1.5 Flash)

**Date**: 17 novembre 2025  
**Statut**: ✅ IMPLÉMENTÉ - Configuration requise

---

## 🎯 Ce qui a été implémenté

### ✅ Backend
- Service `aiValidatorService.ts` avec Gemini 1.5 Flash
- Intégration dans `saveDefiProgress` (validation automatique)
- Fonctions `isAIValidationEnabled` / `setAIValidationEnabled`

### ✅ Frontend
- Interface dans `AdvancedSettingsScreen` (Switch AI ON/OFF)
- Migration SQL ajoutant `ai_validation_enabled` à la table `explorers`
- Colonnes `ai_feedback` et `feedback_source` dans `explorer_progress`

### ✅ Logique
- **Par défaut** : AI activée pour tout le monde
- **Si AI activée** : Feedback automatique + validation si confiance >= 70%
- **Si AI désactivée** : Validation manuelle par le mentor (comme avant)
- **Le mentor garde le contrôle** : Peut toujours corriger/réviser après l'AI

---

## ⚙️ Configuration Requise

### **Étape 1 : Obtenir une clé API Gemini**

1. Aller sur [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Se connecter avec un compte Google
3. Cliquer sur "Create API Key"
4. Copier la clé générée

### **Étape 2 : Configurer la clé API dans l'app**

Ouvrir le fichier `/services/aiValidatorService.ts` et remplacer :

```typescript
const GEMINI_API_KEY = 'YOUR_GEMINI_API_KEY_HERE';
```

Par :

```typescript
const GEMINI_API_KEY = 'VOTRE_CLE_API_ICI';
```

> **⚠️ IMPORTANT** : Ne jamais commit cette clé sur GitHub !  
> En production, utiliser des variables d'environnement.

---

## 📋 Étape 3 : Appliquer la migration SQL

Exécuter le script SQL sur Supabase :

```bash
psql -h wbnhtuktxccnxqqonryg.supabase.co -U postgres -d postgres -f migrations/add_ai_validation_column.sql
```

Ou copier-coller dans l'éditeur SQL de Supabase :

```sql
-- Ajouter la colonne ai_validation_enabled (par défaut activée)
ALTER TABLE explorers 
ADD COLUMN IF NOT EXISTS ai_validation_enabled BOOLEAN DEFAULT true;

-- Ajouter colonnes pour stocker les feedbacks AI
ALTER TABLE explorer_progress 
ADD COLUMN IF NOT EXISTS ai_feedback TEXT;

ALTER TABLE explorer_progress 
ADD COLUMN IF NOT EXISTS feedback_source TEXT DEFAULT 'manual';
-- Valeurs possibles : 'ai', 'mentor', 'ai_edited'

-- Créer un index pour optimiser les requêtes
CREATE INDEX IF NOT EXISTS idx_explorers_ai_validation 
ON explorers(ai_validation_enabled);
```

---

## 🧪 Test de l'AI Validator

### **Test 1 : Explorateur solo**

1. Créer un explorateur sans mentor (mode autonome)
2. Soumettre un défi texte
3. ✅ Vérifier que le feedback AI apparaît instantanément
4. ✅ Vérifier que les XP sont donnés

### **Test 2 : Explorateur avec mentor (AI activée)**

1. Créer un explorateur avec un mentor
2. L'explorateur soumet un défi texte
3. ✅ Le feedback AI est généré automatiquement
4. ✅ Le mentor voit le feedback AI dans le dashboard
5. ✅ Le mentor peut modifier/remplacer le feedback

### **Test 3 : Explorateur avec mentor (AI désactivée)**

1. Ouvrir `AdvancedSettingsScreen`
2. Désactiver le Switch AI
3. L'explorateur soumet un défi texte
4. ✅ Pas de feedback automatique
5. ✅ Le mentor doit valider manuellement (comme avant)

---

## 💰 Coûts Estimés

**Gemini 1.5 Flash** (gratuit jusqu'à 1 500 requêtes/jour) :
- 0-1 500 requêtes/jour : **GRATUIT** ✅
- Au-delà : ~0,07 $ par 1 000 requêtes

**Exemple** :
- 100 explorateurs actifs
- 3 défis/jour/explorateur
- 300 requêtes AI/jour
- **Coût : 0 $/mois** (sous le quota gratuit)

---

## 📊 Monitoring

### **Logs à surveiller**

```typescript
console.log('🤖 AI validation activée, génération du feedback...');
console.log('✅ AI a validé automatiquement le défi');
console.log('⚠️ AI pas assez confiante, laisse au mentor');
console.log('👤 AI désactivée, validation manuelle par le mentor');
console.log('❌ Erreur AI validation:', error);
```

### **Métriques à suivre**

- Nombre de feedbacks AI générés
- Taux de validation automatique (confiance >= 70%)
- Taux de modification par les mentors
- Erreurs API (rate limit, etc.)

---

## 🔧 Personnalisation du Prompt

Le prompt Gemini est dans `aiValidatorService.ts` :

```typescript
function buildPersonalizedPrompt(...)
```

Vous pouvez ajuster :
- Le ton (encourageant, strict, etc.)
- Le niveau de langue (8-9 ans par défaut)
- Les critères de validation
- Le seuil de confiance (70% par défaut)

---

## 🚨 Résolution de Problèmes

### **Problème 1 : "Module not found: @google/generative-ai"**

```bash
npm install @google/generative-ai
```

### **Problème 2 : "API key not valid"**

- Vérifier que la clé API est correcte
- Vérifier que l'API Gemini est activée sur Google Cloud

### **Problème 3 : "Rate limit exceeded"**

- L'AI génère trop de requêtes
- Solution : Augmenter le quota ou désactiver l'AI temporairement

### **Problème 4 : L'AI ne valide jamais automatiquement**

- Vérifier que `confidence >= 70` dans le code
- Vérifier les logs : "⚠️ AI pas assez confiante"
- Ajuster le seuil de confiance si nécessaire

---

## ✅ Checklist de Déploiement

- [ ] Clé API Gemini obtenue
- [ ] Clé API configurée dans `aiValidatorService.ts`
- [ ] Migration SQL appliquée sur Supabase
- [ ] Package `@google/generative-ai` installé
- [ ] Test avec explorateur solo (feedback AI instantané)
- [ ] Test avec explorateur supervisé (AI activée)
- [ ] Test avec explorateur supervisé (AI désactivée)
- [ ] Monitoring des logs activé
- [ ] Documentation lue par le mentor

---

## 🎯 Prochaines Étapes

Une fois l'AI Validator fonctionnel :

1. **Phase 2 : TTS (Text-to-Speech)**
   - Ajouter la vocalisation des feedbacks AI
   - Boutons 🔊 sur tous les écrans

2. **Phase 3 : STT (Speech-to-Text)**
   - Permettre les réponses vocales
   - Boutons 🎤 pour enregistrer

3. **Optimisations**
   - Cache des prompts fréquents
   - Adaptation du ton selon l'âge
   - Analyse des patterns de réponses

---

**Besoin d'aide ?** Consultez la documentation Gemini :  
👉 https://ai.google.dev/docs

---

**🚀 L'AI Validator est prêt à être testé !**




