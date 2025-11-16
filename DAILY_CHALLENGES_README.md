# 🎯 Système de Défis Quotidiens

## 📋 Vue d'ensemble

Le système de défis quotidiens propose 140 templates de défis soft skills pour les explorateurs (8-9 ans), avec :
- **Fréquence** : 2 défis par semaine (mardi et vendredi)
- **Stock max** : 3 défis en attente maximum
- **Auto-validation** : Questions de réflexion après complétion
- **Personnalisation** : 50 défis utilisent des variables du questionnaire parent

## 🏗️ Architecture

### Base de données
- `daily_challenge_templates` : Les 140 templates de défis
- `daily_challenges` : Les défis assignés aux explorateurs

### Services TypeScript
- `services/dailyChallengeService.ts` : Logique métier

### Écrans (Mobile + Desktop)
- `DailyChallengeScreen` : Affichage du défi du jour
- `DailyReportScreen` : Rapport après complétion (3 questions + auto-évaluation)
- `DailyRewardScreen` : Écran de récompense (+30 XP)

## 📦 Installation

### 1. Créer les tables et insérer les templates

```bash
psql <VOTRE_DATABASE_URL> -f supabase/install_daily_challenges.sql
```

Ou manuellement :
```bash
psql <VOTRE_DATABASE_URL> -f supabase/daily_challenges_schema.sql
psql <VOTRE_DATABASE_URL> -f supabase/daily_challenges_templates_140.sql
```

### 2. Vérification

```sql
SELECT COUNT(*) FROM daily_challenge_templates; -- Doit retourner 140
SELECT COUNT(*) FROM daily_challenges; -- Doit retourner 0 (au début)
```

## 🎮 Utilisation

### Navigation
Depuis le Dashboard Explorer, l'utilisateur peut accéder aux défis quotidiens via :
```typescript
navigation.navigate('DailyChallenge');
```

### Flow du défi
1. **DailyChallengeScreen** : L'explorateur voit son défi du jour
2. **DailyReportScreen** : Après avoir fait le défi, il répond à 3 questions
3. **DailyRewardScreen** : Il reçoit ses XP (+30) et les encouragements

### Génération automatique
Le système génère automatiquement un nouveau défi si aucun n'existe pour aujourd'hui :
```typescript
const challenge = await getTodayDailyChallenge(explorerId);
// Si null, génère automatiquement un nouveau défi
```

## 📊 Les 140 Templates

### Distribution par thème
- **Communication** : 15 défis
- **Confiance en soi** : 12 défis
- **Gestion des émotions** : 10 défis
- **Organisation** : 8 défis
- **Relations sociales** : 10 défis
- **Résolution de problèmes** : 8 défis
- **Autres soft skills** : 17 défis
- **Concentration** : 15 défis
- **Écrans & Addictions** : 15 défis
- **IA & Numérique** : 15 défis
- **Relations familiales** : 15 défis

### Structure d'un template
```typescript
{
  id: "COMM-01",
  titre: "Écoute avec attention",
  instruction: "Aujourd'hui, TOUTE LA JOURNÉE...",
  theme: "communication",
  target_challenges: ["Timidité", "Difficulté sociale"],
  target_goals: ["Relations sociales", "Communication"],
  xp: 30,
  lecon_strategique: "Écouter vraiment les autres...",
  conseil_continuite: "Si tu continues 7 jours...",
  impact_long_terme: ["Les gens vont t'écouter PLUS...", "..."],
  variables: ["{best_friend}"] // Optionnel
}
```

## 🎯 Personnalisation

50 défis utilisent des variables extraites du questionnaire parent :
- `{best_friend}` : Prénom du meilleur ami
- `{favorite_activity}` : Activité préférée
- `{favorite_game}` : Jeu préféré
- `{addiction_type}` : Type d'addiction (jeu vidéo, téléphone, etc.)
- `{sibling_name}` : Prénom du frère/sœur

### Exemple
Template : "Aujourd'hui, quand tu parles avec {best_friend}, pose-lui 3 VRAIES questions..."
Personnalisé : "Aujourd'hui, quand tu parles avec Lucas, pose-lui 3 VRAIES questions..."

## 🔄 Sélection Intelligente

L'algorithme de sélection privilégie :
1. Les défis correspondant aux **target_challenges** du profil enfant
2. Les défis correspondant aux **target_goals** du parent
3. Évite les défis récemment complétés (pas de répétition sur 30 jours)
4. Diversité thématique

## 📈 Stats & Suivi

```typescript
const stats = await getDailyChallengeStats(explorerId);
// {
//   total: 42,
//   completed: 38,
//   pending: 4,
//   totalXP: 1140,
//   streak: 7 // jours consécutifs
// }
```

## 🚀 Prochaines étapes

- [ ] Algorithme de sélection intelligente basé sur profil
- [ ] Notifications push (mardi/vendredi matin)
- [ ] Mentor peut consulter les réponses
- [ ] Graphiques de progression
- [ ] Badges spéciaux (streak 7/30/90 jours)

## 📝 Notes techniques

- Les défis sont auto-validés (pas besoin de validation mentor)
- XP fixe : 30 par défi
- Le `self_rating` (1-5) n'affecte pas les XP (pour encourager l'honnêteté)
- Les défis "skipped" ne bloquent pas la génération des suivants

