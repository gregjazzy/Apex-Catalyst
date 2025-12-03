// /hooks/useExplorerAvatar.tsx
// Hook pour gérer l'avatar de l'explorateur (genre choisi)

import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const EXPLORER_GENDER_KEY = '@explorer_gender';
const MENTOR_GENDER_KEY = '@mentor_gender';

export type Gender = 'male' | 'female';

// Images des avatars
export const EXPLORER_AVATARS = {
  male: require('../assets/explorateur-removebg-preview.png'),
  female: require('../assets/Exploratrice-removebg-preview.png'),
};

export const MENTOR_AVATARS = {
  male: require('../assets/mentorhomme-removebg-preview.png'),
  female: require('../assets/mentorfemme-removebg-preview.png'),
};

// Fallback vers l'ancienne mascotte si besoin
export const EXPLORER_MASCOT_FALLBACK = require('../assets/explorer-mascot.png');
export const MENTOR_MASCOT_FALLBACK = require('../assets/mascot-pointing.png');

export const useExplorerAvatar = () => {
  const [explorerGender, setExplorerGenderState] = useState<Gender>('male');
  const [mentorGender, setMentorGenderState] = useState<Gender>('male');
  const [loaded, setLoaded] = useState(false);

  // Charger les préférences au démarrage
  useEffect(() => {
    const loadGenders = async () => {
      try {
        const [savedExplorerGender, savedMentorGender] = await Promise.all([
          AsyncStorage.getItem(EXPLORER_GENDER_KEY),
          AsyncStorage.getItem(MENTOR_GENDER_KEY),
        ]);
        
        if (savedExplorerGender === 'male' || savedExplorerGender === 'female') {
          setExplorerGenderState(savedExplorerGender);
        }
        if (savedMentorGender === 'male' || savedMentorGender === 'female') {
          setMentorGenderState(savedMentorGender);
        }
      } catch (error) {
        console.error('Erreur chargement avatar:', error);
      } finally {
        setLoaded(true);
      }
    };
    loadGenders();
  }, []);

  // Sauvegarder le genre explorer
  const setExplorerGender = async (gender: Gender) => {
    setExplorerGenderState(gender);
    try {
      await AsyncStorage.setItem(EXPLORER_GENDER_KEY, gender);
    } catch (error) {
      console.error('Erreur sauvegarde avatar explorer:', error);
    }
  };

  // Sauvegarder le genre mentor
  const setMentorGender = async (gender: Gender) => {
    setMentorGenderState(gender);
    try {
      await AsyncStorage.setItem(MENTOR_GENDER_KEY, gender);
    } catch (error) {
      console.error('Erreur sauvegarde avatar mentor:', error);
    }
  };

  // Obtenir l'image de l'avatar explorer
  const getExplorerAvatar = () => {
    return EXPLORER_AVATARS[explorerGender];
  };

  // Obtenir l'image de l'avatar mentor
  const getMentorAvatar = () => {
    return MENTOR_AVATARS[mentorGender];
  };

  return {
    explorerGender,
    mentorGender,
    setExplorerGender,
    setMentorGender,
    getExplorerAvatar,
    getMentorAvatar,
    loaded,
  };
};

