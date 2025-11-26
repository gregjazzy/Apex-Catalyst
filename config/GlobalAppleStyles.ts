import { StyleSheet } from 'react-native';
import { AppleDesign } from './AppleDesignSystem';

/**
 * Styles globaux basés sur le Apple Design System
 * Utilisez ces styles pour maintenir une cohérence visuelle dans toute l'application
 */

export const GlobalAppleStyles = StyleSheet.create({
  // Conteneurs
  container: {
    flex: 1,
    backgroundColor: AppleDesign.colors.systemBackground,
  },
  
  safeContainer: {
    flex: 1,
    backgroundColor: AppleDesign.colors.systemBackground,
  },
  
  scrollContainer: {
    flexGrow: 1,
    backgroundColor: AppleDesign.colors.systemBackground,
  },
  
  centeredContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: AppleDesign.colors.systemBackground,
  },
  
  // Cartes et surfaces
  card: {
    backgroundColor: AppleDesign.colors.tertiarySystemBackground,
    borderRadius: AppleDesign.borderRadius.large,
    padding: AppleDesign.spacing.md,
    ...AppleDesign.shadows.medium,
  },
  
  cardSmall: {
    backgroundColor: AppleDesign.colors.tertiarySystemBackground,
    borderRadius: AppleDesign.borderRadius.medium,
    padding: AppleDesign.spacing.sm,
    ...AppleDesign.shadows.small,
  },
  
  cardLarge: {
    backgroundColor: AppleDesign.colors.tertiarySystemBackground,
    borderRadius: AppleDesign.borderRadius.xlarge,
    padding: AppleDesign.spacing.lg,
    ...AppleDesign.shadows.large,
  },
  
  // Boutons
  primaryButton: {
    backgroundColor: AppleDesign.colors.systemBlue,
    borderRadius: AppleDesign.borderRadius.medium,
    paddingVertical: AppleDesign.spacing.md,
    paddingHorizontal: AppleDesign.spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  secondaryButton: {
    backgroundColor: AppleDesign.colors.systemGray6,
    borderRadius: AppleDesign.borderRadius.medium,
    paddingVertical: AppleDesign.spacing.md,
    paddingHorizontal: AppleDesign.spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  buttonText: {
    ...AppleDesign.typography.headline,
    color: '#FFFFFF',
  },
  
  secondaryButtonText: {
    ...AppleDesign.typography.headline,
    color: AppleDesign.colors.systemBlue,
  },
  
  // Textes
  largeTitle: {
    ...AppleDesign.typography.largeTitle,
    color: AppleDesign.colors.label,
  },
  
  title1: {
    ...AppleDesign.typography.title1,
    color: AppleDesign.colors.label,
  },
  
  title2: {
    ...AppleDesign.typography.title2,
    color: AppleDesign.colors.label,
  },
  
  title3: {
    ...AppleDesign.typography.title3,
    color: AppleDesign.colors.label,
  },
  
  headline: {
    ...AppleDesign.typography.headline,
    color: AppleDesign.colors.label,
  },
  
  body: {
    ...AppleDesign.typography.body,
    color: AppleDesign.colors.label,
  },
  
  callout: {
    ...AppleDesign.typography.callout,
    color: AppleDesign.colors.label,
  },
  
  subheadline: {
    ...AppleDesign.typography.subheadline,
    color: AppleDesign.colors.secondaryLabel,
  },
  
  footnote: {
    ...AppleDesign.typography.footnote,
    color: AppleDesign.colors.tertiaryLabel,
  },
  
  caption1: {
    ...AppleDesign.typography.caption1,
    color: AppleDesign.colors.tertiaryLabel,
  },
  
  caption2: {
    ...AppleDesign.typography.caption2,
    color: AppleDesign.colors.quaternaryLabel,
  },
  
  // Listes
  listItem: {
    paddingVertical: AppleDesign.spacing.md,
    paddingHorizontal: AppleDesign.spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: AppleDesign.colors.separator,
  },
  
  listItemTitle: {
    ...AppleDesign.typography.body,
    color: AppleDesign.colors.label,
  },
  
  listItemSubtitle: {
    ...AppleDesign.typography.footnote,
    color: AppleDesign.colors.secondaryLabel,
    marginTop: AppleDesign.spacing.xs,
  },
  
  // Séparateurs
  separator: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: AppleDesign.colors.separator,
  },
  
  divider: {
    height: 1,
    backgroundColor: AppleDesign.colors.opaqueSeparator,
    marginVertical: AppleDesign.spacing.md,
  },
  
  // Badge et étiquettes
  badge: {
    backgroundColor: AppleDesign.colors.systemRed,
    borderRadius: AppleDesign.borderRadius.round,
    paddingHorizontal: AppleDesign.spacing.sm,
    paddingVertical: AppleDesign.spacing.xs,
    minWidth: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  badgeText: {
    ...AppleDesign.typography.caption2,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  
  // Champs de formulaire
  input: {
    backgroundColor: AppleDesign.colors.tertiarySystemBackground,
    borderRadius: AppleDesign.borderRadius.medium,
    paddingVertical: AppleDesign.spacing.md,
    paddingHorizontal: AppleDesign.spacing.md,
    ...AppleDesign.typography.body,
    color: AppleDesign.colors.label,
    borderWidth: 1,
    borderColor: AppleDesign.colors.separator,
  },
  
  inputFocused: {
    borderColor: AppleDesign.colors.systemBlue,
    borderWidth: 2,
  },
  
  // Indicateurs de chargement
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: AppleDesign.colors.systemBackground,
  },
  
  loadingText: {
    ...AppleDesign.typography.body,
    color: AppleDesign.colors.secondaryLabel,
    marginTop: AppleDesign.spacing.md,
  },
  
  // Grille
  gridContainer: {
    padding: AppleDesign.spacing.md,
  },
  
  gridItem: {
    backgroundColor: AppleDesign.colors.tertiarySystemBackground,
    borderRadius: AppleDesign.borderRadius.medium,
    padding: AppleDesign.spacing.md,
    margin: AppleDesign.spacing.sm,
    ...AppleDesign.shadows.small,
  },
  
  // Headers
  navigationHeader: {
    backgroundColor: AppleDesign.colors.systemBackground,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: AppleDesign.colors.separator,
    paddingVertical: AppleDesign.spacing.md,
    paddingHorizontal: AppleDesign.spacing.md,
  },
  
  navigationTitle: {
    ...AppleDesign.typography.headline,
    color: AppleDesign.colors.label,
  },
  
  // Utilitaires
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  
  column: {
    flexDirection: 'column',
  },
  
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  // Espacement
  mt0: { marginTop: 0 },
  mt1: { marginTop: AppleDesign.spacing.xs },
  mt2: { marginTop: AppleDesign.spacing.sm },
  mt3: { marginTop: AppleDesign.spacing.md },
  mt4: { marginTop: AppleDesign.spacing.lg },
  mt5: { marginTop: AppleDesign.spacing.xl },
  
  mb0: { marginBottom: 0 },
  mb1: { marginBottom: AppleDesign.spacing.xs },
  mb2: { marginBottom: AppleDesign.spacing.sm },
  mb3: { marginBottom: AppleDesign.spacing.md },
  mb4: { marginBottom: AppleDesign.spacing.lg },
  mb5: { marginBottom: AppleDesign.spacing.xl },
  
  ml0: { marginLeft: 0 },
  ml1: { marginLeft: AppleDesign.spacing.xs },
  ml2: { marginLeft: AppleDesign.spacing.sm },
  ml3: { marginLeft: AppleDesign.spacing.md },
  ml4: { marginLeft: AppleDesign.spacing.lg },
  ml5: { marginLeft: AppleDesign.spacing.xl },
  
  mr0: { marginRight: 0 },
  mr1: { marginRight: AppleDesign.spacing.xs },
  mr2: { marginRight: AppleDesign.spacing.sm },
  mr3: { marginRight: AppleDesign.spacing.md },
  mr4: { marginRight: AppleDesign.spacing.lg },
  mr5: { marginRight: AppleDesign.spacing.xl },
  
  pt0: { paddingTop: 0 },
  pt1: { paddingTop: AppleDesign.spacing.xs },
  pt2: { paddingTop: AppleDesign.spacing.sm },
  pt3: { paddingTop: AppleDesign.spacing.md },
  pt4: { paddingTop: AppleDesign.spacing.lg },
  pt5: { paddingTop: AppleDesign.spacing.xl },
  
  pb0: { paddingBottom: 0 },
  pb1: { paddingBottom: AppleDesign.spacing.xs },
  pb2: { paddingBottom: AppleDesign.spacing.sm },
  pb3: { paddingBottom: AppleDesign.spacing.md },
  pb4: { paddingBottom: AppleDesign.spacing.lg },
  pb5: { paddingBottom: AppleDesign.spacing.xl },
});

