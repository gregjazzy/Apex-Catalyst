# 🔒 CONFIGURATION iPad VERROUILLÉE 🔒

## ⚠️ NE PAS MODIFIER CES FICHIERS POUR iPad ⚠️

La configuration responsive pour **iPad Paysage** et **iPad Portrait** a été finalisée et testée.
Ces fichiers contiennent du code conditionnel `isIPadLandscape` et `isIPadPortrait` qui ne doit **PAS** être modifié.

---

## 📱 Écrans Verrouillés

### Version Explorateur
| Fichier | iPad Paysage | iPad Portrait |
|---------|--------------|---------------|
| `screens/ExplorerDashboardScreen.tsx` | ✅ 2 colonnes + sidebar | ✅ Cartes côte à côte |
| `screens/DailyChallengeScreen.tsx` | ✅ 2 colonnes premium | ✅ Colonne unique |
| `screens/DefiListScreen.tsx` | ✅ Optimisé | ✅ Colonne unique |
| `screens/DefiScreenDesktop.tsx` | ✅ 2 colonnes | ✅ Responsive |
| `screens/DailyReportScreen.tsx` | ✅ 2 colonnes | ✅ Zones agrandies |
| `screens/ExplorerSettingsScreen.tsx` | ✅ 2 sections | ✅ Sections empilées |
| `screens/HallOfFameScreen.tsx` | ✅ 2 colonnes | ✅ Colonne unique |
| `screens/SpeedDrillScreen.tsx` | ✅ Setup/Jeu/Résultats | ✅ Adapté |

### Version Mentor
| Fichier | iPad Paysage | iPad Portrait |
|---------|--------------|---------------|
| `screens/MentorDashboardScreen.tsx` | ✅ Sidebar + cards | ✅ Grille 2 colonnes |
| `screens/AuthScreen.tsx` | ✅ Sélecteur langue | ✅ Sélecteur langue |

### Composants
| Fichier | Description |
|---------|-------------|
| `components/WeeklyCheckin.tsx` | ✅ Design premium iPad |
| `components/ExplorerCreationModal.tsx` | ✅ Modal redesignée |
| `components/DailyChallengeViewModal.tsx` | ✅ 2 colonnes iPad |
| `components/icons/DoubleChevronUp.tsx` | ✅ SVG custom |
| `components/icons/Spark.tsx` | ✅ SVG custom |

---

## 🎨 Éléments de Design

- **Polices** : Plus Jakarta Sans (Regular, Medium, SemiBold, Bold, ExtraBold)
- **Icônes** : Ionicons + SVG custom
- **Couleurs** : Palette sobre (gris, indigo, ambre)
- **Ombres** : Subtiles avec teintes colorées

---

## 🚫 Ce qu'il ne faut PAS faire

1. ❌ Modifier les conditions `isIPadLandscape` ou `isIPadPortrait`
2. ❌ Changer les breakpoints (width > 900, height > width, etc.)
3. ❌ Supprimer les styles conditionnels `isIPadPortrait && {...}`
4. ❌ Modifier les layouts 2 colonnes iPad

---

## ✅ Ce qu'on peut faire

1. ✅ Modifier le contenu des textes (traductions)
2. ✅ Ajouter de nouvelles fonctionnalités (si elles respectent le responsive)
3. ✅ Modifier les versions iPhone/Android (qui ne sont pas touchées)

---

## 📅 Date de verrouillage

**30 novembre 2025** - Version v2.5.0-ipad-complete

---

## 👤 Contact

Pour toute modification de la configuration iPad, consulter d'abord ce document.


