# ✅ CHECKLIST DE TEST - AI VALIDATOR

Date : 17 novembre 2025
Statut : PRÊT À TESTER

---

## 🧪 TEST 1 : Vérifier l'interface mentor (2 min)

### Actions :
1. ✅ Migration SQL appliquée
2. ⏳ Lancer l'app : `npm start`
3. ⏳ Se connecter comme MENTOR
4. ⏳ Sélectionner un explorateur
5. ⏳ Cliquer sur "✨ Personnaliser"
6. ⏳ Vérifier la section "🤖 Validation par IA"

### Résultat attendu :
- [ ] Section "🤖 Validation par IA" visible
- [ ] Switch ON/OFF présent
- [ ] Par défaut : Switch = ON (activé)
- [ ] Description affichée
- [ ] Badge "✨ Bêta" visible

---

## 🧪 TEST 2 : Soumettre un défi avec AI activée (3 min)

### Actions :
1. ⏳ Se connecter comme EXPLORATEUR
2. ⏳ Aller dans un module (ex: M12)
3. ⏳ Choisir un défi TEXTE (pas un quiz)
4. ⏳ Écrire une réponse (ex: "J'ai aidé ma sœur en maths")
5. ⏳ Soumettre le défi
6. ⏳ Attendre 2-3 secondes

### Résultat attendu :
- [ ] Feedback AI apparaît automatiquement
- [ ] XP sont donnés (ex: +100 XP)
- [ ] Message encourageant et personnalisé
- [ ] Pas besoin d'attendre le mentor

### Logs à vérifier dans la console :
```
🤖 AI validation activée, génération du feedback...
✅ AI a validé automatiquement le défi
Progression enregistrée pour m12/defi1 avec statut completed (ai).
```

---

## 🧪 TEST 3 : Désactiver l'AI (2 min)

### Actions :
1. ⏳ Se connecter comme MENTOR
2. ⏳ Aller dans "✨ Personnaliser"
3. ⏳ Désactiver le Switch AI (OFF)
4. ⏳ Confirmer le message
5. ⏳ Se reconnecter comme EXPLORATEUR
6. ⏳ Soumettre un nouveau défi

### Résultat attendu :
- [ ] Défi en attente de validation
- [ ] PAS de feedback automatique
- [ ] Message "En attente du mentor"
- [ ] XP non donnés

### Logs à vérifier :
```
👤 AI désactivée, validation manuelle par le mentor
```

---

## 🧪 TEST 4 : Vérifier le feedback dans le dashboard mentor (2 min)

### Actions :
1. ⏳ Réactiver l'AI (Switch ON)
2. ⏳ Explorateur soumet un défi
3. ⏳ Mentor va dans son dashboard
4. ⏳ Regarder "Recent Progress"

### Résultat attendu :
- [ ] Feedback AI visible
- [ ] Source = "ai" dans la DB
- [ ] Mentor peut ajouter un commentaire
- [ ] Mentor peut demander révision si besoin

---

## ❌ PROBLÈMES COURANTS

### Problème 1 : Pas de feedback AI
**Symptôme :** Défi soumis mais pas de feedback
**Logs :** Regarder la console pour voir l'erreur
**Solutions :**
- Vérifier connexion Internet
- Vérifier clé API Gemini
- Vérifier que `ai_validation_enabled = true` dans la DB

### Problème 2 : Erreur "Module not found"
**Symptôme :** App crash au démarrage
**Solution :**
```bash
npm install @google/generative-ai
```

### Problème 3 : Switch AI non visible
**Symptôme :** Section AI absente dans AdvancedSettings
**Solution :**
- Vérifier que le code a été bien déployé
- Redémarrer l'app (Ctrl+C puis `npm start`)

### Problème 4 : "Column does not exist"
**Symptôme :** Erreur lors de la soumission
**Solution :**
- La migration SQL n'a pas été appliquée correctement
- Réexécuter `MIGRATION_AI_VALIDATOR_READY.sql`

---

## ✅ VALIDATION FINALE

Si tous ces points sont ✅ :

- [x] Migration SQL appliquée
- [ ] Interface AI visible (mentor)
- [ ] Switch ON/OFF fonctionne
- [ ] Feedback AI généré automatiquement
- [ ] XP donnés instantanément
- [ ] Logs clairs dans la console
- [ ] Désactivation AI fonctionne

**→ L'AI Validator est OPÉRATIONNEL ! 🎉**

---

## 📊 Métriques à suivre

Après quelques jours d'utilisation :

- Nombre de feedbacks AI générés
- Taux de validation automatique (confiance >= 70%)
- Temps de réponse moyen (devrait être ~2 secondes)
- Taux de modification par les mentors
- Coût API (devrait rester à 0 €)

---

**Date du test :** __________
**Testé par :** __________
**Résultat :** ⭕ SUCCÈS / ⭕ ÉCHEC
**Notes :** 
________________________________________________
________________________________________________




