// /config/responsive.ts
// Système de spacing et sizing adaptatif par device

export type DeviceType = 'phone' | 'tablet' | 'desktop';

// Spacing adaptatif selon le device
export const getSpacing = (base: number, device: DeviceType): number => {
  const multipliers = {
    phone: 1,
    tablet: 1.4,
    desktop: 1.6,
  };
  return base * multipliers[device];
};

// Tailles de texte adaptatives
export const getFontSize = (base: number, device: DeviceType): number => {
  const multipliers = {
    phone: 1,
    tablet: 1.15,
    desktop: 1.2,
  };
  return base * multipliers[device];
};

// Border radius adaptatif
export const getBorderRadius = (base: number, device: DeviceType): number => {
  const multipliers = {
    phone: 1,
    tablet: 1.2,
    desktop: 1.3,
  };
  return base * multipliers[device];
};

// Breakpoints constants
export const BREAKPOINTS = {
  phone: 0,
  tablet: 768,
  desktop: 1024,
} as const;


