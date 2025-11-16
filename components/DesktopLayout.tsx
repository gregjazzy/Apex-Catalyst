// /components/DesktopLayout.tsx
// Layout Desktop avec Sidebar Navigation

import React from 'react';
import { View, Text, StyleSheet, Platform, TouchableOpacity, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTranslation } from 'react-i18next';
import PremiumTheme from '../config/premiumTheme';

const isWeb = Platform.OS === 'web';

interface DesktopLayoutProps {
  children: React.ReactNode;
  currentScreen: 'modules' | 'badges' | 'hall-of-fame' | 'speed-drills';
  onNavigate: (screen: string) => void;
  userName?: string;
  totalXP?: number;
  currentStreak?: number;
  onLanguageChange?: () => void;
  onLogout?: () => void;
}

const DesktopLayout: React.FC<DesktopLayoutProps> = ({
  children,
  currentScreen,
  onNavigate,
  userName = 'Explorateur',
  totalXP = 0,
  currentStreak = 0,
  onLanguageChange,
  onLogout,
}) => {
  const { t } = useTranslation();

  const menuItems = [
    { id: 'modules', icon: '🎯', label: 'Modules', screen: 'modules' },
    { id: 'speed-drills', icon: '⚡', label: 'Speed Drills', screen: 'SpeedDrill' },
    { id: 'badges', icon: '🏆', label: 'Badges', screen: 'Badges' },
    { id: 'hall-of-fame', icon: '👑', label: 'Hall of Fame', screen: 'HallOfFame' },
  ];

  return (
    <View style={styles.container}>
      {/* Sidebar */}
      <View style={styles.sidebar}>
        {/* Header Sidebar */}
        <View style={styles.sidebarHeader}>
          <Text style={styles.logo}>🎓 Apex</Text>
          <Text style={styles.logoSubtitle}>Junior Explorer</Text>
        </View>

        {/* User Info */}
        <LinearGradient
          colors={PremiumTheme.gradients.primary.colors}
          start={PremiumTheme.gradients.primary.start}
          end={PremiumTheme.gradients.primary.end}
          style={styles.userCard}
        >
          <Text style={styles.userName}>👋 {userName}</Text>
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{totalXP}</Text>
              <Text style={styles.statLabel}>XP</Text>
            </View>
            {currentStreak > 0 && (
              <>
                <View style={styles.statDivider} />
                <View style={styles.statItem}>
                  <Text style={styles.statValue}>🔥 {currentStreak}</Text>
                  <Text style={styles.statLabel}>{t('dashboard.days')}</Text>
                </View>
              </>
            )}
          </View>
        </LinearGradient>

        {/* Navigation Menu */}
        <ScrollView style={styles.menuScrollView} showsVerticalScrollIndicator={false}>
          <View style={styles.menu}>
            {menuItems.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={[
                  styles.menuItem,
                  currentScreen === item.id && styles.menuItemActive,
                ]}
                onPress={() => onNavigate(item.screen)}
                activeOpacity={0.7}
                {...(isWeb && {
                  onMouseEnter: (e: any) => {
                    if (currentScreen !== item.id) {
                      e.currentTarget.style.backgroundColor = 'rgba(79, 70, 229, 0.08)';
                    }
                  },
                  onMouseLeave: (e: any) => {
                    if (currentScreen !== item.id) {
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }
                  }
                })}
              >
                <Text style={styles.menuIcon}>{item.icon}</Text>
                <Text
                  style={[
                    styles.menuLabel,
                    currentScreen === item.id && styles.menuLabelActive,
                  ]}
                >
                  {item.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

        {/* Carte Défi du Jour - EN DESSOUS de Hall of Fame dans la sidebar */}
        <TouchableOpacity
          style={styles.dailyChallengeCard}
          onPress={() => onNavigate?.('DailyChallenge')}
          activeOpacity={0.9}
        >
          <LinearGradient
            colors={['#FFD700', '#FFC107'] as const}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.dailyChallengeGradient}
          >
            <Text style={styles.dailyChallengeEmoji}>📅</Text>
            <Text style={styles.dailyChallengeTitle}>{t('daily_challenge.title')}</Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* Sidebar Footer */}
        <View style={styles.sidebarFooter}>
          {onLanguageChange && (
            <TouchableOpacity
              style={styles.footerButton}
              onPress={onLanguageChange}
              activeOpacity={0.7}
              {...(isWeb && {
                onMouseEnter: (e: any) => {
                  e.currentTarget.style.backgroundColor = 'rgba(148, 163, 184, 0.15)';
                },
                onMouseLeave: (e: any) => {
                  e.currentTarget.style.backgroundColor = 'rgba(148, 163, 184, 0.08)';
                }
              })}
            >
              <Text style={styles.footerIcon}>🌐</Text>
              <Text style={styles.footerLabel}>{t('global.language')}</Text>
            </TouchableOpacity>
          )}
          {onLogout && (
            <TouchableOpacity
              style={styles.footerButton}
              onPress={onLogout}
              activeOpacity={0.7}
              {...(isWeb && {
                onMouseEnter: (e: any) => {
                  e.currentTarget.style.backgroundColor = 'rgba(239, 68, 68, 0.1)';
                },
                onMouseLeave: (e: any) => {
                  e.currentTarget.style.backgroundColor = 'rgba(148, 163, 184, 0.08)';
                }
              })}
            >
              <Text style={styles.footerIcon}>🚪</Text>
              <Text style={styles.footerLabel}>{t('global.logout')}</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Main Content */}
      <View style={styles.mainContent}>{children}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: PremiumTheme.colors.lightGray,
  },
  sidebar: {
    width: isWeb ? 300 : 240,
    backgroundColor: '#FFFFFF',
    borderRightWidth: 0,
    ...(isWeb && {
      boxShadow: '4px 0 24px rgba(0, 0, 0, 0.08)',
      background: 'linear-gradient(180deg, #FFFFFF 0%, #F9FAFB 100%)',
    }),
    ...(!isWeb && {
      shadowColor: '#000',
      shadowOffset: { width: 2, height: 0 },
      shadowOpacity: 0.08,
      shadowRadius: 12,
      elevation: 4,
    }),
  },
  sidebarHeader: {
    padding: isWeb ? 32 : PremiumTheme.spacing.xl,
    paddingBottom: isWeb ? 24 : PremiumTheme.spacing.xl,
    borderBottomWidth: 0,
  },
  logo: {
    fontSize: isWeb ? 32 : 28,
    fontWeight: '900',
    color: '#1E293B',
    marginBottom: 6,
    letterSpacing: -1,
    ...(isWeb && {
      background: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
    }),
  },
  logoSubtitle: {
    fontSize: isWeb ? 13 : 14,
    color: '#64748B',
    fontWeight: '600',
    letterSpacing: isWeb ? 1.5 : 0,
    ...(isWeb && {
      textTransform: 'uppercase',
    }),
  },
  userCard: {
    margin: isWeb ? 24 : PremiumTheme.spacing.lg,
    marginTop: isWeb ? 20 : PremiumTheme.spacing.lg,
    padding: isWeb ? 24 : PremiumTheme.spacing.lg,
    borderRadius: isWeb ? 20 : PremiumTheme.borderRadius.large,
    ...(isWeb && {
      boxShadow: '0 8px 24px rgba(79, 70, 229, 0.2)',
    }),
  },
  userName: {
    fontSize: isWeb ? 20 : 18,
    fontWeight: '800',
    color: PremiumTheme.colors.white,
    marginBottom: isWeb ? 16 : PremiumTheme.spacing.sm,
    letterSpacing: -0.5,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: isWeb ? 20 : PremiumTheme.spacing.md,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: isWeb ? 24 : 20,
    fontWeight: '900',
    color: PremiumTheme.colors.white,
    letterSpacing: -0.5,
  },
  statLabel: {
    fontSize: isWeb ? 12 : 11,
    color: PremiumTheme.colors.white,
    opacity: 0.95,
    marginTop: 4,
    fontWeight: '600',
    letterSpacing: 0.5,
    ...(isWeb && {
      textTransform: 'uppercase',
    }),
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  menuScrollView: {
    flex: 1,
  },
  menu: {
    padding: isWeb ? 20 : PremiumTheme.spacing.md,
    paddingTop: isWeb ? 12 : PremiumTheme.spacing.md,
    gap: isWeb ? 6 : PremiumTheme.spacing.xs,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: isWeb ? 16 : PremiumTheme.spacing.md,
    borderRadius: isWeb ? 14 : PremiumTheme.borderRadius.medium,
    gap: isWeb ? 16 : PremiumTheme.spacing.md,
    ...(isWeb && {
      transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
      cursor: 'pointer',
    }),
  },
  menuItemActive: {
    backgroundColor: '#4F46E5',
    ...(isWeb && {
      boxShadow: '0 4px 12px rgba(79, 70, 229, 0.3)',
    }),
  },
  menuIcon: {
    fontSize: isWeb ? 26 : 24,
    ...(isWeb && {
      filter: 'drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1))',
    }),
  },
  menuLabel: {
    fontSize: isWeb ? 17 : 16,
    fontWeight: '700',
    color: '#334155',
    letterSpacing: -0.2,
  },
  menuLabelActive: {
    color: PremiumTheme.colors.white,
    fontWeight: '800',
  },
  dailyChallengeCard: {
    margin: 20,
    marginTop: 16,
    marginBottom: 16,
    borderRadius: 16,
    overflow: 'hidden',
    ...(isWeb && {
      boxShadow: '0 8px 24px rgba(255, 215, 0, 0.35)',
      cursor: 'pointer',
      transition: 'transform 0.2s, box-shadow 0.2s',
    }),
  },
  dailyChallengeGradient: {
    padding: 16,
    alignItems: 'center',
  },
  dailyChallengeEmoji: {
    fontSize: 48,
    marginBottom: 8,
  },
  dailyChallengeTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFFFFF',
    textAlign: 'center',
    letterSpacing: 0.3,
  },
  sidebarFooter: {
    padding: isWeb ? 24 : PremiumTheme.spacing.lg,
    paddingTop: isWeb ? 20 : PremiumTheme.spacing.lg,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0, 0, 0, 0.06)',
    gap: isWeb ? 8 : PremiumTheme.spacing.xs,
  },
  footerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: isWeb ? 14 : PremiumTheme.spacing.sm,
    borderRadius: isWeb ? 12 : PremiumTheme.borderRadius.medium,
    gap: isWeb ? 12 : PremiumTheme.spacing.sm,
    ...(isWeb && {
      transition: 'all 0.2s ease',
      cursor: 'pointer',
      backgroundColor: 'rgba(148, 163, 184, 0.08)',
    }),
  },
  footerIcon: {
    fontSize: isWeb ? 22 : 20,
  },
  footerLabel: {
    fontSize: isWeb ? 15 : 14,
    color: '#475569',
    fontWeight: '600',
  },
  mainContent: {
    flex: 1,
    overflow: 'hidden',
  },
});

export default DesktopLayout;

