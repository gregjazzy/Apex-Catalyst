// /components/CollapsibleSidebar.tsx
// Sidebar repliable pour les dashboards iPad

import React from 'react';
import { View, Text, TouchableOpacity, Animated, Image } from 'react-native';
import { useTranslation } from 'react-i18next';
import { ApexTheme2025 } from '../config/premiumTheme2025';
import { Home, Zap, Target, Trophy, Award, LogOut, Flame, Settings } from 'lucide-react-native';

interface CollapsibleSidebarProps {
  isCollapsed: boolean;
  onToggle: () => void;
  sidebarWidth: Animated.Value;
  userName: string;
  totalXP: number;
  streak: { currentStreak: number } | null;
  unseenBadgesCount: number;
  unseenSpeedDrillCount: number;
  onNavigateToSpeedDrills: () => void;
  onNavigateToDailyChallenge: () => void;
  onNavigateToLeaderboard: () => void;
  onNavigateToBadges: () => void;
  onNavigateToSettings: () => void;
  onLogout: () => void;
}

export const CollapsibleSidebar: React.FC<CollapsibleSidebarProps> = ({
  isCollapsed,
  onToggle,
  sidebarWidth,
  userName,
  totalXP,
  streak,
  unseenBadgesCount,
  unseenSpeedDrillCount,
  onNavigateToSpeedDrills,
  onNavigateToDailyChallenge,
  onNavigateToLeaderboard,
  onNavigateToBadges,
  onNavigateToSettings,
  onLogout,
}) => {
  const { t } = useTranslation();

  return (
    <Animated.View style={{
      width: sidebarWidth,
      backgroundColor: 'rgba(255, 255, 255, 0.98)',
      borderRightWidth: 1,
      borderRightColor: ApexTheme2025.colors.gray200,
      paddingVertical: 20,
      paddingHorizontal: isCollapsed ? 8 : 16,
      ...ApexTheme2025.shadows.md,
      position: 'relative',
    }}>
      {/* Poignée pour replier/déployer - au milieu de la bordure */}
      <TouchableOpacity
        onPress={onToggle}
        style={{
          position: 'absolute',
          top: '50%',
          right: -12,
          width: 24,
          height: 60,
          backgroundColor: '#F5F5F5', // Gris très clair (texture)
          borderWidth: 1,
          borderColor: '#D0D0D0', // Bordure grise pour la granularité
          borderTopRightRadius: 12,
          borderBottomRightRadius: 12,
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1000,
          ...ApexTheme2025.shadows.sm,
          transform: [{ translateY: -30 }], // Centrer verticalement
        }}
      >
        {/* 3 lignes horizontales grises pour indiquer la poignée */}
        <View style={{ gap: 4, alignItems: 'center' }}>
          <View style={{ width: 12, height: 2, backgroundColor: '#999', borderRadius: 1 }} />
          <View style={{ width: 12, height: 2, backgroundColor: '#999', borderRadius: 1 }} />
          <View style={{ width: 12, height: 2, backgroundColor: '#999', borderRadius: 1 }} />
        </View>
      </TouchableOpacity>

      {isCollapsed ? (
        // VERSION REPLIÉE : Icônes seulement
        <View style={{ flex: 1, alignItems: 'center', gap: 20, paddingTop: 40 }}>
          {/* Avatar mini */}
          <Image 
            source={require('../assets/explorer-mascot.png')}
            style={{
              width: 40,
              height: 40,
              resizeMode: 'contain',
            }}
          />
          
          {/* Divider */}
          <View style={{ width: 40, height: 1, backgroundColor: ApexTheme2025.colors.gray200 }} />
          
          {/* Tableau de Bord */}
          <View style={{ 
            padding: 10,
            backgroundColor: ApexTheme2025.colors.primary + '15',
            borderRadius: 8,
          }}>
            <Home size={24} color={ApexTheme2025.colors.primary} strokeWidth={2.5} />
          </View>
          
          {/* Speed Challenges */}
          <TouchableOpacity 
            onPress={onNavigateToSpeedDrills}
            style={{ padding: 10, position: 'relative' }}
          >
            <View style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              backgroundColor: 'rgba(255, 155, 66, 0.2)',
              borderWidth: 2,
              borderColor: 'rgba(255, 155, 66, 0.4)',
              justifyContent: 'center',
              alignItems: 'center',
              shadowColor: '#FF9B42',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.15,
              shadowRadius: 4,
              elevation: 2,
            }}>
              <Zap size={22} color="#FF9B42" strokeWidth={2.5} />
            </View>
          </TouchableOpacity>
          
          {/* Défi Quotidien */}
          <TouchableOpacity 
            onPress={onNavigateToDailyChallenge}
            style={{ padding: 10 }}
          >
            <View style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              backgroundColor: 'rgba(79, 70, 229, 0.05)',
              borderWidth: 2,
              borderColor: 'rgba(79, 70, 229, 0.15)',
              justifyContent: 'center',
              alignItems: 'center',
              shadowColor: '#4F46E5',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.15,
              shadowRadius: 4,
              elevation: 2,
            }}>
              <Target size={22} color="#4F46E5" strokeWidth={2.5} />
            </View>
          </TouchableOpacity>
          
          {/* Hall of Fame */}
          <TouchableOpacity 
            onPress={onNavigateToLeaderboard}
            style={{ padding: 10 }}
          >
            <View style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              backgroundColor: 'rgba(17, 153, 142, 0.05)',
              borderWidth: 2,
              borderColor: 'rgba(17, 153, 142, 0.15)',
              justifyContent: 'center',
              alignItems: 'center',
              shadowColor: '#11998E',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.15,
              shadowRadius: 4,
              elevation: 2,
            }}>
              <Trophy size={22} color="#11998E" strokeWidth={2.5} />
            </View>
          </TouchableOpacity>
          
          {/* Badges */}
          <TouchableOpacity 
            onPress={onNavigateToBadges}
            style={{ padding: 10, position: 'relative' }}
          >
            <View style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              backgroundColor: 'rgba(17, 153, 142, 0.05)',
              borderWidth: 2,
              borderColor: 'rgba(17, 153, 142, 0.15)',
              justifyContent: 'center',
              alignItems: 'center',
              shadowColor: '#11998E',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.15,
              shadowRadius: 4,
              elevation: 2,
            }}>
              <Award size={22} color="#11998E" strokeWidth={2.5} />
            </View>
            {unseenBadgesCount > 0 && (
              <View style={{
                position: 'absolute',
                top: 5,
                right: 5,
                width: 12,
                height: 12,
                borderRadius: 6,
                backgroundColor: '#EF4444',
              }}/>
            )}
          </TouchableOpacity>
          
          {/* Spacer pour pousser Paramètres et Déconnexion en bas */}
          <View style={{ flex: 1 }} />
          
          {/* Paramètres */}
          <TouchableOpacity 
            onPress={onNavigateToSettings}
            style={{ padding: 10 }}
          >
            <View style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              backgroundColor: 'rgba(107, 114, 128, 0.1)',
              borderWidth: 2,
              borderColor: 'rgba(107, 114, 128, 0.2)',
              justifyContent: 'center',
              alignItems: 'center',
            }}>
              <Settings size={22} color="#6B7280" strokeWidth={2.5} />
            </View>
          </TouchableOpacity>
          
          {/* Déconnexion en bas */}
          <TouchableOpacity 
            onPress={onLogout}
            style={{ padding: 10 }}
          >
            <LogOut size={24} color={ApexTheme2025.colors.gray500} strokeWidth={2.5} />
          </TouchableOpacity>
        </View>
      ) : (
        // VERSION DÉPLOYÉE : Tout le contenu
        <>
          {/* Header Sidebar avec Avatar */}
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 32,
            paddingBottom: 20,
            borderBottomWidth: 1,
            borderBottomColor: ApexTheme2025.colors.gray200,
          }}>
            <Image 
              source={require('../assets/explorer-mascot.png')}
              style={{
                width: 50,
                height: 50,
                resizeMode: 'contain',
                marginRight: 12,
              }}
            />
            <View style={{ flex: 1 }}>
              <Text style={{
                fontSize: 12,
                color: ApexTheme2025.colors.gray500,
                marginBottom: 2,
              }}>
                {t('dashboard.greeting')}
              </Text>
              <Text style={{
                fontSize: 16,
                fontWeight: '700',
                color: ApexTheme2025.colors.gray900,
              }} numberOfLines={1}>
                {userName}
              </Text>
            </View>
          </View>

          {/* Stats compactes en colonne */}
          <View style={{ marginBottom: 32, gap: 12 }}>
            {/* XP */}
            <View style={{
              backgroundColor: '#F59E0B' + '15',
              borderRadius: 12,
              padding: 12,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}>
              <Text style={{
                fontSize: 13,
                fontWeight: '600',
                color: ApexTheme2025.colors.gray700,
              }}>{t('dashboard.total_xp')}</Text>
              <Text style={{
                fontSize: 20,
                fontWeight: '800',
                color: '#F59E0B',
              }}>
                {totalXP}
              </Text>
            </View>

            {/* Streak */}
            {streak && streak.currentStreak > 0 && (
              <View style={{
                backgroundColor: '#F59E0B' + '15',
                borderRadius: 12,
                padding: 12,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <Flame size={18} color="#F59E0B" strokeWidth={2.5} fill="#F59E0B" />
                  <Text style={{
                    fontSize: 13,
                    fontWeight: '600',
                    color: ApexTheme2025.colors.gray700,
                  }}>{t('dashboard.streak')}</Text>
                </View>
                <Text style={{
                  fontSize: 20,
                  fontWeight: '800',
                  color: '#F59E0B',
                }}>
                  {streak.currentStreak}
                </Text>
              </View>
            )}
          </View>

          {/* Menu Items */}
          <View style={{ flex: 1, gap: 8 }}>
          {/* Tableau de Bord - Active */}
          <View style={{
            backgroundColor: '#3B82F6' + '15',
            borderRadius: 12,
            padding: 14,
            borderLeftWidth: 4,
            borderLeftColor: '#3B82F6',
            flexDirection: 'row',
            alignItems: 'center',
            gap: 12,
          }}>
            <Home size={20} color="#3B82F6" strokeWidth={2.5} />
            <Text style={{
              fontSize: 16,
              fontWeight: '700',
              color: '#3B82F6',
            }}>
              {t('mentor.dashboard')}
            </Text>
          </View>

            {/* Speed Challenges */}
            <TouchableOpacity
              onPress={onNavigateToSpeedDrills}
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.5)',
                borderRadius: 12,
                padding: 14,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <View style={{
                  width: 36,
                  height: 36,
                  borderRadius: 18,
                  backgroundColor: 'rgba(245, 158, 11, 0.2)',
                  borderWidth: 2,
                  borderColor: 'rgba(245, 158, 11, 0.4)',
                  justifyContent: 'center',
                  alignItems: 'center',
                  shadowColor: '#F59E0B',
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.12,
                shadowRadius: 3,
                elevation: 2,
              }}>
                <Zap size={20} color="#F59E0B" strokeWidth={2.5} />
              </View>
              <Text style={{
                fontSize: 16,
                fontWeight: '600',
                color: ApexTheme2025.colors.gray800,
              }}>
                {t('speed_drills.title')}
              </Text>
            </View>
          </TouchableOpacity>

          {/* Défi Quotidien */}
          <TouchableOpacity
            onPress={onNavigateToDailyChallenge}
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.5)',
              borderRadius: 12,
              padding: 14,
              flexDirection: 'row',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <View style={{
              width: 36,
              height: 36,
              borderRadius: 18,
              backgroundColor: 'rgba(79, 70, 229, 0.05)',
              borderWidth: 2,
              borderColor: 'rgba(79, 70, 229, 0.15)',
              justifyContent: 'center',
              alignItems: 'center',
              shadowColor: '#4F46E5',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.12,
              shadowRadius: 3,
              elevation: 2,
            }}>
              <Target size={20} color="#4F46E5" strokeWidth={2.5} />
            </View>
            <Text style={{
              fontSize: 16,
              fontWeight: '600',
              color: ApexTheme2025.colors.gray800,
            }}>
              {t('daily_challenge.title')}
            </Text>
          </TouchableOpacity>

            {/* Hall of Fame */}
            <TouchableOpacity
              onPress={onNavigateToLeaderboard}
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.5)',
                borderRadius: 12,
                padding: 14,
                flexDirection: 'row',
                alignItems: 'center',
                gap: 12,
              }}
            >
              <View style={{
                width: 36,
                height: 36,
                borderRadius: 18,
                backgroundColor: 'rgba(17, 153, 142, 0.05)',
                borderWidth: 2,
                borderColor: 'rgba(17, 153, 142, 0.15)',
                justifyContent: 'center',
                alignItems: 'center',
                shadowColor: '#11998E',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.12,
                shadowRadius: 3,
                elevation: 2,
              }}>
              <Trophy size={20} color="#11998E" strokeWidth={2.5} />
            </View>
            <Text style={{
              fontSize: 16,
              fontWeight: '600',
              color: ApexTheme2025.colors.gray800,
            }}>
              {t('dashboard.hall_of_fame')}
            </Text>
          </TouchableOpacity>

          {/* Mes Badges */}
          <TouchableOpacity
            onPress={onNavigateToBadges}
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.5)',
              borderRadius: 12,
              padding: 14,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <View style={{
                width: 36,
                height: 36,
                borderRadius: 18,
                backgroundColor: 'rgba(16, 185, 129, 0.05)',
                borderWidth: 2,
                borderColor: 'rgba(16, 185, 129, 0.15)',
                justifyContent: 'center',
                alignItems: 'center',
                shadowColor: '#10B981',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.12,
                shadowRadius: 3,
                elevation: 2,
              }}>
                <Award size={20} color="#10B981" strokeWidth={2.5} />
              </View>
              <Text style={{
                fontSize: 16,
                fontWeight: '600',
                color: ApexTheme2025.colors.gray800,
              }}>
                {t('dashboard.my_badges')}
              </Text>
            </View>
              {unseenBadgesCount > 0 && (
                <View style={{
                  width: 20,
                  height: 20,
                  borderRadius: 10,
                  backgroundColor: '#EF4444',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                  <Text style={{ fontSize: 10, color: '#fff', fontWeight: 'bold' }}>
                    {unseenBadgesCount}
                  </Text>
                </View>
              )}
            </TouchableOpacity>

            {/* Paramètres */}
            <TouchableOpacity
              onPress={onNavigateToSettings}
              style={{
                backgroundColor: 'rgba(107, 114, 128, 0.08)',
                borderRadius: 12,
                padding: 14,
                flexDirection: 'row',
                alignItems: 'center',
                gap: 12,
                marginTop: 'auto',
              }}
            >
              <View style={{
                width: 36,
                height: 36,
                borderRadius: 18,
                backgroundColor: 'rgba(107, 114, 128, 0.1)',
                borderWidth: 2,
                borderColor: 'rgba(107, 114, 128, 0.2)',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
                <Settings size={20} color="#6B7280" strokeWidth={2.5} />
              </View>
              <Text style={{
                fontSize: 16,
                fontWeight: '600',
                color: '#6B7280',
              }}>
                {t('settings.title')}
              </Text>
            </TouchableOpacity>

            {/* Déconnexion */}
            <TouchableOpacity
              onPress={onLogout}
              style={{
                backgroundColor: 'rgba(156, 163, 175, 0.1)',
                borderRadius: 12,
                padding: 14,
                flexDirection: 'row',
                alignItems: 'center',
                gap: 12,
              }}
            >
              <LogOut size={20} color="#6B7280" strokeWidth={2.5} />
            <Text style={{
              fontSize: 16,
              fontWeight: '600',
              color: '#6B7280',
            }}>
              {t('global.logout')}
            </Text>
          </TouchableOpacity>
          </View>
        </>
      )}
    </Animated.View>
  );
};

