// /components/GlassCard.tsx
// 💎 Carte avec effet glassmorphism adaptatif cross-platform

import React from 'react';
import { View, StyleSheet, ViewStyle, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useResponsive } from '../hooks/useResponsive';
import { ApexTheme2025 } from '../config/premiumTheme2025';
import { getSpacing, getBorderRadius } from '../config/responsive';

interface GlassCardProps {
  children: React.ReactNode;
  variant?: 'light' | 'medium' | 'dark';
  gradient?: readonly string[];
  style?: ViewStyle;
  padding?: 'sm' | 'md' | 'lg';
  shadow?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  variant = 'light',
  gradient,
  style,
  padding = 'md',
  shadow = true,
}) => {
  const { deviceType } = useResponsive();
  const isWeb = Platform.OS === 'web';

  // Padding adaptatif
  const paddingValue = {
    sm: getSpacing(12, deviceType),
    md: getSpacing(20, deviceType),
    lg: getSpacing(28, deviceType),
  }[padding];

  // Border radius adaptatif
  const borderRadiusValue = getBorderRadius(16, deviceType);

  // Glassmorphism selon variant
  const glassStyle = ApexTheme2025.glass[variant];

  // Si gradient fourni, on l'utilise, sinon glassmorphism simple
  if (gradient) {
    return (
      <View
        style={[
          styles.container,
          {
            borderRadius: borderRadiusValue,
            overflow: 'hidden',
          },
          shadow && ApexTheme2025.shadows.lg,
          style,
        ]}
      >
        <LinearGradient
          colors={[...gradient]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[
            styles.gradient,
            {
              padding: paddingValue,
              borderRadius: borderRadiusValue,
            },
          ]}
        >
          {children}
        </LinearGradient>
      </View>
    );
  }

  // Glassmorphism pur
  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: glassStyle.background,
          borderWidth: 1,
          borderColor: glassStyle.border,
          borderRadius: borderRadiusValue,
          padding: paddingValue,
          overflow: 'hidden',
        },
        // Backdrop filter seulement sur web
        isWeb && {
          backdropFilter: glassStyle.backdropFilter,
          WebkitBackdropFilter: glassStyle.backdropFilter,
        },
        shadow && ApexTheme2025.shadows.md,
        style,
      ]}
    >
      {/* Fallback gradient pour mobile (simule le blur) */}
      {!isWeb && (
        <LinearGradient
          colors={[
            'rgba(255, 255, 255, 0.15)',
            'rgba(255, 255, 255, 0.05)',
          ]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
      )}
      <View style={styles.content}>{children}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  gradient: {
    width: '100%',
  },
  content: {
    position: 'relative',
    zIndex: 1,
  },
});

export default GlassCard;


