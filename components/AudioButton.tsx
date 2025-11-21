// /components/AudioButton.tsx
// Bouton audio avec 3 états : non écouté, en lecture, déjà écouté

import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export type AudioState = 'unplayed' | 'playing' | 'played';

interface AudioButtonProps {
  audioState: AudioState;
  onPress: () => void;
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
}

export const AudioButton: React.FC<AudioButtonProps> = ({
  audioState,
  onPress,
  size = 'medium',
  disabled = false,
}) => {
  
  // Dimensions selon la taille
  const dimensions = {
    small: { size: 32, iconSize: 16 },
    medium: { size: 40, iconSize: 20 },
    large: { size: 48, iconSize: 24 },
  };

  const { size: buttonSize, iconSize } = dimensions[size];

  // Couleurs selon l'état
  const getColors = () => {
    if (disabled) return ['#E5E7EB', '#D1D5DB'];
    
    switch (audioState) {
      case 'unplayed':
        return ['#9CA3AF', '#6B7280']; // Gris
      case 'playing':
        return ['#3B82F6', '#2563EB']; // Bleu
      case 'played':
        return ['#10B981', '#059669']; // Vert
      default:
        return ['#9CA3AF', '#6B7280'];
    }
  };

  // Icône selon l'état
  const getIcon = () => {
    switch (audioState) {
      case 'playing':
        return '⏸️';
      case 'unplayed':
      case 'played':
      default:
        return '🔊';
    }
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.7}
      style={styles.container}
    >
      <LinearGradient
        colors={getColors()}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[
          styles.button,
          {
            width: buttonSize,
            height: buttonSize,
            borderRadius: buttonSize / 2,
          },
        ]}
      >
        {audioState === 'playing' ? (
          <View style={styles.iconContainer}>
            <Text style={[styles.icon, { fontSize: iconSize }]}>
              {getIcon()}
            </Text>
          </View>
        ) : (
          <Text style={[styles.icon, { fontSize: iconSize }]}>
            {getIcon()}
          </Text>
        )}
        
        {/* Badge "✓" si déjà écouté */}
        {audioState === 'played' && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>✓</Text>
          </View>
        )}
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  button: {
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 3,
  },
  icon: {
    color: '#FFFFFF',
  },
  iconContainer: {
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    width: 16,
    height: 16,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 2,
  },
  badgeText: {
    color: '#10B981',
    fontSize: 10,
    fontWeight: 'bold',
  },
});



