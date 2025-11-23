// /components/TabletDrawerLayout.tsx
// Layout wrapper qui ajoute un drawer sur iPad uniquement

import React, { useState, useEffect } from 'react';
import { View, TouchableOpacity, Dimensions, StyleSheet, Animated } from 'react-native';
import { useAuth } from '../hooks/useAuth';
import { useResponsive } from '../hooks/useResponsive';
import { SideMenu } from './SideMenu';
import { useNavigation } from '@react-navigation/native';

interface TabletDrawerLayoutProps {
  children: React.ReactNode;
}

export const TabletDrawerLayout: React.FC<TabletDrawerLayoutProps> = ({
  children,
}) => {
  const { user, logout } = useAuth();
  const navigation = useNavigation();
  const { isTablet, isDesktop } = useResponsive();
  
  // État pour gérer l'ouverture/fermeture du menu
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [menuAnimation] = useState(new Animated.Value(0));
  
  // Détecter l'orientation
  const [dimensions, setDimensions] = useState(Dimensions.get('window'));
  const isPortrait = dimensions.height > dimensions.width;

  // Écouter les changements d'orientation
  useEffect(() => {
    const subscription = Dimensions.addEventListener('change', ({ window }) => {
      setDimensions(window);
      // En mode paysage, ouvrir automatiquement le menu
      if (window.width > window.height) {
        setIsMenuOpen(true);
      }
    });
    
    return () => subscription?.remove();
  }, []);

  // Initialiser l'état du menu selon l'orientation
  useEffect(() => {
    if (isTablet || isDesktop) {
      setIsMenuOpen(!isPortrait); // Ouvert en paysage, fermé en portrait
    }
  }, [isPortrait, isTablet, isDesktop]);

  // Animation du menu
  useEffect(() => {
    Animated.spring(menuAnimation, {
      toValue: isMenuOpen ? 1 : 0,
      useNativeDriver: false,
      friction: 8,
    }).start();
  }, [isMenuOpen, menuAnimation]);

  // Si pas sur tablette/desktop, afficher seulement les enfants
  if (!isTablet && !isDesktop) {
    return <>{children}</>;
  }

  // Navigation handler
  const handleNavigate = (screen: string) => {
    navigation.navigate(screen as never);
    // Fermer le menu en portrait après navigation
    if (isPortrait) {
      setIsMenuOpen(false);
    }
  };

  // Calculer la largeur du menu
  const menuWidth = menuAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 280], // Largeur complète du menu
  });

  return (
    <View style={styles.container}>
      {/* Menu latéral animé */}
      <Animated.View style={[styles.menuContainer, { width: menuWidth }]}>
        {isMenuOpen && user && (
          <SideMenu
            user={{
              nom: user.nom,
              avatar: user.avatar,
              xp_total: user.xp_total || 0,
              serie_actuelle: user.serie_actuelle || 0,
            }}
            onNavigate={handleNavigate}
            onLogout={logout}
            isExpanded={true}
          />
        )}
      </Animated.View>

      {/* Contenu principal */}
      <View style={styles.contentContainer}>
        {/* Bouton hamburger pour ouvrir/fermer le menu */}
        <TouchableOpacity
          style={[
            styles.hamburgerButton,
            isMenuOpen && styles.hamburgerButtonOpen,
          ]}
          onPress={() => setIsMenuOpen(!isMenuOpen)}
        >
          <View style={styles.hamburgerLine} />
          <View style={styles.hamburgerLine} />
          <View style={styles.hamburgerLine} />
        </TouchableOpacity>

        {/* Contenu de l'écran */}
        {children}

        {/* Overlay pour fermer le menu en mode portrait */}
        {isMenuOpen && isPortrait && (
          <TouchableOpacity
            style={styles.overlay}
            activeOpacity={1}
            onPress={() => setIsMenuOpen(false)}
          />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
  },
  menuContainer: {
    backgroundColor: '#F8F9FF',
    borderRightWidth: 1,
    borderRightColor: '#E0E0E0',
    overflow: 'hidden',
  },
  contentContainer: {
    flex: 1,
    position: 'relative',
  },
  hamburgerButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    zIndex: 1000,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  hamburgerButtonOpen: {
    left: 300, // Décalé quand le menu est ouvert
  },
  hamburgerLine: {
    width: 20,
    height: 2,
    backgroundColor: '#333',
    marginVertical: 2,
    borderRadius: 1,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    zIndex: 999,
  },
});

