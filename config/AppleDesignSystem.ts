import { Dimensions, Platform } from 'react-native';

/**
 * Apple Design System pour Apex Junior Explorer
 * Basé sur les Human Interface Guidelines d'Apple
 */

export const AppleDesign = {
  // Couleurs système iOS
  colors: {
    // Couleurs principales
    systemBlue: '#007AFF',
    systemGreen: '#34C759',
    systemIndigo: '#5856D6',
    systemOrange: '#FF9500',
    systemPink: '#FF2D55',
    systemPurple: '#AF52DE',
    systemRed: '#FF3B30',
    systemTeal: '#5AC8FA',
    systemYellow: '#FFCC00',
    
    // Couleurs grises
    systemGray: '#8E8E93',
    systemGray2: '#AEAEB2',
    systemGray3: '#C7C7CC',
    systemGray4: '#D1D1D6',
    systemGray5: '#E5E5EA',
    systemGray6: '#F2F2F7',
    
    // Fond
    systemBackground: '#FFFFFF',
    secondarySystemBackground: '#F2F2F7',
    tertiarySystemBackground: '#FFFFFF',
    systemGroupedBackground: '#F2F2F7',
    secondarySystemGroupedBackground: '#FFFFFF',
    tertiarySystemFill: '#F2F2F7',
    
    // Couleurs de base
    white: '#FFFFFF',
    gray: '#8E8E93',
    black: '#000000',
    
    // Couleurs de label
    label: '#000000',
    secondaryLabel: '#3C3C4399',
    tertiaryLabel: '#3C3C434C',
    quaternaryLabel: '#3C3C432D',
    
    // Couleurs séparateurs
    separator: '#3C3C434C',
    opaqueSeparator: '#C6C6C8',
  },
  
  // Espacements standard iOS
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 44,
  },
  
  // Rayons de bordure
  borderRadius: {
    small: 8,
    medium: 12,
    large: 16,
    xl: 20,
    xlarge: 24,
    xxl: 28,
    round: 999,
  },
  
  // Tailles de police SF (équivalents React Native)
  typography: {
    largeTitle: {
      fontSize: 34,
      fontWeight: '700' as const,
      lineHeight: 41,
    },
    title1: {
      fontSize: 28,
      fontWeight: '700' as const,
      lineHeight: 34,
    },
    title2: {
      fontSize: 22,
      fontWeight: '700' as const,
      lineHeight: 28,
    },
    title3: {
      fontSize: 20,
      fontWeight: '600' as const,
      lineHeight: 25,
    },
    headline: {
      fontSize: 17,
      fontWeight: '600' as const,
      lineHeight: 22,
    },
    body: {
      fontSize: 17,
      fontWeight: '400' as const,
      lineHeight: 22,
    },
    callout: {
      fontSize: 16,
      fontWeight: '400' as const,
      lineHeight: 21,
    },
    subheadline: {
      fontSize: 15,
      fontWeight: '400' as const,
      lineHeight: 20,
    },
    footnote: {
      fontSize: 13,
      fontWeight: '400' as const,
      lineHeight: 18,
    },
    caption1: {
      fontSize: 12,
      fontWeight: '400' as const,
      lineHeight: 16,
    },
    caption2: {
      fontSize: 11,
      fontWeight: '400' as const,
      lineHeight: 13,
    },
  },
  
  // Ombres iOS
  shadows: {
    small: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.18,
      shadowRadius: 1.0,
      elevation: 1,
    },
    medium: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.23,
      shadowRadius: 2.62,
      elevation: 4,
    },
    card: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 3 },
      shadowOpacity: 0.27,
      shadowRadius: 3.5,
      elevation: 6,
    },
    large: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.30,
      shadowRadius: 4.65,
      elevation: 8,
    },
  },
  
  // Zones de touche (Hit Slop)
  hitSlop: {
    small: { top: 8, bottom: 8, left: 8, right: 8 },
    medium: { top: 12, bottom: 12, left: 12, right: 12 },
    large: { top: 16, bottom: 16, left: 16, right: 16 },
  },
};

/**
 * Retourne l'espacement adaptatif en fonction de la taille de l'écran
 */
export const getAdaptiveSpacing = (baseSpacing: number): number => {
  const { width } = Dimensions.get('window');
  const isTablet = width >= 768;
  return isTablet ? baseSpacing * 1.5 : baseSpacing;
};

/**
 * Retourne la taille de police adaptative en fonction de la taille de l'écran
 */
export const getAdaptiveFontSize = (baseFontSize: number): number => {
  const { width } = Dimensions.get('window');
  const isTablet = width >= 768;
  return isTablet ? baseFontSize * 1.2 : baseFontSize;
};

/**
 * Vérifie si l'appareil est en mode paysage
 */
export const isLandscape = (): boolean => {
  const { width, height } = Dimensions.get('window');
  return width > height;
};

/**
 * Retourne le nombre de colonnes optimal pour une grille
 */
export const getGridColumns = (): number => {
  const { width } = Dimensions.get('window');
  const landscape = isLandscape();
  
  if (width >= 1024) return landscape ? 4 : 3;
  if (width >= 768) return landscape ? 3 : 2;
  return landscape ? 2 : 1;
};

/**
 * Utilitaires pour les dimensions adaptatives
 */
export const screenUtils = {
  width: Dimensions.get('window').width,
  height: Dimensions.get('window').height,
  isSmallScreen: Dimensions.get('window').width < 375,
  isMediumScreen: Dimensions.get('window').width >= 375 && Dimensions.get('window').width < 768,
  isLargeScreen: Dimensions.get('window').width >= 768,
  isTablet: Dimensions.get('window').width >= 768,
  isIOS: Platform.OS === 'ios',
  isAndroid: Platform.OS === 'android',
};

