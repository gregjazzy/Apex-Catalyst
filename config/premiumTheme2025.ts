// /config/premiumTheme2025.ts
// 🎨 Apex Premium Theme 2025 - Design System Moderne
// Compatible iOS + Android + Web (React Native Web)

import { Platform } from 'react-native';

const isWeb = Platform.OS === 'web';

export const ApexTheme2025 = {
  // 🎨 PALETTE SIGNATURE APEX (pas Tailwind générique)
  colors: {
    // Primaire - Violet électrique unique
    primary: '#764BA2',
    primaryLight: '#9B72CB',
    primaryDark: '#5A3780',
    
    // Accent - Rose/Orange énergique
    accent: '#FF6B9D',
    accentLight: '#FFB3D9',
    accentDark: '#C92A66',
    
    // Success - Teal moderne
    success: '#11998E',
    successLight: '#38EF7D',
    successDark: '#0A6B61',
    
    // Warning - Amber chaud
    warning: '#FF9B42',
    warningLight: '#FFC478',
    warningDark: '#E67A1C',
    
    // Neutrals - Plus chauds que Tailwind
    gray900: '#1A1A2E',
    gray800: '#2D2D44',
    gray700: '#4A4A6A',
    gray600: '#6B6B8A',
    gray500: '#9494B8',
    gray400: '#B8B8D4',
    gray300: '#D4D4E8',
    gray200: '#E8E8F4',
    gray100: '#F4F4FA',
    
    // Pure
    white: '#FFFFFF',
    black: '#0F0F1E',
    
    // Backgrounds
    background: '#FAFBFF',
    surface: '#FFFFFF',
    overlay: 'rgba(15, 15, 30, 0.7)',
  },

  // 🌈 GRADIENTS PREMIUM (3+ couleurs)
  gradients: {
    // Signature Apex
    primary: ['#667EEA', '#764BA2', '#F093FB'] as const,
    primarySubtle: ['#E0C3FC', '#8EC5FC'] as const,
    
    // Énergie & Action
    energy: ['#FF6B6B', '#FFE66D', '#4ECDC4'] as const,
    sunset: ['#FF6B9D', '#FFA06B', '#FECA57'] as const,
    
    // Success & Growth
    success: ['#11998E', '#38EF7D'] as const,
    growth: ['#56CCF2', '#2F80ED'] as const,
    
    // Calme & Focus
    ocean: ['#2E3192', '#1BFFFF'] as const,
    sky: ['#89F7FE', '#66A6FF'] as const,
    
    // Backgrounds doux
    lightGradient: ['#FFECD2', '#FCB69F'] as const,
    iceGradient: ['#E0EAFC', '#CFDEF3'] as const,
  },

  // 💎 GLASSMORPHISM (Cross-platform)
  glass: {
    light: {
      background: 'rgba(255, 255, 255, 0.12)',
      border: 'rgba(255, 255, 255, 0.18)',
      ...(isWeb && {
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
      }),
    },
    medium: {
      background: 'rgba(255, 255, 255, 0.18)',
      border: 'rgba(255, 255, 255, 0.25)',
      ...(isWeb && {
        backdropFilter: 'blur(15px)',
        WebkitBackdropFilter: 'blur(15px)',
      }),
    },
    dark: {
      background: 'rgba(0, 0, 0, 0.15)',
      border: 'rgba(255, 255, 255, 0.1)',
      ...(isWeb && {
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
      }),
    },
  },

  // 🔤 TYPOGRAPHY PREMIUM
  fonts: {
    // À charger avec expo-font
    heading: Platform.select({
      ios: 'System',
      android: 'Roboto',
      web: 'Poppins, system-ui, sans-serif',
      default: 'System',
    }),
    body: Platform.select({
      ios: 'System',
      android: 'Roboto',
      web: 'Inter, system-ui, sans-serif',
      default: 'System',
    }),
    mono: Platform.select({
      ios: 'Courier',
      android: 'monospace',
      web: 'JetBrains Mono, monospace',
      default: 'monospace',
    }),
  },

  fontSizes: {
    xxs: 10,
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    xxl: 24,
    xxxl: 32,
    huge: 40,
  },

  fontWeights: {
    light: '300',
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    extrabold: '800',
  },

  // 📏 SPACING SYSTEM
  spacing: {
    xxs: 4,
    xs: 8,
    sm: 12,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
    xxxl: 64,
  },

  // 🔲 BORDER RADIUS
  borderRadius: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    xxl: 24,
    full: 9999,
  },

  // 🌫️ SHADOWS (Platform-adaptive)
  shadows: {
    none: {
      shadowColor: 'transparent',
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0,
      shadowRadius: 0,
      elevation: 0,
    },
    sm: isWeb
      ? {
          boxShadow: '0 2px 4px rgba(0, 0, 0, 0.06)',
        }
      : {
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.06,
          shadowRadius: 4,
          elevation: 2,
        },
    md: isWeb
      ? {
          boxShadow: '0 4px 8px rgba(0, 0, 0, 0.08)',
        }
      : {
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.08,
          shadowRadius: 8,
          elevation: 4,
        },
    lg: isWeb
      ? {
          boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
        }
      : {
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 10 },
          shadowOpacity: 0.1,
          shadowRadius: 25,
          elevation: 10,
        },
    xl: isWeb
      ? {
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.12)',
        }
      : {
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 20 },
          shadowOpacity: 0.12,
          shadowRadius: 40,
          elevation: 16,
        },
    colored: (color: string) =>
      isWeb
        ? {
            boxShadow: `0 8px 20px ${color}40`,
          }
        : {
            shadowColor: color,
            shadowOffset: { width: 0, height: 8 },
            shadowOpacity: 0.25,
            shadowRadius: 20,
            elevation: 8,
          },
  },

  // ⏱️ ANIMATIONS
  animations: {
    duration: {
      fast: 200,
      normal: 300,
      slow: 500,
    },
    easing: {
      default: 'ease-in-out',
      smooth: 'cubic-bezier(0.4, 0, 0.2, 1)',
      bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
    },
  },
};

export default ApexTheme2025;


