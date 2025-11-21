// /hooks/useResponsive.ts
// Hook pour gérer le responsive design cross-platform

import { useState, useEffect } from 'react';
import { Dimensions, Platform } from 'react-native';

export interface ResponsiveLayout {
  isPhone: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  isLandscape: boolean;
  width: number;
  height: number;
  deviceType: 'phone' | 'tablet' | 'desktop';
}

export const useResponsive = (): ResponsiveLayout => {
  const [dimensions, setDimensions] = useState(() => Dimensions.get('window'));

  useEffect(() => {
    const subscription = Dimensions.addEventListener('change', ({ window }) => {
      setDimensions(window);
    });

    return () => subscription?.remove();
  }, []);

  const { width, height } = dimensions;
  const isLandscape = width > height;

  // Breakpoints
  const isPhone = width < 768;
  const isTablet = width >= 768 && width < 1024;
  const isDesktop = width >= 1024;

  // Device type simplifié
  const deviceType: 'phone' | 'tablet' | 'desktop' = 
    isPhone ? 'phone' : isTablet ? 'tablet' : 'desktop';

  return {
    isPhone,
    isTablet,
    isDesktop,
    isLandscape,
    width,
    height,
    deviceType,
  };
};


