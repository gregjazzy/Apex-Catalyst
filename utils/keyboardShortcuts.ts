// /utils/keyboardShortcuts.ts
// Gestion des raccourcis clavier pour la version desktop

import { useEffect } from 'react';
import { Platform } from 'react-native';

const isWeb = Platform.OS === 'web';

export interface KeyboardShortcut {
  key: string;
  ctrlKey?: boolean;
  altKey?: boolean;
  shiftKey?: boolean;
  metaKey?: boolean;
  action: () => void;
  description: string;
}

export const useKeyboardShortcuts = (shortcuts: KeyboardShortcut[]) => {
  useEffect(() => {
    if (!isWeb) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      for (const shortcut of shortcuts) {
        const keyMatches = event.key.toLowerCase() === shortcut.key.toLowerCase();
        const ctrlMatches = shortcut.ctrlKey ? event.ctrlKey : !event.ctrlKey;
        const altMatches = shortcut.altKey ? event.altKey : !event.altKey;
        const shiftMatches = shortcut.shiftKey ? event.shiftKey : !event.shiftKey;
        const metaMatches = shortcut.metaKey ? event.metaKey : !event.metaKey;

        if (keyMatches && ctrlMatches && altMatches && shiftMatches && metaMatches) {
          event.preventDefault();
          shortcut.action();
          break;
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [shortcuts]);
};

// Raccourcis globaux de l'application
export const GLOBAL_SHORTCUTS = {
  SEARCH: { key: 'k', ctrlKey: true, description: 'Rechercher' },
  HELP: { key: '?', shiftKey: true, description: 'Afficher l\'aide' },
  LOGOUT: { key: 'l', ctrlKey: true, shiftKey: true, description: 'Se déconnecter' },
};

// Raccourcis du Dashboard Explorateur
export const EXPLORER_SHORTCUTS = {
  MODULES: { key: 'm', altKey: true, description: 'Aller aux modules' },
  BADGES: { key: 'b', altKey: true, description: 'Aller aux badges' },
  SPEED_DRILL: { key: 's', altKey: true, description: 'Lancer Speed Drill' },
  HALL_OF_FAME: { key: 'h', altKey: true, description: 'Hall of Fame' },
};

// Raccourcis du Dashboard Mentor
export const MENTOR_SHORTCUTS = {
  ALL_EXPLORERS: { key: '1', altKey: true, description: 'Voir tous les explorateurs' },
  PENDING: { key: '2', altKey: true, description: 'Voir les soumissions en attente' },
  STATS: { key: '3', altKey: true, description: 'Voir les statistiques' },
  ADD_EXPLORER: { key: 'n', ctrlKey: true, description: 'Ajouter un explorateur' },
};

// Raccourcis de l'écran Défi
export const DEFI_SHORTCUTS = {
  TOGGLE_BRIEFING: { key: 't', altKey: true, description: 'Afficher/Masquer le briefing' },
  SUBMIT: { key: 'Enter', ctrlKey: true, description: 'Soumettre la réponse' },
  BACK: { key: 'Escape', description: 'Retour' },
};

// Helper pour afficher les raccourcis dans l'interface
export const getShortcutDisplay = (shortcut: Partial<KeyboardShortcut>): string => {
  const parts: string[] = [];

  if (shortcut.ctrlKey) parts.push('Ctrl');
  if (shortcut.altKey) parts.push('Alt');
  if (shortcut.shiftKey) parts.push('Shift');
  if (shortcut.metaKey) parts.push('⌘');
  if (shortcut.key) parts.push(shortcut.key.toUpperCase());

  return parts.join(' + ');
};





