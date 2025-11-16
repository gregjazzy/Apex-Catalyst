# 📋 QUESTIONNAIRE PARENT - PERSONNALISATION ENFANT

**Date de création** : 16 novembre 2025
**Objectif** : Collecter les données pour personnaliser les défis quotidiens

---

## 🎯 Structure du Questionnaire

### Question 1 : Meilleur ami
**Question** : Quel est le prénom du meilleur ami de votre enfant ?
**Variable** : `{best_friend}`
**Type** : Texte libre
**Exemple** : "Lucas"

---

### Question 2 : Activité préférée
**Question** : Quelle est l'activité préférée de votre enfant ?
**Variable** : `{favorite_activity}`
**Type** : Texte libre
**Exemple** : "Football", "Dessin", "Lecture"

---

### Question 3 : Jeu préféré
**Question** : Quel est le jeu préféré de votre enfant ?
**Variable** : `{favorite_game}`
**Type** : Texte libre
**Exemple** : "Fortnite", "Minecraft", "Pokémon"

---

### Question 4 : Addiction
**Question 4a** : Votre enfant a-t-il une addiction ou une utilisation excessive ?
**Type** : Choix multiple
**Options** :
- Jeux vidéo
- Réseaux sociaux / TikTok
- YouTube
- Téléphone en général
- Autre
- Aucune

**Question 4b** : Si oui, précisez (jeu spécifique, réseau social, etc.)
**Variable combinée** : 
- `{addiction_type}` : Type général (ex: "Jeux vidéo")
- `{addiction_detail}` : Détail spécifique (ex: "Fortnite")
**Exemple** : "Jeux vidéo" + "Fortnite"

---

### Question 5 : Point fort principal
**Question** : Quel est le principal point fort de votre enfant ?
**Variable** : `{main_strength}`
**Type** : Choix multiple
**Options** :
- Créativité
- Leadership
- Empathie
- Curiosité intellectuelle
- Persévérance
- Humour
- Autre (à préciser)

---

### Question 6 : Défi comportemental principal
**Question** : Quel est le défi comportemental PRINCIPAL de votre enfant ?
**Variable** : `{main_challenge_1}`
**Type** : Choix unique
**Options** :
- Timidité / Manque de confiance
- Difficulté de concentration
- Gestion de la colère
- Addiction aux écrans
- Difficulté sociale
- Procrastination
- Anxiété / Stress
- Égocentrisme
- Conflits fratrie
- Autre (à préciser)

---

### Question 6bis : Défi comportemental secondaire
**Question** : Y a-t-il un défi comportemental SECONDAIRE ?
**Variable** : `{main_challenge_2}`
**Type** : Choix unique (optionnel)
**Options** : (mêmes que Question 6)

---

### Question 7 : Objectif prioritaire principal
**Question** : Quel est VOTRE objectif prioritaire PRINCIPAL pour votre enfant ?
**Variable** : `{parent_goal_1}`
**Type** : Choix unique
**Options** :
- Plus de confiance en soi
- Meilleures relations sociales
- Meilleure gestion des émotions
- Plus d'autonomie
- Réduire le temps d'écran
- Améliorer la concentration
- Meilleures relations familiales
- Plus de créativité
- Autre (à préciser)

---

### Question 7bis : Objectif prioritaire secondaire
**Question** : Y a-t-il un objectif prioritaire SECONDAIRE ?
**Variable** : `{parent_goal_2}`
**Type** : Choix unique (optionnel)
**Options** : (mêmes que Question 7)

---

### Question 8 : Fratrie
**Question 8a** : Votre enfant a-t-il un frère ou une sœur ?
**Type** : Oui / Non

**Question 8b** : Si oui, prénom et âge
**Variables** :
- `{sibling_name}` : Prénom du frère/sœur
- `{sibling_age}` : Âge du frère/sœur
**Exemple** : "Emma" (6 ans)

---

### Question 9 : Notes libres
**Question** : Souhaitez-vous ajouter des informations supplémentaires sur votre enfant ?
**Variable** : `{parent_notes}`
**Type** : Texte libre (optionnel)
**Exemple** : "Mon enfant est très sensible et a du mal avec les critiques."

---

## 🔑 Variables de Personnalisation (Total : 12)

1. `{best_friend}` - Prénom du meilleur ami
2. `{favorite_activity}` - Activité préférée
3. `{favorite_game}` - Jeu préféré
4. `{addiction_type}` - Type d'addiction (Jeux vidéo, TikTok, etc.)
5. `{addiction_detail}` - Détail spécifique (Fortnite, etc.)
6. `{main_strength}` - Point fort principal
7. `{main_challenge_1}` - Défi comportemental principal
8. `{main_challenge_2}` - Défi comportemental secondaire (optionnel)
9. `{parent_goal_1}` - Objectif prioritaire principal
10. `{parent_goal_2}` - Objectif prioritaire secondaire (optionnel)
11. `{sibling_name}` - Prénom frère/sœur (si applicable)
12. `{sibling_age}` - Âge frère/sœur (si applicable)
13. `{parent_notes}` - Notes libres (optionnel)

---

## 📊 Utilisation dans les Défis

Ces variables sont utilisées dans **50 défis personnalisés** (sur 140 au total) pour :
- Rendre les défis plus pertinents pour chaque enfant
- Cibler les problématiques spécifiques (addiction, timidité, etc.)
- Intégrer le contexte réel (meilleur ami, activités, fratrie)
- Aligner sur les objectifs parentaux

**Exemple de personnalisation** :
```
Défi générique : "Invite un ami à jouer"
Défi personnalisé : "Invite {best_friend} à faire {favorite_activity}"
```

---

## 🎯 Moment de Proposition

**Pour le parent** : Immédiatement après qu'un explorateur soit rattaché au mentor
- Optionnel (peut être sauté)
- Accessible plus tard depuis le dashboard

**Pour l'enfant** : Questionnaire supprimé (décision : trop de friction)

---

## 💾 Stockage (Non implémenté)

**Table prévue** : `child_profiles`
**Champs** :
- `user_id` (explorateur)
- `best_friend`
- `favorite_activity`
- `favorite_game`
- `addiction_type`
- `addiction_detail`
- `main_strength`
- `main_challenge_1`
- `main_challenge_2`
- `parent_goal_1`
- `parent_goal_2`
- `sibling_name`
- `sibling_age`
- `parent_notes`
- `questionnaire_completed_at`

---

## ⚠️ STATUT : NON IMPLÉMENTÉ

- ❌ Pas de composant React créé
- ❌ Pas de service DB créé
- ❌ Pas de table Supabase créée
- ✅ Spécifications complètes définies
- ✅ 50 défis personnalisés créés utilisant ces variables

---

**FIN DU DOCUMENT**

