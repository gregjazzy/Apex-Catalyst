// /components/ApexIcons.tsx
// Icônes APEX - Design moderne basé sur le A/Montagne

import React from 'react';
import { View } from 'react-native';
import Svg, { Path, Defs, LinearGradient, Stop, Circle, G } from 'react-native-svg';

interface IconProps {
  size?: number;
  style?: any;
}

// Explorer : A/Montagne avec flèche ascendante
export const ExplorerIcon: React.FC<IconProps> = ({ size = 80, style }) => {
  return (
    <View style={[{ width: size, height: size }, style]}>
      <Svg width={size} height={size} viewBox="0 0 100 100">
        <Defs>
          {/* Dégradé violet pour Explorer */}
          <LinearGradient id="explorerGradient" x1="0%" y1="100%" x2="100%" y2="0%">
            <Stop offset="0%" stopColor="#4F46E5" />
            <Stop offset="50%" stopColor="#6366F1" />
            <Stop offset="100%" stopColor="#8B5CF6" />
          </LinearGradient>
          {/* Dégradé pour le glow */}
          <LinearGradient id="explorerGlow" x1="0%" y1="0%" x2="0%" y2="100%">
            <Stop offset="0%" stopColor="#A78BFA" stopOpacity="0.4" />
            <Stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
          </LinearGradient>
        </Defs>
        
        {/* Cercle de fond avec glow subtil */}
        <Circle cx="50" cy="50" r="48" fill="url(#explorerGlow)" opacity="0.3" />
        
        {/* Le A/Montagne principal */}
        <G>
          {/* Montagne/A - forme principale */}
          <Path
            d="M50 15 L85 80 L70 80 L50 45 L30 80 L15 80 Z"
            fill="url(#explorerGradient)"
          />
          {/* Barre du A */}
          <Path
            d="M32 65 L68 65 L64 72 L36 72 Z"
            fill="url(#explorerGradient)"
          />
          {/* Flèche ascendante au sommet */}
          <Path
            d="M50 8 L58 20 L53 20 L53 28 L47 28 L47 20 L42 20 Z"
            fill="#A78BFA"
          />
        </G>
      </Svg>
    </View>
  );
};

// Mentor : A/Montagne avec étoile au sommet
export const MentorIcon: React.FC<IconProps> = ({ size = 80, style }) => {
  return (
    <View style={[{ width: size, height: size }, style]}>
      <Svg width={size} height={size} viewBox="0 0 100 100">
        <Defs>
          {/* Dégradé vert pour Mentor */}
          <LinearGradient id="mentorGradient" x1="0%" y1="100%" x2="100%" y2="0%">
            <Stop offset="0%" stopColor="#059669" />
            <Stop offset="50%" stopColor="#10B981" />
            <Stop offset="100%" stopColor="#34D399" />
          </LinearGradient>
          {/* Dégradé pour le glow */}
          <LinearGradient id="mentorGlow" x1="0%" y1="0%" x2="0%" y2="100%">
            <Stop offset="0%" stopColor="#6EE7B7" stopOpacity="0.4" />
            <Stop offset="100%" stopColor="#10B981" stopOpacity="0" />
          </LinearGradient>
        </Defs>
        
        {/* Cercle de fond avec glow subtil */}
        <Circle cx="50" cy="50" r="48" fill="url(#mentorGlow)" opacity="0.3" />
        
        {/* Le A/Montagne principal */}
        <G>
          {/* Montagne/A - forme principale */}
          <Path
            d="M50 22 L85 80 L70 80 L50 48 L30 80 L15 80 Z"
            fill="url(#mentorGradient)"
          />
          {/* Barre du A */}
          <Path
            d="M32 65 L68 65 L64 72 L36 72 Z"
            fill="url(#mentorGradient)"
          />
          {/* Étoile au sommet */}
          <Path
            d="M50 5 L52.5 12 L60 12 L54 16.5 L56.5 24 L50 19.5 L43.5 24 L46 16.5 L40 12 L47.5 12 Z"
            fill="#FCD34D"
          />
          {/* Rayons autour de l'étoile */}
          <Path
            d="M50 0 L50 3 M60 5 L58 7 M40 5 L42 7 M65 12 L62 12 M35 12 L38 12"
            stroke="#FCD34D"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.6"
          />
        </G>
      </Svg>
    </View>
  );
};

// Version alternative plus minimaliste
export const ExplorerIconMinimal: React.FC<IconProps> = ({ size = 80, style }) => {
  return (
    <View style={[{ width: size, height: size }, style]}>
      <Svg width={size} height={size} viewBox="0 0 100 100">
        <Defs>
          <LinearGradient id="explorerGradMin" x1="0%" y1="100%" x2="50%" y2="0%">
            <Stop offset="0%" stopColor="#6366F1" />
            <Stop offset="100%" stopColor="#A78BFA" />
          </LinearGradient>
        </Defs>
        
        {/* Cercle de fond */}
        <Circle cx="50" cy="50" r="45" fill="#EEF2FF" />
        <Circle cx="50" cy="50" r="45" fill="none" stroke="#6366F1" strokeWidth="2" opacity="0.3" />
        
        {/* A/Montagne simplifié */}
        <Path
          d="M50 20 L78 75 L65 75 L50 48 L35 75 L22 75 Z"
          fill="url(#explorerGradMin)"
        />
        {/* Barre du A */}
        <Path
          d="M35 60 L65 60"
          stroke="#6366F1"
          strokeWidth="6"
          strokeLinecap="round"
        />
        {/* Flèche vers le haut */}
        <Path
          d="M50 12 L56 22 L50 18 L44 22 Z"
          fill="#8B5CF6"
        />
      </Svg>
    </View>
  );
};

export const MentorIconMinimal: React.FC<IconProps> = ({ size = 80, style }) => {
  return (
    <View style={[{ width: size, height: size }, style]}>
      <Svg width={size} height={size} viewBox="0 0 100 100">
        <Defs>
          <LinearGradient id="mentorGradMin" x1="0%" y1="100%" x2="50%" y2="0%">
            <Stop offset="0%" stopColor="#10B981" />
            <Stop offset="100%" stopColor="#6EE7B7" />
          </LinearGradient>
        </Defs>
        
        {/* Cercle de fond */}
        <Circle cx="50" cy="50" r="45" fill="#ECFDF5" />
        <Circle cx="50" cy="50" r="45" fill="none" stroke="#10B981" strokeWidth="2" opacity="0.3" />
        
        {/* A/Montagne simplifié */}
        <Path
          d="M50 25 L78 75 L65 75 L50 50 L35 75 L22 75 Z"
          fill="url(#mentorGradMin)"
        />
        {/* Barre du A */}
        <Path
          d="M35 62 L65 62"
          stroke="#10B981"
          strokeWidth="6"
          strokeLinecap="round"
        />
        {/* Étoile au sommet */}
        <Path
          d="M50 10 L52 16 L58 16 L53 20 L55 26 L50 22 L45 26 L47 20 L42 16 L48 16 Z"
          fill="#FBBF24"
        />
      </Svg>
    </View>
  );
};

