// /hooks/useAgeTheme.tsx
// 🎨 Hook pour gérer le thème selon l'âge de l'utilisateur

import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../config/supabase';
import { useAuth } from './useAuth';
import { 
  AgeLevel, 
  AgeTheme, 
  getThemeForAge, 
  EXPLORER_THEME 
} from '../config/ageThemes';

interface UseAgeThemeReturn {
  theme: AgeTheme;
  ageLevel: AgeLevel;
  isLoading: boolean;
  updateAgeLevel: (newLevel: AgeLevel) => Promise<boolean>;
}

export const useAgeTheme = (): UseAgeThemeReturn => {
  const { user } = useAuth();
  const [ageLevel, setAgeLevel] = useState<AgeLevel>('explorer');
  const [isLoading, setIsLoading] = useState(true);

  // Charger le niveau d'âge depuis la base de données
  useEffect(() => {
    const loadAgeLevel = async () => {
      if (!user?.id) {
        setIsLoading(false);
        return;
      }

      try {
        const { data, error } = await supabase
          .from('explorers')
          .select('age_level')
          .eq('explorer_uuid', user.id)
          .single();

        if (!error && data?.age_level) {
          setAgeLevel(data.age_level as AgeLevel);
        }
      } catch (err) {
        console.error('❌ Erreur chargement age_level:', err);
      } finally {
        setIsLoading(false);
      }
    };

    loadAgeLevel();
  }, [user?.id]);

  // Mettre à jour le niveau d'âge
  const updateAgeLevel = useCallback(async (newLevel: AgeLevel): Promise<boolean> => {
    if (!user?.id) return false;

    try {
      const { error } = await supabase
        .from('explorers')
        .update({ age_level: newLevel })
        .eq('explorer_uuid', user.id);

      if (error) {
        console.error('❌ Erreur mise à jour age_level:', error);
        return false;
      }

      setAgeLevel(newLevel);
      return true;
    } catch (err) {
      console.error('❌ Erreur:', err);
      return false;
    }
  }, [user?.id]);

  // Obtenir le thème correspondant au niveau d'âge
  const theme = getThemeForAge(ageLevel);

  return {
    theme,
    ageLevel,
    isLoading,
    updateAgeLevel,
  };
};

export default useAgeTheme;


