# 📱 Métadonnées pour App Store & Google Play

## 🍎 App Store Connect (iOS)

### Informations de base
- **Nom de l'app**: Apex Junior Explorer
- **Sous-titre**: Développe tes soft skills avec l'IA
- **Catégorie principale**: Éducation
- **Catégorie secondaire**: Famille
- **Classification d'âge**: 4+ (ou 9+ si interaction sociale)
- **Langues**: Français, Anglais

### Description courte (30 caractères max)
```
Soft skills pour 10-18 ans
```

### Description longue (4000 caractères max)
```
🚀 APEX JUNIOR EXPLORER - L'app qui prépare ton enfant au monde de demain !

Développée pour les jeunes de 10 à 18 ans, Apex Junior Explorer est une plateforme éducative innovante qui développe les compétences essentielles du 21ème siècle : pensée critique, créativité, leadership, gestion du stress, et bien plus encore.

✨ POURQUOI APEX JUNIOR EXPLORER ?

Dans un monde où l'IA transforme tous les métiers, les "soft skills" deviennent la clé du succès. Notre application aide votre enfant à développer ces compétences humaines que l'IA ne pourra jamais remplacer.

📚 47 MODULES THÉMATIQUES
• Pensée critique et argumentation
• Créativité et innovation
• Leadership et travail d'équipe
• Gestion du stress et prise de parole
• Intelligence artificielle et numérique
• Orientation professionnelle
• Et bien plus encore...

🎮 UNE EXPÉRIENCE GAMIFIÉE
• Défis quotidiens personnalisés
• Système de badges et récompenses (79 badges à débloquer !)
• Progression par niveaux : Explorer, Challenger, Leader
• Tableaux de classement motivants

👨‍👩‍👧 SUIVI PARENTAL
• Dashboard mentor pour suivre la progression
• Feedback personnalisé par IA
• Évaluations et rapports détaillés

🔒 SÉCURITÉ & CONFIDENTIALITÉ
• Conforme RGPD
• Aucune publicité
• Consentement parental intégré
• Données hébergées en Europe

🎯 ADAPTÉ À CHAQUE ÂGE
• Explorer (10-12 ans) : Défis ludiques et accessibles
• Challenger (13-15 ans) : Missions plus complexes
• Leader (16-18 ans) : Préparation au monde professionnel

Téléchargez Apex Junior Explorer et donnez à votre enfant les clés du succès !

---
Développé avec ❤️ pour la nouvelle génération.
```

### Mots-clés (100 caractères max, séparés par virgules)
```
éducation,soft skills,enfants,ados,IA,compétences,apprentissage,gamification,développement personnel
```

### URL Support
```
https://apexjunior.io/support
```

### URL Politique de confidentialité
```
https://apexjunior.io/privacy
```

### Notes de version (v1.0.0)
```
🎉 Première version d'Apex Junior Explorer !

• 47 modules thématiques
• 79 badges à débloquer
• Défis quotidiens personnalisés
• Suivi parental intégré
• Interface adaptée à chaque âge
• Support français et anglais
```

---

## 🤖 Google Play Console (Android)

### Titre (50 caractères max)
```
Apex Junior Explorer - Soft Skills
```

### Description courte (80 caractères max)
```
Développe les soft skills de ton enfant (10-18 ans) avec des défis IA personnalisés
```

### Description longue
```
(Même contenu que iOS ci-dessus)
```

### Classification PEGI
- **PEGI 3** (Contenu adapté à tous les âges)
- Pas de violence, langage grossier, ou contenu pour adultes

### Catégorie
- **Principale**: Éducation
- **Tags**: Éducation, Famille, Apprentissage

---

## 📸 Assets requis

### iOS (App Store)
| Taille | Description | Statut |
|--------|-------------|--------|
| 1290 x 2796 | iPhone 15 Pro Max | ⬜ À créer |
| 1284 x 2778 | iPhone 14 Pro Max | ⬜ À créer |
| 1242 x 2688 | iPhone 11 Pro Max | ⬜ À créer |
| 2048 x 2732 | iPad Pro 12.9" | ⬜ À créer |
| 1024 x 1024 | Icône App Store | ✅ Existant |

### Android (Google Play)
| Taille | Description | Statut |
|--------|-------------|--------|
| 1024 x 500 | Feature Graphic | ⬜ À créer |
| 512 x 512 | Icône Hi-res | ✅ Existant |
| Screenshots | Téléphone + Tablette | ⬜ À créer |

---

## 🔐 Comptes requis

### Apple
- [ ] Apple Developer Account (99€/an)
- [ ] App Store Connect configuré
- [ ] Certificats de distribution créés
- [ ] Profils de provisioning

### Google
- [ ] Google Play Developer Account (25$ one-time)
- [ ] Google Play Console configuré
- [ ] Fichier de clé de service (google-services-key.json)
- [ ] Keystore de production

---

## 📋 Checklist pré-soumission

### Technique
- [x] Version 1.0.0 définie
- [x] Bundle identifier configuré
- [x] Permissions justifiées
- [x] Privacy manifest iOS
- [ ] Build de production testée
- [ ] Pas de console.log en production

### Légal
- [x] Politique de confidentialité (dans l'app)
- [x] Consentement parental (RGPD)
- [ ] URL politique de confidentialité en ligne
- [ ] CGU/Terms of Service

### Contenu
- [ ] Screenshots créées
- [ ] Feature graphic Android
- [ ] Vidéo preview (optionnel)
- [ ] Traductions validées

---

## 🚀 Commandes de build

### iOS
```bash
# Preview (TestFlight interne)
eas build --platform ios --profile preview

# Production (App Store)
eas build --platform ios --profile production

# Soumettre à l'App Store
eas submit --platform ios --profile production
```

### Android
```bash
# Preview (APK pour tests)
eas build --platform android --profile preview

# Production (AAB pour Play Store)
eas build --platform android --profile production

# Soumettre au Play Store
eas submit --platform android --profile production
```

---

*Document créé le 1er décembre 2025*


