# 🚀 Déploiement Apex Desktop sur Netlify

## ✅ Configuration terminée

Le projet est maintenant prêt pour être déployé sur Netlify !

### 📦 Ce qui a été préparé :

1. **Build web optimisé** créé dans `dist/`
   - 666 modules bundlés
   - 1.99 MB de JavaScript
   - Assets optimisés

2. **Configuration Netlify** (`netlify.toml`)
   - Commande de build : `npx expo export --platform web`
   - Dossier publié : `dist`
   - Redirections SPA configurées
   - Headers de sécurité
   - Cache optimisé

3. **`.gitignore` mis à jour**
   - Exclut `dist/` et `.netlify/`

---

## 🌐 Déployer sur Netlify

### Option 1 : Via Git (Recommandé)

1. **Pousser le code sur GitHub/GitLab**
   ```bash
   git push origin feature/m12-m13-integration
   ```

2. **Connecter Netlify**
   - Aller sur https://app.netlify.com
   - Cliquer "Add new site" > "Import an existing project"
   - Choisir votre repo
   - Netlify détectera automatiquement `netlify.toml` ✨

3. **Déploiement automatique**
   - Chaque push déclenchera un nouveau build
   - URL de prévisualisation pour chaque PR

### Option 2 : Via Netlify CLI

```bash
# Installer Netlify CLI
npm install -g netlify-cli

# Se connecter
netlify login

# Déployer
netlify deploy --prod
```

### Option 3 : Drag & Drop

1. Builder localement :
   ```bash
   npx expo export --platform web
   ```

2. Sur Netlify, faire glisser le dossier `dist/` sur l'interface

---

## ⚙️ Variables d'environnement

Si vous avez des clés API, ajoutez-les dans Netlify :

1. Site Settings > Build & Deploy > Environment
2. Ajouter :
   - `SUPABASE_URL`
   - `SUPABASE_ANON_KEY`
   - `GEMINI_API_KEY`
   - etc.

---

## 🔍 Vérifications post-déploiement

- [ ] L'application se charge correctement
- [ ] Les routes fonctionnent (SPA redirects)
- [ ] Les assets sont chargés
- [ ] Pas d'erreurs dans la console
- [ ] Version mobile responsive

---

## 📊 Performance

Build actuel :
- **Taille JS** : 1.99 MB
- **Modules** : 666
- **Temps de build** : ~3.4s

Pour optimiser :
- Activer le code splitting
- Lazy loading des routes
- Compression Brotli (activée par défaut sur Netlify)

---

## 🆘 Troubleshooting

**Erreur "Page not found" sur les routes** :
- Vérifier que `netlify.toml` contient la redirection SPA

**Build échoue** :
- Vérifier Node version (18+)
- Vérifier que toutes les dépendances sont dans `package.json`

**App ne démarre pas** :
- Vérifier les variables d'environnement
- Regarder les logs de build sur Netlify

---

## 🎯 URL de démo

Une fois déployé, votre app sera disponible sur :
`https://[votre-nom-site].netlify.app`

Vous pouvez personnaliser le domaine dans les settings.
