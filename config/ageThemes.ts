// /config/ageThemes.ts
// 🎨 Thèmes visuels adaptés par tranche d'âge

export type AgeLevel = 'explorer' | 'challenger' | 'leader';

export interface AgeTheme {
  id: AgeLevel;
  name: string;
  ageRange: string;
  emoji: string;
  
  // Couleurs principales
  colors: {
    primary: string;
    primaryLight: string;
    primaryDark: string;
    secondary: string;
    accent: string;
    background: string;
    cardBackground: string;
    text: string;
    textSecondary: string;
    success: string;
    warning: string;
    error: string;
  };
  
  // Gradients
  gradients: {
    primary: [string, string];
    header: [string, string];
    card: [string, string];
    button: [string, string];
  };
  
  // Style visuel
  style: {
    borderRadius: number;
    shadowIntensity: 'light' | 'medium' | 'strong';
    animationLevel: 'high' | 'medium' | 'subtle';
    fontWeight: 'normal' | 'medium' | 'bold';
    emojiStyle: 'abundant' | 'moderate' | 'minimal';
  };
  
  // Messages et ton
  tone: {
    greeting: string;
    encouragement: string;
    success: string;
    challenge: string;
  };
}

// 🌱 EXPLORER (10-12 ans) - Fun, coloré, engageant
export const EXPLORER_THEME: AgeTheme = {
  id: 'explorer',
  name: 'Explorer',
  ageRange: '10-12 ans',
  emoji: '🌱',
  
  colors: {
    primary: '#8B5CF6',      // Violet vif
    primaryLight: '#A78BFA',
    primaryDark: '#7C3AED',
    secondary: '#F59E0B',    // Orange/Jaune
    accent: '#EC4899',       // Rose
    background: '#FDF4FF',   // Fond violet très clair
    cardBackground: '#FFFFFF',
    text: '#1F2937',
    textSecondary: '#6B7280',
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
  },
  
  gradients: {
    primary: ['#8B5CF6', '#EC4899'],
    header: ['#A78BFA', '#F472B6'],
    card: ['#FFFFFF', '#FDF4FF'],
    button: ['#8B5CF6', '#7C3AED'],
  },
  
  style: {
    borderRadius: 20,
    shadowIntensity: 'medium',
    animationLevel: 'high',
    fontWeight: 'bold',
    emojiStyle: 'abundant',
  },
  
  tone: {
    greeting: 'Salut Champion ! 🎉',
    encouragement: 'Tu es super ! Continue comme ça ! 🌟',
    success: 'BRAVO ! Tu as réussi ! 🏆',
    challenge: 'Prêt pour une nouvelle aventure ? 🚀',
  },
};

// ⚡ CHALLENGER (13-15 ans) - Cool, moderne, gaming vibes
export const CHALLENGER_THEME: AgeTheme = {
  id: 'challenger',
  name: 'Challenger',
  ageRange: '13-15 ans',
  emoji: '⚡',
  
  colors: {
    primary: '#3B82F6',      // Bleu électrique
    primaryLight: '#60A5FA',
    primaryDark: '#2563EB',
    secondary: '#06B6D4',    // Cyan
    accent: '#8B5CF6',       // Violet
    background: '#F0F9FF',   // Fond bleu très clair
    cardBackground: '#FFFFFF',
    text: '#0F172A',
    textSecondary: '#475569',
    success: '#22C55E',
    warning: '#EAB308',
    error: '#EF4444',
  },
  
  gradients: {
    primary: ['#3B82F6', '#06B6D4'],
    header: ['#1E3A8A', '#3B82F6'],
    card: ['#FFFFFF', '#F0F9FF'],
    button: ['#3B82F6', '#2563EB'],
  },
  
  style: {
    borderRadius: 16,
    shadowIntensity: 'medium',
    animationLevel: 'medium',
    fontWeight: 'medium',
    emojiStyle: 'moderate',
  },
  
  tone: {
    greeting: 'Hey ! Prêt à relever le défi ? ⚡',
    encouragement: 'Nice ! Tu progresses bien.',
    success: 'GG ! Défi validé ! 🎯',
    challenge: 'Nouveau challenge disponible',
  },
};

// 🚀 LEADER (16-18 ans) - Pro, élégant, minimaliste
export const LEADER_THEME: AgeTheme = {
  id: 'leader',
  name: 'Leader',
  ageRange: '16-18 ans',
  emoji: '🚀',
  
  colors: {
    primary: '#18181B',      // Noir élégant
    primaryLight: '#3F3F46',
    primaryDark: '#09090B',
    secondary: '#D4AF37',    // Or
    accent: '#A855F7',       // Violet premium
    background: '#FAFAFA',   // Fond gris très clair
    cardBackground: '#FFFFFF',
    text: '#18181B',
    textSecondary: '#52525B',
    success: '#059669',
    warning: '#D97706',
    error: '#DC2626',
  },
  
  gradients: {
    primary: ['#18181B', '#3F3F46'],
    header: ['#18181B', '#27272A'],
    card: ['#FFFFFF', '#FAFAFA'],
    button: ['#18181B', '#27272A'],
  },
  
  style: {
    borderRadius: 12,
    shadowIntensity: 'subtle',
    animationLevel: 'subtle',
    fontWeight: 'normal',
    emojiStyle: 'minimal',
  },
  
  tone: {
    greeting: 'Bienvenue.',
    encouragement: 'Excellent travail.',
    success: 'Objectif atteint.',
    challenge: 'Nouvelle mission disponible.',
  },
};

// Map des thèmes par niveau d'âge
export const AGE_THEMES: Record<AgeLevel, AgeTheme> = {
  explorer: EXPLORER_THEME,
  challenger: CHALLENGER_THEME,
  leader: LEADER_THEME,
};

// Fonction pour obtenir le thème selon le niveau d'âge
export const getThemeForAge = (ageLevel: AgeLevel): AgeTheme => {
  return AGE_THEMES[ageLevel] || EXPLORER_THEME;
};

// Fonction pour obtenir les couleurs du thème
export const getThemeColors = (ageLevel: AgeLevel) => {
  return getThemeForAge(ageLevel).colors;
};

// Fonction pour obtenir les gradients du thème
export const getThemeGradients = (ageLevel: AgeLevel) => {
  return getThemeForAge(ageLevel).gradients;
};

// Fonction pour obtenir le style du thème
export const getThemeStyle = (ageLevel: AgeLevel) => {
  return getThemeForAge(ageLevel).style;
};

// Fonction pour obtenir le ton du thème
export const getThemeTone = (ageLevel: AgeLevel) => {
  return getThemeForAge(ageLevel).tone;
};


