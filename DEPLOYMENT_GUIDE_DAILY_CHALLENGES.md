# 🚀 GUIDE DE DÉPLOIEMENT - DÉFIS QUOTIDIENS

## ✅ ÉTAPES À SUIVRE

### 1️⃣ Exécuter la Migration SQL dans Supabase

1. **Ouvrir Supabase Dashboard**
   - Aller sur [https://supabase.com/dashboard](https://supabase.com/dashboard)
   - Sélectionner votre projet Apex

2. **Ouvrir SQL Editor**
   - Cliquer sur "SQL Editor" dans le menu latéral

3. **Exécuter la migration principale**
   - Créer une nouvelle query
   - Copier-coller le contenu de `supabase/daily_challenges_migration.sql`
   - Cliquer sur "Run" ou "Ctrl + Enter"
   - ✅ Vérifier qu'il n'y a pas d'erreurs

4. **Charger les templates de défis (optionnel mais recommandé)**
   - Créer une nouvelle query
   - Copier-coller le contenu de `supabase/daily_challenge_templates_seed.sql`
   - Cliquer sur "Run"
   - ✅ Cela ajoute 10 défis prédéfinis

### 2️⃣ Redémarrer l'Application

```bash
# Arrêter le serveur actuel (Ctrl+C dans le terminal)
# Puis relancer :
cd /Users/gregorymittelette/Documents/Apex-Desktop
npx expo start
```

### 3️⃣ Tester sur Mobile (Expo Go)

1. **Scanner le QR code** avec l'app Expo Go
2. **Se connecter en tant qu'Explorateur**
3. **Dans le Dashboard** : Cliquer sur le bouton "📅" (4ème mini-bouton circulaire en haut)
4. **Voir le défi du jour** (si aucun n'existe, il sera généré automatiquement)
5. **Faire le rapport** : Cliquer sur "Faire mon rapport"
6. **Remplir les champs** + auto-évaluation (1-5 étoiles)
7. **Soumettre** et voir l'écran de récompenses 🎉
8. **Vérifier les XP** dans le dashboard

### 4️⃣ Tester sur Desktop (Web)

```bash
# Lancer le serveur web
npx expo start --web --port 8080
```

1. **Se connecter en tant qu'Explorateur**
2. **Dans le Dashboard** : Cliquer sur le bouton orange "📅 Défi du Jour" en haut à droite
3. **Suivre le même flow** que sur mobile

### 5️⃣ Tester en tant que Mentor (Desktop uniquement pour l'instant)

1. **Se connecter en tant que Mentor**
2. **Cliquer sur l'onglet "📅 Rapports Quotidiens"** (4ème onglet)
3. **Voir le placeholder** "Coming Soon" (l'implémentation complète sera faite plus tard)

---

## 🧪 TESTS À FAIRE

### ✅ Checklist Complète

- [ ] Migration SQL exécutée sans erreur
- [ ] Templates de défis insérés (10 défis)
- [ ] App mobile démarre sans crash
- [ ] Bouton "📅" visible dans le dashboard Explorer (mobile)
- [ ] Clic sur le bouton → écran "Défi du Jour" s'affiche
- [ ] Titre, description, objectif et conseils s'affichent correctement
- [ ] Clic sur "Faire mon rapport" → formulaire s'affiche
- [ ] Tous les champs sont obligatoires (validation)
- [ ] Auto-évaluation fonctionne (1-5 étoiles)
- [ ] Soumission du rapport → écran de récompenses
- [ ] XP affichés correctement (50 + rating*5)
- [ ] Retour au dashboard → XP mis à jour
- [ ] Sur desktop : bouton orange "Défi du Jour" visible
- [ ] Sur desktop (mentor) : onglet "Rapports Quotidiens" visible

---

## 🐛 EN CAS DE PROBLÈME

### Erreur : "relation does not exist"
→ La migration SQL n'a pas été exécutée. Retourner à l'étape 1️⃣.

### Erreur : "window functions are not allowed"
→ Utiliser la version corrigée de `daily_challenges_migration.sql` (sans la vue `daily_challenge_stats`)

### Le défi ne s'affiche pas
→ Vérifier que les templates ont été insérés avec `daily_challenge_templates_seed.sql`

### Le bouton "📅" ne fait rien
→ Vérifier dans `App.tsx` que les routes `DailyChallenge`, `DailyReport`, `DailyReward` sont bien ajoutées

### L'app mobile crash
→ Vérifier les imports dans `App.tsx` et que tous les fichiers sont bien créés

### Les XP ne s'ajoutent pas
→ Vérifier dans Supabase que la fonction `calculate_daily_challenge_rewards` existe et fonctionne

---

## 📊 VÉRIFICATION DANS SUPABASE

1. **Aller dans "Table Editor"**
2. **Vérifier les tables** :
   - `daily_challenge_templates` : Doit contenir 10 lignes (si seed exécuté)
   - `daily_challenges` : Vide au début, se remplit quand les explorateurs génèrent des défis

3. **Tester manuellement la génération** (optionnel) :
   ```sql
   -- Remplacer <EXPLORER_UUID> par un vrai UUID d'explorateur
   SELECT generate_daily_challenge_for_explorer('<EXPLORER_UUID>');
   ```

4. **Vérifier qu'un défi a été créé** :
   ```sql
   SELECT * FROM daily_challenges ORDER BY created_at DESC LIMIT 5;
   ```

---

## 🎯 PROCHAINES ÉTAPES (APRÈS VALIDATION)

1. **Ajouter plus de templates** : Créer de nouveaux défis dans `daily_challenge_templates`
2. **Dashboard mentor complet** : Afficher tous les rapports des explorateurs
3. **Validation mentor** : Permettre aux mentors d'attribuer le bonus +50 XP
4. **Notifications** : Rappel quotidien pour faire le rapport
5. **Historique** : Voir tous les défis passés
6. **Badges spéciaux** : "7 jours de suite", "Premier défi"

---

## 📞 BESOIN D'AIDE ?

Si vous rencontrez un problème :
1. Vérifier les logs dans le terminal Expo
2. Vérifier les erreurs dans la console du navigateur (F12)
3. Consulter le fichier `DAILY_CHALLENGE_IMPLEMENTATION.md` pour plus de détails

---

**Bonne chance ! 🚀**





