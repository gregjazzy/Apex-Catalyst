// /components/SideMenu.tsx
// Menu latéral dépliable pour iPad

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTranslation } from 'react-i18next';
import { ApexTheme2025 } from '../config/premiumTheme2025';

interface SideMenuProps {
  user: {
    nom: string;
    avatar?: string;
    xp_total: number;
    serie_actuelle: number;
  };
  onNavigate: (screen: string) => void;
  onLogout: () => void;
  isExpanded: boolean;
}

export const SideMenu: React.FC<SideMenuProps> = ({ user, onNavigate, onLogout, isExpanded }) => {
  const { t } = useTranslation();

  const menuItems = [
    {
      id: 'speed_challenges',
      icon: '⚡',
      title: 'Speed Challenges',
      subtitle: t('menu.speed_challenges_subtitle'),
      color: '#FFB800',
      screen: 'SpeedDrill',
    },
    {
      id: 'daily_challenge',
      icon: '🎯',
      title: t('menu.daily_challenge'),
      subtitle: t('menu.daily_challenge_subtitle'),
      color: '#FF6B9D',
      screen: 'DailyChallenge',
    },
    {
      id: 'hall_of_fame',
      icon: '🏆',
      title: 'Hall of fame',
      screen: 'Leaderboard',
    },
    {
      id: 'badges',
      icon: '⭐',
      title: t('menu.my_badges'),
      screen: 'BadgeDisplay',
    },
  ];

  if (!isExpanded) {
    // Version minimale avec seulement les icônes
    return (
      <LinearGradient
        colors={['#F8F9FF', '#FFFFFF']}
        style={styles.containerMini}
      >
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Avatar mini */}
          <View style={styles.avatarMini}>
            <Text style={styles.avatarTextMini}>
              {user.nom ? user.nom.charAt(0).toUpperCase() : '👤'}
            </Text>
          </View>

          {/* Menu items - icônes seulement */}
          {menuItems.map((item) => (
            <TouchableOpacity
              key={item.id}
              onPress={() => onNavigate(item.screen)}
              style={styles.menuItemMini}
            >
              <Text style={styles.iconMini}>{item.icon}</Text>
            </TouchableOpacity>
          ))}

          {/* Déconnexion mini */}
          <TouchableOpacity
            onPress={onLogout}
            style={[styles.menuItemMini, { marginTop: 'auto' }]}
          >
            <Text style={styles.iconMini}>🚪</Text>
          </TouchableOpacity>
        </ScrollView>
      </LinearGradient>
    );
  }

  // Version complète
  return (
    <LinearGradient
      colors={['#F8F9FF', '#FFFFFF']}
      style={styles.container}
    >
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header avec avatar et nom */}
        <View style={styles.header}>
          <View style={styles.avatar}>
            {user.avatar ? (
              <Image source={{ uri: user.avatar }} style={styles.avatarImage} />
            ) : (
              <Text style={styles.avatarText}>
                {user.nom ? user.nom.charAt(0).toUpperCase() : '👤'}
              </Text>
            )}
          </View>
          <Text style={styles.userName}>{user.nom || 'Utilisateur'}</Text>
        </View>

        {/* Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>XP Total</Text>
            <Text style={styles.statValue}>{user.xp_total}</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Série</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
              <Text style={styles.statValue}>{user.serie_actuelle}</Text>
              <Text style={{ fontSize: 16 }}>🔥</Text>
            </View>
          </View>
        </View>

        {/* Divider */}
        <View style={styles.divider} />

        {/* Section title */}
        <Text style={styles.sectionTitle}>{t('menu.activities_title')}</Text>

        {/* Menu items */}
        {menuItems.map((item) => (
          <TouchableOpacity
            key={item.id}
            onPress={() => onNavigate(item.screen)}
            style={styles.menuItem}
          >
            <View style={[styles.iconContainer, item.color && { backgroundColor: item.color + '20' }]}>
              <Text style={styles.icon}>{item.icon}</Text>
            </View>
            <View style={styles.menuContent}>
              <Text style={styles.menuTitle}>{item.title}</Text>
              {item.subtitle && (
                <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
              )}
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
        ))}

        {/* Déconnexion */}
        <TouchableOpacity
          onPress={onLogout}
          style={[styles.menuItem, styles.logoutButton]}
        >
          <View style={styles.iconContainer}>
            <Text style={styles.icon}>🚪</Text>
          </View>
          <Text style={styles.menuTitle}>{t('menu.logout')}</Text>
        </TouchableOpacity>
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 20,
    paddingHorizontal: 16,
  },
  containerMini: {
    flex: 1,
    paddingTop: 20,
    paddingHorizontal: 8,
    alignItems: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 20,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: ApexTheme2025.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    ...ApexTheme2025.shadows.md,
  },
  avatarMini: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: ApexTheme2025.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  avatarImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  avatarText: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  avatarTextMini: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  userName: {
    fontSize: 18,
    fontWeight: '700',
    color: ApexTheme2025.colors.gray900,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  statItem: {
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 12,
    color: ApexTheme2025.colors.gray600,
    marginBottom: 4,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '700',
    color: ApexTheme2025.colors.primary,
  },
  divider: {
    height: 1,
    backgroundColor: ApexTheme2025.colors.gray200,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: '600',
    color: ApexTheme2025.colors.gray500,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 12,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 12,
    marginBottom: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
  },
  menuItemMini: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: ApexTheme2025.colors.gray100,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  icon: {
    fontSize: 20,
  },
  iconMini: {
    fontSize: 20,
  },
  menuContent: {
    flex: 1,
  },
  menuTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: ApexTheme2025.colors.gray900,
  },
  menuSubtitle: {
    fontSize: 12,
    color: ApexTheme2025.colors.gray600,
    marginTop: 2,
  },
  arrow: {
    fontSize: 20,
    color: ApexTheme2025.colors.gray400,
  },
  logoutButton: {
    marginTop: 20,
    borderTopWidth: 1,
    borderTopColor: ApexTheme2025.colors.gray200,
    paddingTop: 20,
  },
});

