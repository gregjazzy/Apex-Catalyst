// /screens/MentorDashboardScreen.tsx

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { View, Text, Button, StyleSheet, Platform, Dimensions, FlatList, ActivityIndicator, Alert, TouchableOpacity, ScrollView, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';
import { useTranslation } from 'react-i18next';
import { useFocusEffect } from '@react-navigation/native';
import { useAuth } from '../hooks/useAuth';
import { useResponsive } from '../hooks/useResponsive';
import { DiscussionModal } from '../components/DiscussionModal';
import { ExplorerCreationModal } from '../components/ExplorerCreationModal';
import { MentorEvaluationModal } from '../components/MentorEvaluationModal';
import { DailyChallengeViewModal } from '../components/DailyChallengeViewModal';
import { fetchMentorExplorers, ExplorerProfile, fetchExplorerProgress, ExplorerProgressItem, fetchAllExplorerSpeedDrillStats, SpeedDrillStats, hasParentCompletedQuestionnaire, fetchExplorerRecentChallenges, ExplorerDailyChallenge, unlinkExplorer, deleteExplorer } from '../services/dataService';
import PremiumTheme from '../config/premiumTheme';

const { width } = Dimensions.get('window');
const isWeb = Platform.OS === 'web';
const MAX_WIDTH = 900;

// Interface pour les Explorateurs enrichis
interface ExplorerProfileWithProgress extends ExplorerProfile {
    progress: ExplorerProgressItem[];
    loadingProgress: boolean;
    hasParentQuestionnaire?: boolean;
    recentChallenges?: ExplorerDailyChallenge[];
    loadingChallenges?: boolean;
}

const MentorDashboardScreen: React.FC<NativeStackScreenProps<any, 'Mentor'>> = ({ navigation, route }) => {
  const { t, i18n } = useTranslation();
  const { user, logout } = useAuth();
  const { isTablet, isDesktop } = useResponsive();
  const { width: screenWidth, height: screenHeight } = useWindowDimensions();
  const isLargeScreen = isTablet || isDesktop;
  const isIPadPortrait = (isTablet || screenWidth >= 768) && screenHeight > screenWidth;
  const isIPadLandscape = (isTablet || screenWidth >= 1024) && screenWidth > screenHeight;
  // Pour le mentor dashboard, on utilise le layout avec sidebar uniquement en paysage
  const showSidebarLayout = isLargeScreen && !isIPadPortrait;
  const [explorersWithProgress, setExplorersWithProgress] = useState<ExplorerProfileWithProgress[]>([]);
  const [loading, setLoading] = useState(true);
  const [isCreationModalVisible, setIsCreationModalVisible] = useState(false);
  
  const [speedDrillStats, setSpeedDrillStats] = useState<Record<string, SpeedDrillStats>>({});
  
  // Nouvel état pour l'explorateur sélectionné (liste → détails sur mobile)
  const [selectedExplorerId, setSelectedExplorerId] = useState<string | null>(null);
  
  // États pour le Modal de Discussion
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [currentDiscussionQuestions, setCurrentDiscussionQuestions] = useState<string[]>([]);
  const [currentDefiId, setCurrentDefiId] = useState('');

  // États pour le Modal d'Évaluation
  const [isEvaluationModalVisible, setIsEvaluationModalVisible] = useState(false);
  const [currentProgressItem, setCurrentProgressItem] = useState<ExplorerProgressItem | null>(null);
  const [currentDefiTitle, setCurrentDefiTitle] = useState('');
  const [currentDefiContent, setCurrentDefiContent] = useState<any>(null);

  // États pour le Modal de Défi Quotidien
  const [isDailyChallengeModalVisible, setIsDailyChallengeModalVisible] = useState(false);
  const [selectedDailyChallenge, setSelectedDailyChallenge] = useState<ExplorerDailyChallenge | null>(null);

  // Obtenir l'explorateur sélectionné (défini tôt pour être utilisé dans useEffect)
  const selectedExplorer = useMemo(() => {
    if (!selectedExplorerId) return null;
    return explorersWithProgress.find(exp => exp.explorer_uuid === selectedExplorerId) || null;
  }, [selectedExplorerId, explorersWithProgress]);

  const handleExplorerCreated = () => {
    loadExplorers();
  };

  // Fonction pour charger la progression pour TOUS les explorateurs
  const loadAllExplorerProgress = useCallback(async (initialExplorers: ExplorerProfile[]) => {
    const explorersWithLoading: ExplorerProfileWithProgress[] = initialExplorers.map(exp => ({
      ...exp,
      progress: [],
      loadingProgress: true,
      hasParentQuestionnaire: false,
      recentChallenges: [],
      loadingChallenges: true,
    }));
    setExplorersWithProgress(explorersWithLoading);

    const newExplorersData: ExplorerProfileWithProgress[] = await Promise.all(
      initialExplorers.map(async (explorer) => {
        const progress = await fetchExplorerProgress(explorer.explorer_uuid);
        const hasQuestionnaire = await hasParentCompletedQuestionnaire(explorer.explorer_uuid);
        const recentChallenges = await fetchExplorerRecentChallenges(explorer.explorer_uuid);
        
        const xpTotal = progress.reduce((sum, item) => sum + item.xpEarned, 0);

        return {
          ...explorer,
          progress: progress,
          xp_total: xpTotal,
          loadingProgress: false,
          hasParentQuestionnaire: hasQuestionnaire,
          recentChallenges: recentChallenges,
          loadingChallenges: false,
        };
      })
    );
    
    setExplorersWithProgress(newExplorersData);
  }, []);

  // Chargement des explorateurs liés
  const loadExplorers = useCallback(async () => {
    if (!user || user.role !== 'mentor') return;
    setLoading(true);
    try {
      const fetchedExplorers = await fetchMentorExplorers(user.id);
      if (fetchedExplorers.length > 0) {
        await loadAllExplorerProgress(fetchedExplorers);
        
        // NOUVEAU : Charger les stats Speed Drill
        const stats = await fetchAllExplorerSpeedDrillStats(user.id);
        setSpeedDrillStats(stats);
      } else {
        setExplorersWithProgress([]);
      }
    } catch (error) {
      console.error("Erreur de chargement des Explorateurs:", error);
      Alert.alert(t('dashboard.load_error') || "Erreur", "Problème de chargement des données.");
    } finally {
      setLoading(false);
    }
  }, [user, t, loadAllExplorerProgress]);

  useEffect(() => {
    if (user) {
      loadExplorers();
    }
  }, [user, loadExplorers]);

  // Recharger les données UNIQUEMENT si shouldRefresh est true
  useFocusEffect(
    useCallback(() => {
      if (user && route.params?.shouldRefresh) {
        console.log('🔄 Rechargement des données (shouldRefresh=true)');
        loadExplorers();
        // Reset le flag après rechargement
        navigation.setParams({ shouldRefresh: undefined });
      }
    }, [user, loadExplorers, route.params?.shouldRefresh, navigation])
  );
  
  // Écouter les retours depuis AdvancedSettings
  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      // Si on revient avec shouldRefresh, on a déjà rechargé via useFocusEffect
      if (!route.params?.shouldRefresh) {
        console.log('↩️ Retour sans rechargement');
      }
    });
    
    return unsubscribe;
  }, [navigation, route.params]);

  // Forcer le re-render quand la langue change
  useEffect(() => {
  }, [i18n.language]);

  // Gérer le header selon l'état sélectionné (mobile uniquement)
  useEffect(() => {
    if (showSidebarLayout) return; // Pas de header sur iPad paysage
    
    if (selectedExplorerId && selectedExplorer) {
      // Header pour page de détails explorateur
      navigation.setOptions({
        headerShown: true,
        headerTitle: '',
        headerBackVisible: false,
        headerTransparent: false,
        headerStyle: {
          backgroundColor: isIPadPortrait ? '#F8FAFC' : '#FFFFFF',
        },
        headerLeft: () => (
          <TouchableOpacity 
            onPress={handleBackToList}
            style={{ 
              marginLeft: 4,
              paddingHorizontal: 8,
              paddingVertical: 8,
              backgroundColor: 'transparent',
            }}
            activeOpacity={0.6}
          >
            <Text style={{ fontSize: 44, color: '#000000', fontWeight: '400', marginTop: -17 }}>‹</Text>
          </TouchableOpacity>
        ),
        // En iPad portrait, le bouton Personnaliser est dans le contenu, pas dans le header
        headerRight: isIPadPortrait ? undefined : () => (
          <TouchableOpacity
            style={{
              marginRight: 16,
              backgroundColor: '#6366F1',
              paddingHorizontal: 16,
              paddingVertical: 10,
              borderRadius: 12,
              shadowColor: '#6366F1',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.2,
              shadowRadius: 4,
            }}
            onPress={() => {
              navigation.navigate('AdvancedSettings', {
                explorerId: selectedExplorer.explorer_uuid,
                explorerName: selectedExplorer.name,
                hasQuestionnaire: selectedExplorer.hasParentQuestionnaire,
              });
            }}
          >
            <Text style={{ fontSize: 13, fontWeight: '700', color: '#FFFFFF' }}>
              ✨ {t('mentor.customize')}
            </Text>
          </TouchableOpacity>
        ),
      });
    } else {
      // Header pour page liste (dashboard principal)
      navigation.setOptions({
        headerShown: true,
        headerTitle: '',
        headerBackVisible: false,
        headerLeft: undefined,
        headerRight: () => (
          <TouchableOpacity
            onPress={logout}
            style={{
              marginRight: 0,
              paddingRight: 4,
            }}
            activeOpacity={0.7}
          >
            <Text style={{ fontSize: 14, fontWeight: '600', color: '#000000' }}>
              Déconnexion
            </Text>
          </TouchableOpacity>
        ),
      });
    }
  }, [selectedExplorerId, selectedExplorer, navigation, t, showSidebarLayout, isIPadPortrait]);

  // Calculer le nombre total de soumissions en attente
  const totalPendingCount = useMemo(() => {
    return explorersWithProgress.reduce((total, explorer) => {
      const pending = explorer.progress.filter(p => p.evaluationStatus === 'SOUMIS').length;
      return total + pending;
    }, 0);
  }, [explorersWithProgress]);
  
  // NOUVEAU : Calcul des KPIs globaux (AVANT le if loading pour respecter les règles des hooks)
  const totalXP = useMemo(() => {
    return explorersWithProgress.reduce((sum, exp) => sum + (exp.xp_total || 0), 0);
  }, [explorersWithProgress]);
  
  const totalExplorers = explorersWithProgress.length;
  
  const avgAccuracy = useMemo(() => {
    const allStats = Object.values(speedDrillStats);
    if (allStats.length === 0) return 0;
    const totalAcc = allStats.reduce((sum, stat) => sum + (stat.avgAccuracy || 0), 0);
    return Math.round(totalAcc / allStats.length);
  }, [speedDrillStats]);
  
  const completedChallenges = useMemo(() => {
    return explorersWithProgress.reduce((sum, exp) => {
      return sum + exp.progress.filter(p => p.evaluationStatus === 'VALIDE').length;
    }, 0);
  }, [explorersWithProgress]);

  // Revenir à la liste (mobile)
  const handleBackToList = () => {
    setSelectedExplorerId(null);
  };

  // Ouvre le Modal de Discussion
  const handleOpenDiscussion = (item: ExplorerProgressItem) => {
    const key = `${item.moduleId.toLowerCase()}_${item.defiId}`;
    const questions = t(`mentor.discussion.${key}`, { returnObjects: true }) as string[];
    
    if (questions && questions.length > 0) {
      setCurrentDiscussionQuestions(questions);
      const formattedDefiId = `${item.moduleId.toUpperCase()}/${item.defiId.toUpperCase().replace('DEFI', 'D')}`;
      setCurrentDefiId(formattedDefiId);
      setIsModalVisible(true);
    } else {
      Alert.alert(t('mentor.info_titre'), t('mentor.info_no_guide'));
    }
  };

  // Ouvre le Modal d'Évaluation
  const handleOpenEvaluation = (item: ExplorerProgressItem) => {
    // Charger le contenu pédagogique du défi depuis i18n
    const defiKey = `${item.moduleId.toLowerCase()}.${item.defiId}`;
    const content = t(defiKey, { returnObjects: true }) as any;
    
    setCurrentDefiContent(content);
    setCurrentProgressItem(item);
    const defiTitle = `${item.moduleId.toUpperCase()}/${item.defiId.toUpperCase().replace('DEFI', 'D')}`;
    setCurrentDefiTitle(defiTitle);
    setIsEvaluationModalVisible(true);
  };

  // Ferme le Modal d'Évaluation et rafraîchit si nécessaire
  const handleCloseEvaluation = (shouldRefresh?: boolean) => {
    setIsEvaluationModalVisible(false);
    setCurrentProgressItem(null);
    // Le modal est dans le même écran, donc on recharge immédiatement si nécessaire
    if (shouldRefresh) {
      console.log('🔄 Rechargement après évaluation dans le modal');
      loadExplorers();
    }
  };

  // Rendu d'un item de la liste d'explorateurs (mobile)
  const renderExplorerListItemMobile = (explorer: ExplorerProfileWithProgress) => {
    const pendingCount = explorer.progress.filter(p => p.evaluationStatus === 'SOUMIS').length;

    return (
      <TouchableOpacity
        key={explorer.explorer_uuid}
        style={styles.mobileExplorerItem}
        onPress={() => setSelectedExplorerId(explorer.explorer_uuid)}
        activeOpacity={0.7}
      >
        <View style={styles.mobileExplorerItemHeader}>
          <Text style={styles.mobileExplorerName}>{explorer.name}</Text>
          {pendingCount > 0 && (
            <View style={styles.pendingBadgeSmall}>
              <Text style={styles.pendingBadgeSmallText}>{pendingCount}</Text>
            </View>
          )}
        </View>
        <Text style={styles.mobileExplorerXP}>{explorer.xp_total} XP • PIN: {explorer.pin_code}</Text>
      </TouchableOpacity>
    );
  };

  // Rendu des détails pour l'explorateur sélectionné (mobile - plein écran)
  const renderMobileExplorerDetails = () => {
    if (!selectedExplorer) return null;

    const pendingCount = selectedExplorer.progress.filter(p => p.evaluationStatus === 'SOUMIS').length;

    return (
      <ScrollView style={styles.mobileDetailsContainer} showsVerticalScrollIndicator={false}>
        {/* Carte En-tête avec stats intégrées */}
        <View style={styles.mobileDetailCard}>
          <View style={styles.mobileDetailHeader}>
            <Text style={styles.mobileDetailExplorerName}>{selectedExplorer.name}</Text>
            {pendingCount > 0 && (
              <View style={styles.mobileDetailUrgentBadge}>
                <Text style={styles.mobileDetailUrgentBadgeText}>⚠️ {pendingCount}</Text>
              </View>
            )}
          </View>
          
          <View style={styles.mobileDetailQuickStats}>
            <View style={styles.mobileDetailQuickStat}>
              <Text style={styles.mobileDetailQuickStatLabel}>{t('mentor.pin_short')}</Text>
              <Text style={styles.mobileDetailQuickStatValue}>{selectedExplorer.pin_code}</Text>
            </View>
            <View style={styles.mobileDetailQuickStat}>
              <Text style={styles.mobileDetailQuickStatLabel}>{t('mentor.xp_short')}</Text>
              <Text style={[styles.mobileDetailQuickStatValue, { color: '#F59E0B' }]}>
                {selectedExplorer.xp_total}
              </Text>
            </View>
            <View style={styles.mobileDetailQuickStat}>
              <Text style={styles.mobileDetailQuickStatLabel}>{t('mentor.completed_short')}</Text>
              <Text style={[styles.mobileDetailQuickStatValue, { color: '#3B82F6' }]}>
                {selectedExplorer.progress.length}
              </Text>
            </View>
            <View style={styles.mobileDetailQuickStat}>
              <Text style={styles.mobileDetailQuickStatLabel}>{t('mentor.validated_short')}</Text>
              <Text style={[styles.mobileDetailQuickStatValue, { color: '#10B981' }]}>
                {selectedExplorer.progress.filter(p => p.evaluationStatus === 'VALIDE' || p.evaluationStatus === 'COMPLETION_IMMEDIATE').length}
              </Text>
            </View>
          </View>
        </View>

        {/* Carte Défis Quotidiens */}
        <View style={styles.mobileDetailCard}>
          <Text style={styles.mobileDetailCardTitle}>📅 {t('mentor.recent_challenges')}</Text>
          {selectedExplorer.loadingChallenges ? (
            <ActivityIndicator size="small" color="#F59E0B" style={{ marginVertical: 20 }} />
          ) : selectedExplorer.recentChallenges && selectedExplorer.recentChallenges.length > 0 ? (
            selectedExplorer.recentChallenges.map((challenge, index) => (
              <TouchableOpacity 
                key={challenge.id} 
                style={styles.mobileChallengeCard}
                onPress={() => {
                  console.log('🔍 Défi cliqué (Mobile):', challenge);
                  setSelectedDailyChallenge(challenge);
                  setIsDailyChallengeModalVisible(true);
                }}
                activeOpacity={0.7}
              >
                <View style={styles.mobileChallengeCardHeader}>
                  <Text style={styles.mobileChallengeCardTitle}>
                    {index === 0 ? '🔄 ' : '✅ '}
                    {challenge.title}
                  </Text>
                  <View style={[
                    styles.mobileChallengeCardBadge,
                    { backgroundColor: challenge.status === 'completed' ? '#D1FAE5' : '#FEF3C7' }
                  ]}>
                    <Text style={[
                      styles.mobileChallengeCardBadgeText,
                      { color: challenge.status === 'completed' ? '#10B981' : '#F59E0B' }
                    ]}>
                      {challenge.status === 'completed' ? t('mentor.status_completed') : t('mentor.status_in_progress')}
                    </Text>
                  </View>
                </View>
                <Text style={styles.mobileChallengeCardDate}>
                  {new Date(challenge.challenge_date).toLocaleDateString('fr-FR', {
                    day: 'numeric',
                    month: 'short'
                  })}
                </Text>
                {challenge.status === 'completed' && challenge.completed_at && (
                  <Text style={styles.mobileChallengeCardCompleted}>
                    +{challenge.xp_earned} XP
                  </Text>
                )}
                <Text style={styles.mobileChallengeViewDetails}>👁️ {t('mentor.view_content')}</Text>
              </TouchableOpacity>
            ))
          ) : (
            <Text style={styles.mobileDetailCardEmpty}>Aucun défi quotidien</Text>
          )}
        </View>

        {/* Carte Progrès Récents */}
        <View style={styles.mobileDetailCard}>
          <Text style={styles.mobileDetailCardTitle}>📚 {t('mentor.recent_progress')}</Text>
          {selectedExplorer.loadingProgress ? (
            <ActivityIndicator size="small" color="#3B82F6" style={{ marginVertical: 20 }} />
          ) : selectedExplorer.progress.length > 0 ? (
            (() => {
              // Filtrer : SOUMIS, RÉVISION et les 3 derniers VALIDÉS
              const pending = selectedExplorer.progress.filter(p => 
                p.evaluationStatus === 'SOUMIS' || p.evaluationStatus === 'REVISION_DEMANDEE'
              );
              const validated = selectedExplorer.progress.filter(p => 
                p.evaluationStatus === 'VALIDE' || p.evaluationStatus === 'COMPLETION_IMMEDIATE'
              ).slice(0, 3);
              
              // TRI : "À ÉVALUER" en premier (SOUMIS), puis RÉVISION, puis VALIDÉS
              const sortedPending = pending.sort((a, b) => {
                if (a.evaluationStatus === 'SOUMIS' && b.evaluationStatus !== 'SOUMIS') return -1;
                if (a.evaluationStatus !== 'SOUMIS' && b.evaluationStatus === 'SOUMIS') return 1;
                return new Date(a.completedAt).getTime() - new Date(b.completedAt).getTime(); // Plus ancien en premier
              });
              
              const filteredProgress = [...sortedPending, ...validated];
              
              // Fonction pour calculer "il y a X jours"
              const getDaysAgo = (date: string) => {
                const days = Math.floor((Date.now() - new Date(date).getTime()) / (1000 * 60 * 60 * 24));
                if (days === 0) return "Aujourd'hui";
                if (days === 1) return "Il y a 1 jour";
                return `Il y a ${days} jours`;
              };
              
              return filteredProgress.map((progress) => {
              const statusColor =
                progress.evaluationStatus === 'SOUMIS'
                  ? '#F59E0B'
                  : (progress.evaluationStatus === 'VALIDE' || progress.evaluationStatus === 'COMPLETION_IMMEDIATE')
                  ? '#10B981'
                  : '#3B82F6';

              return (
                <View 
                  key={progress.id} 
                  style={[
                    styles.mobileProgressCard,
                    progress.evaluationStatus === 'SOUMIS' && styles.mobileProgressCardUrgent
                  ]}
                >
                  <View style={styles.mobileProgressCardHeader}>
                    <Text style={styles.mobileProgressCardTitle}>
                      {progress.moduleId.toUpperCase()}/{progress.defiId.toUpperCase().replace('DEFI', 'D')}
                    </Text>
                    {progress.evaluationStatus && (
                      <View style={[styles.mobileProgressCardBadge, { backgroundColor: statusColor }]}>
                        <Text style={styles.mobileProgressCardBadgeText}>
                          {progress.evaluationStatus === 'SOUMIS'
                            ? t('mentor.status_submitted')
                            : progress.evaluationStatus === 'VALIDE'
                            ? t('mentor.status_validated')
                            : progress.evaluationStatus === 'COMPLETION_IMMEDIATE'
                            ? t('mentor.status_validated')
                            : progress.evaluationStatus === 'REVISION_DEMANDEE'
                            ? t('mentor.status_revision')
                            : t('mentor.status_unknown')}
                        </Text>
                      </View>
                    )}
                  </View>
                  <View style={styles.mobileProgressCardDateRow}>
                    <Text style={styles.mobileProgressCardDate}>
                      {new Date(progress.completedAt).toLocaleDateString('fr-FR')}
                    </Text>
                    {(progress.evaluationStatus === 'SOUMIS' || progress.evaluationStatus === 'REVISION_DEMANDEE') && (
                      <Text style={styles.mobileProgressCardDaysAgo}>
                        {getDaysAgo(progress.completedAt)}
                      </Text>
                    )}
                  </View>
                  <TouchableOpacity
                    style={[
                      styles.mobileProgressCardButton,
                      { backgroundColor: progress.evaluationStatus === 'SOUMIS' ? '#FEF3C7' : progress.evaluationStatus === 'REVISION_DEMANDEE' ? '#FFF4E6' : '#EBF5FF' }
                    ]}
                    onPress={() => {
                      console.log('📝 Bouton Évaluer cliqué (Mobile détails) pour:', progress.moduleId + '/' + progress.defiId);
                      handleOpenEvaluation(progress);
                    }}
                  >
                    <Text style={[
                      styles.mobileProgressCardButtonText,
                      { color: progress.evaluationStatus === 'SOUMIS' ? '#F59E0B' : progress.evaluationStatus === 'REVISION_DEMANDEE' ? '#F97316' : '#3B82F6' }
                    ]}>
                      📝 {progress.evaluationStatus === 'SOUMIS' ? t('mentor.evaluate_button') : progress.evaluationStatus === 'REVISION_DEMANDEE' ? t('mentor.view_revision_button') : t('mentor.view_response_button')}
                    </Text>
                  </TouchableOpacity>
                </View>
              );
            });
          })()
          ) : (
            <Text style={styles.mobileDetailCardEmpty}>Aucun progrès récent</Text>
          )}
        </View>
      </ScrollView>
    );
  };
    
  // Ancien rendu - CONSERVÉ pour compatibilité
  const renderExplorerItem = ({ item }: { item: ExplorerProfileWithProgress }) => {
    // Calculer le nombre de soumissions en attente pour cet explorateur
    const pendingCount = item.progress.filter(p => p.evaluationStatus === 'SOUMIS').length;
    const statusText = pendingCount > 0 
      ? `${pendingCount} soumission${pendingCount > 1 ? 's' : ''} en attente`
      : "Progression à jour";
    const statusColor = pendingCount > 0 ? '#F59E0B' : '#6B7280';

    return (
      <View style={styles.explorerCard}>
        <View style={styles.explorerHeader}>
          <Text style={styles.explorerName}>{item.name}</Text>
          <View style={styles.headerRight}>
            <Text style={styles.xpTotal}>XP Total: {item.xp_total}</Text>
            <View style={[styles.statusBadge, { backgroundColor: pendingCount > 0 ? '#FEF3C7' : '#F3F4F6' }]}>
              <Text style={[styles.statusText, { color: statusColor }]}>{statusText}</Text>
            </View>
          </View>
        </View>
        <Text style={styles.explorerID}>{t('mentor.explorer_login_id') || "PIN"}: {item.pin_code}</Text>
        
        <TouchableOpacity 
          style={[
            styles.personalizeBadge,
            isIPadPortrait && {
              backgroundColor: '#4F46E5',
              paddingVertical: 16,
              paddingHorizontal: 24,
              marginTop: 16,
              borderRadius: 16,
              borderWidth: 0,
              flexDirection: 'row',
              justifyContent: 'center',
              alignItems: 'center',
              gap: 10,
              shadowColor: '#4F46E5',
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.3,
              shadowRadius: 8,
              elevation: 6,
            }
          ]}
          onPress={() => {
            navigation.navigate('AdvancedSettings', {
              explorerId: item.explorer_uuid,
              explorerName: item.name,
              hasQuestionnaire: item.hasParentQuestionnaire,
            });
          }}
        >
          {isIPadPortrait && <Ionicons name="sparkles" size={22} color="#FFFFFF" />}
          <Text style={[
            styles.personalizeBadgeText,
            isIPadPortrait && {
              fontSize: 17,
              fontFamily: 'PlusJakartaSans_700Bold',
              color: '#FFFFFF',
            }
          ]}>
            {isIPadPortrait ? t('mentor.customize') : `✨ ${t('mentor.customize')}`}
          </Text>
        </TouchableOpacity>
        
        {/* Section Défis Quotidiens */}
        <Text style={styles.progressSectionTitle}>📅 {t('mentor.recent_challenges') || "Défis quotidiens"}</Text>
        
        {item.loadingChallenges ? (
          <ActivityIndicator size="small" color="#F59E0B" style={{ marginTop: 10 }} />
        ) : item.recentChallenges && item.recentChallenges.length > 0 ? (
          <View style={styles.challengesContainer}>
            {item.recentChallenges.map((challenge, index) => (
              <TouchableOpacity 
                key={challenge.id} 
                style={styles.challengeItem}
                onPress={() => {
                  console.log('🔍 Défi cliqué:', challenge);
                  setSelectedDailyChallenge(challenge);
                  setIsDailyChallengeModalVisible(true);
                }}
                activeOpacity={0.7}
              >
                <View style={styles.challengeHeader}>
                  <Text style={styles.challengeTitle}>
                    {index === 0 ? '🔄 ' : '✅ '}
                    {challenge.title}
                  </Text>
                  <View style={[
                    styles.challengeStatusBadge, 
                    { backgroundColor: challenge.status === 'completed' ? '#D1FAE5' : '#FEF3C7' }
                  ]}>
                    <Text style={[
                      styles.challengeStatusText,
                      { color: challenge.status === 'completed' ? '#10B981' : '#F59E0B' }
                    ]}>
                      {challenge.status === 'completed' ? t('mentor.challenge_completed') || 'Complété' : t('mentor.challenge_in_progress') || 'En cours'}
                    </Text>
                  </View>
                </View>
                <Text style={styles.challengeDate}>
                  📅 {new Date(challenge.challenge_date).toLocaleDateString(i18n.language === 'en' ? 'en-US' : 'fr-FR', { 
                    weekday: 'long', 
                    day: 'numeric', 
                    month: 'long' 
                  })}
                </Text>
                {challenge.status === 'completed' && challenge.completed_at && (
                  <Text style={styles.challengeCompletedAt}>
                    ✨ {t('mentor.completed_on') || 'Complété le'} {new Date(challenge.completed_at).toLocaleDateString(i18n.language === 'en' ? 'en-US' : 'fr-FR')} | +{challenge.xp_earned} XP
                  </Text>
                )}
                <Text style={styles.challengeDescription} numberOfLines={2}>
                  {challenge.description}
                </Text>
                <Text style={styles.viewDetailsText}>👁️ {t('mentor.view_full_content')}</Text>
              </TouchableOpacity>
            ))}
          </View>
        ) : (
          <Text style={styles.emptyProgressText}>{t('mentor.no_challenges') || "Aucun défi quotidien"}</Text>
        )}
        
        <Text style={styles.progressSectionTitle}>{t('mentor.recent_progress') || "Progrès récents"}</Text>
        
        {item.loadingProgress ? (
          <ActivityIndicator size="small" color="#3B82F6" style={{ marginTop: 10 }} />
        ) : (
          <FlatList
            data={(() => {
              // Filtrer : SOUMIS, RÉVISION et les 3 derniers VALIDÉS
              const pending = item.progress.filter(p => 
                p.evaluationStatus === 'SOUMIS' || p.evaluationStatus === 'REVISION_DEMANDEE'
              );
              const validated = item.progress.filter(p => 
                p.evaluationStatus === 'VALIDE' || p.evaluationStatus === 'COMPLETION_IMMEDIATE'
              ).slice(0, 3);
              
              return [...pending, ...validated];
            })()}
            keyExtractor={(p) => p.id.toString()}
            renderItem={({ item: progress }) => {
              const discussionKey = `${progress.moduleId.toLowerCase()}_${progress.defiId}`;
              const hasDiscussionGuide = t(`mentor.discussion.${discussionKey}`, { returnObjects: true }) instanceof Array;
              
              // Déterminer la couleur selon le statut
              const statusColor = progress.evaluationStatus === 'SOUMIS' 
                ? '#F59E0B' 
                : (progress.evaluationStatus === 'VALIDE' || progress.evaluationStatus === 'COMPLETION_IMMEDIATE')
                ? '#10B981' 
                : '#3B82F6';

              return (
                <View style={styles.progressItem}>
                  <View style={{ flex: 1 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
                      <Text style={styles.progressTitle}>
                        {progress.moduleId.toUpperCase()}/{progress.defiId.toUpperCase().replace('DEFI', 'D')}
                      </Text>
                      {progress.evaluationStatus && (
                        <View style={[styles.statusPill, { backgroundColor: statusColor }]}>
                          <Text style={styles.statusPillText}>
                            {progress.evaluationStatus === 'SOUMIS' ? t('mentor.status_submitted') : 
                             progress.evaluationStatus === 'VALIDE' ? t('mentor.status_validated') : 
                             progress.evaluationStatus === 'COMPLETION_IMMEDIATE' ? t('mentor.status_validated') :
                             progress.evaluationStatus === 'REVISION_DEMANDEE' ? t('mentor.status_revision') : 
                             progress.evaluationStatus ? progress.evaluationStatus : t('mentor.status_unknown')}
                          </Text>
                        </View>
                      )}
                    </View>
                    <Text style={styles.progressDate}>
                      {t('mentor.completed_on')} : {new Date(progress.completedAt).toLocaleDateString()}
                    </Text>
                    {progress.attemptCount && progress.attemptCount > 1 && (
                      <Text style={styles.attemptCount}>Tentative #{progress.attemptCount}</Text>
                    )}
                  </View>
                  
                  <View style={styles.buttonGroup}>
                    <Button
                      title={progress.evaluationStatus === 'SOUMIS' ? t('mentor.evaluate_button') : progress.evaluationStatus === 'REVISION_DEMANDEE' ? t('mentor.view_revision_button') : t('mentor.view_response_button')}
                      onPress={() => {
                        console.log('📝 Bouton Évaluer cliqué (Mobile) pour:', progress.moduleId + '/' + progress.defiId);
                        handleOpenEvaluation(progress);
                      }}
                      color={progress.evaluationStatus === 'SOUMIS' ? "#F59E0B" : progress.evaluationStatus === 'REVISION_DEMANDEE' ? "#F97316" : "#3B82F6"}
                    />
                    {hasDiscussionGuide && (
                      <Button
                        title={t('mentor.button_discussion')}
                        onPress={() => handleOpenDiscussion(progress)}
                        color="#10B981"
                      />
                    )}
                  </View>
                </View>
              );
            }}
            ListEmptyComponent={<Text style={styles.emptyProgressText}>{t('mentor.no_progress')}</Text>}
          />
        )}
      </View>
    );
  };

  if (loading) { 
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={PremiumTheme.colors.primary} />
        <Text style={styles.loadingText}>{t('global.loading')}</Text>
      </View>
    );
  }

  const mentorName = user?.user_metadata?.name || 'Mentor Apex';
  
  // Fonction pour changer la langue
  const handleLanguageToggle = () => {
    const newLang = i18n.language === 'fr' ? 'en' : 'fr';
    i18n.changeLanguage(newLang);
  };
  
  // Composant Header pour le FlatList (KPIs + Tabs)
  const renderExplorerCardIpad = (explorer: ExplorerProfileWithProgress) => {
    // Récupérer les items en attente (Tableau)
    const pendingItems = explorer.progress.filter(p => p.evaluationStatus === 'SOUMIS');
    const pendingCount = pendingItems.length;

    const validatedCount = explorer.progress.filter(p => 
      p.evaluationStatus === 'VALIDE' || p.evaluationStatus === 'COMPLETION_IMMEDIATE'
    ).length;
    const totalProgress = explorer.progress.length;
    
    // Calcul de la dernière activité
    const getLastActivity = () => {
      if (!explorer.progress || explorer.progress.length === 0) {
        return { text: t('mentor.new_explorer'), color: '#3B82F6', timeAgo: t('mentor.new_explorer'), icon: '●' };
      }
      const lastDate = new Date(Math.max(...explorer.progress.map(p => new Date(p.completedAt).getTime())));
      const hours = Math.floor((Date.now() - lastDate.getTime()) / (1000 * 60 * 60));
      
      if (hours < 1) return { text: t('mentor.active_now'), color: '#10B981', timeAgo: t('mentor.active_now'), icon: '●' };
      if (hours === 1) return { text: t('mentor.active_recently'), color: '#10B981', timeAgo: i18n.language === 'fr' ? "Il y a 1h" : "1h ago", icon: '●' };
      if (hours < 24) return { text: t('mentor.active_today'), color: '#10B981', timeAgo: i18n.language === 'fr' ? `Il y a ${hours}h` : `${hours}h ago`, icon: '●' };
      
      const days = Math.floor(hours / 24);
      if (days === 1) return { text: t('mentor.active_yesterday'), color: '#F59E0B', timeAgo: i18n.language === 'fr' ? "Il y a 1 jour" : "1 day ago", icon: '●' };
      if (days <= 7) return { text: t('mentor.active_days_ago', { days }), color: '#F59E0B', timeAgo: i18n.language === 'fr' ? `Il y a ${days} jours` : `${days} days ago`, icon: '●' };
      if (days <= 30) return { text: t('mentor.inactive_days', { days }), color: '#EF4444', timeAgo: i18n.language === 'fr' ? `Inactif depuis ${days} jours` : `Inactive ${days} days`, icon: '●' };
      return { text: t('mentor.inactive_month'), color: '#DC2626', timeAgo: i18n.language === 'fr' ? `Inactif depuis plus d'un mois` : `Inactive 30+ days`, icon: '●' };
    };
    
    // Modules actifs (derniers modules touchés)
    const getActiveModules = () => {
      if (!explorer.progress || explorer.progress.length === 0) return [];
      const modules = [...new Set(explorer.progress.map(p => p.moduleId))];
      return modules.slice(0, 4); // Max 4 modules
    };
    
    // Dernière activité précise
    const getLastChallenge = () => {
      if (!explorer.progress || explorer.progress.length === 0) return null;
      const sorted = [...explorer.progress].sort((a, b) => 
        new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime()
      );
      return sorted[0];
    };
    
    const progressPercent = totalProgress > 0 ? Math.round((validatedCount / totalProgress) * 100) : 0;
    const activity = getLastActivity();
    const activeModules = getActiveModules();
    const lastChallenge = getLastChallenge();
    
    return (
      <TouchableOpacity
        key={explorer.explorer_uuid}
        style={{
          width: '100%',
          backgroundColor: '#FFFFFF',
          borderRadius: 20,
          marginBottom: 14,
          overflow: 'hidden',
          borderWidth: 1,
          borderColor: '#E2E8F0',
          shadowColor: '#64748B',
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.08,
          shadowRadius: 16,
          elevation: 4,
          // Cursor pointer pour web
          ...(Platform.OS === 'web' ? { cursor: 'pointer' } : {}),
        }}
        onPress={() => {
          // Clic sur la carte = Voir les défis (mode evaluate)
          navigation.navigate('AdvancedSettings', {
            explorerId: explorer.explorer_uuid,
            explorerName: explorer.name,
            hasQuestionnaire: explorer.hasParentQuestionnaire,
            mode: 'evaluate', // Mode évaluation : défis + défis quotidiens
          });
        }}
        activeOpacity={0.85}
      >
        {/* Bande colorée en haut */}
        <View
          style={{ 
            height: 4, 
            backgroundColor: pendingCount > 0 ? '#F59E0B' : '#4F46E5',
          }}
        />
        
        {/* SECTION 1: EN-TÊTE - Avatar + Nom + Status + Badge */}
        <View style={{
          padding: 16,
          paddingBottom: 14,
          backgroundColor: '#FAFBFC',
          borderBottomWidth: 1,
          borderBottomColor: '#F1F5F9',
        }}>
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}>
            {/* Avatar + Nom + Status */}
            <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
              <View style={{
                width: 44,
                height: 44,
                borderRadius: 14,
                backgroundColor: '#E0E7FF',
                justifyContent: 'center',
                alignItems: 'center',
                marginRight: 12,
              }}>
                <Text style={{
                  fontSize: 16,
                  fontFamily: 'PlusJakartaSans_800ExtraBold',
                  color: '#4F46E5',
                }}>
                  {explorer.name.substring(0, 2).toUpperCase()}
                </Text>
          </View>
          
              <View style={{ flex: 1 }}>
                <Text style={{
                  fontSize: 18,
                  fontFamily: 'PlusJakartaSans_700Bold',
                  color: '#1F2937',
                  marginBottom: 4,
                }} numberOfLines={1}>
                  {explorer.name}
                </Text>
                <View style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 6,
                }}>
                  <View style={{
                    width: 8,
                    height: 8,
                    borderRadius: 4,
                    backgroundColor: activity.color,
                  }} />
                  <Text style={{
                    fontSize: 13,
                    fontFamily: 'PlusJakartaSans_500Medium',
                    color: '#64748B',
                  }}>
                    {activity.timeAgo}
                  </Text>
                </View>
              </View>
          </View>
          
            {/* Badge urgent "X À ÉVALUER" - Cliquable */}
            {pendingCount > 0 && (
              <TouchableOpacity
                style={{
                  backgroundColor: '#FEF3C7',
                  borderRadius: 12,
                  paddingHorizontal: 14,
                  paddingVertical: 8,
                  borderWidth: 1,
                  borderColor: '#FDE68A',
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 6,
                }}
                onPress={() => {
                  // Même logique que le gros bouton : ouvrir le modal avec le premier défi en attente
                  const firstPending = pendingItems[0];
                  if (firstPending) {
                    const defiKey = `${firstPending.moduleId.toLowerCase()}.${firstPending.defiId}`;
                    const content = t(defiKey, { returnObjects: true }) as any;
                    
                    setCurrentDefiContent(content);
                    setCurrentProgressItem(firstPending);
                    const defiTitle = `${firstPending.moduleId.toUpperCase()}/${firstPending.defiId.toUpperCase().replace('DEFI', 'D')}`;
                    setCurrentDefiTitle(defiTitle);
                    setIsEvaluationModalVisible(true);
                  }
                }}
                activeOpacity={0.7}
              >
                <Ionicons name="alert-circle" size={16} color="#D97706" />
                <Text style={{
                  fontSize: 14,
                  fontFamily: 'PlusJakartaSans_700Bold',
                  color: '#D97706',
                }}>
                  {pendingCount}
                </Text>
              </TouchableOpacity>
            )}
          </View>
          </View>
          
        {/* SECTION 2: STATISTIQUES CLÉS (KPI en ligne) */}
        <View style={{
          flexDirection: 'row',
          paddingVertical: 14,
          paddingHorizontal: 16,
          backgroundColor: '#FFFFFF',
          gap: 12,
        }}>
          {/* XP Total */}
            <View style={{
            flex: 1, 
              alignItems: 'center',
            backgroundColor: '#F8FAFC',
            borderRadius: 12,
            paddingVertical: 12,
            borderWidth: 1,
            borderColor: '#E2E8F0',
          }}>
              <Text style={{
                fontSize: 12,
              fontFamily: 'PlusJakartaSans_600SemiBold',
                color: '#64748B',
                marginBottom: 4,
              }}>
                {t('mentor.xp_label')}
              </Text>
            <Text style={{
              fontSize: 22,
              fontFamily: 'PlusJakartaSans_800ExtraBold',
              color: '#1F2937',
            }}>
              {explorer.xp_total}
            </Text>
        </View>

          {/* Défis Validés / Total */}
            <View style={{
            flex: 1, 
              alignItems: 'center',
            backgroundColor: '#F8FAFC',
            borderRadius: 12,
            paddingVertical: 12,
            borderWidth: 1,
            borderColor: '#E2E8F0',
          }}>
              <Text style={{
                fontSize: 12,
              fontFamily: 'PlusJakartaSans_600SemiBold',
                color: '#64748B',
                marginBottom: 4,
              }}>
                {t('mentor.challenges_label')}
              </Text>
            <Text style={{
              fontSize: 22,
              fontFamily: 'PlusJakartaSans_800ExtraBold',
              color: '#1F2937',
            }}>
              {validatedCount}<Text style={{ fontSize: 14, fontFamily: 'PlusJakartaSans_500Medium', color: '#94A3B8' }}>/{totalProgress}</Text>
            </Text>
          </View>

          {/* Progression Globale */}
            <View style={{
            flex: 1, 
              alignItems: 'center',
            backgroundColor: progressPercent >= 80 ? '#F0FDF4' : progressPercent >= 50 ? '#FEFCE8' : '#F8FAFC',
            borderRadius: 12,
            paddingVertical: 12,
            borderWidth: 1,
            borderColor: progressPercent >= 80 ? '#BBF7D0' : progressPercent >= 50 ? '#FEF08A' : '#E2E8F0',
          }}>
              <Text style={{
                fontSize: 12,
              fontFamily: 'PlusJakartaSans_600SemiBold',
                color: '#64748B',
                marginBottom: 4,
              }}>
                {t('mentor.progress_label')}
              </Text>
            <Text style={{
              fontSize: 22,
              fontFamily: 'PlusJakartaSans_800ExtraBold',
              color: progressPercent >= 80 ? '#16A34A' : progressPercent >= 50 ? '#CA8A04' : '#1F2937',
            }}>
              {progressPercent}%
            </Text>
          </View>
        </View>

        {/* SECTION 3: Dernière Activité */}
        {lastChallenge && (
          <View style={{
            paddingHorizontal: 16,
            paddingVertical: 14,
            backgroundColor: '#FAFBFC',
            borderTopWidth: 1,
            borderBottomWidth: 1,
            borderColor: '#F1F5F9',
          }}>
            <Text style={{
              fontSize: 11,
              fontFamily: 'PlusJakartaSans_600SemiBold',
              color: '#94A3B8',
              textTransform: 'uppercase',
              letterSpacing: 0.8,
              marginBottom: 8,
            }}>
              {t('mentor.last_activity')}
            </Text>
            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}>
              <View style={{ flex: 1 }}>
                <Text style={{
                  fontSize: 14,
                  fontFamily: 'PlusJakartaSans_700Bold',
                  color: '#1F2937',
                  marginBottom: 2,
                }}>
                  {lastChallenge.moduleId.toUpperCase()} - {lastChallenge.defiId.replace('defi', 'Défi ').toUpperCase()}
                </Text>
                <Text style={{
                  fontSize: 12,
                  fontFamily: 'PlusJakartaSans_500Medium',
                  color: '#64748B',
                }}>
                  {new Date(lastChallenge.completedAt).toLocaleDateString('fr-FR', {
                    day: 'numeric',
                    month: 'short',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </Text>
              </View>
              <View style={{
                backgroundColor: lastChallenge.evaluationStatus === 'SOUMIS' ? '#FEF3C7' : '#D1FAE5',
                paddingHorizontal: 10,
                paddingVertical: 5,
                borderRadius: 8,
                borderWidth: 2,
                borderColor: lastChallenge.evaluationStatus === 'SOUMIS' ? '#F59E0B' : '#10B981',
              }}>
                <Text style={{
                  fontSize: 13,
                  fontWeight: '800',
                  color: lastChallenge.evaluationStatus === 'SOUMIS' ? '#F59E0B' : '#10B981',
                }}>
                  {lastChallenge.evaluationStatus === 'SOUMIS' ? '⏳ En attente' : '✓ Validé'}
                </Text>
              </View>
            </View>
          </View>
        )}

        {/* SECTION 3: Modules en cours */}
        <View style={{ padding: 10, paddingTop: 8 }}>
          {/* Modules actifs */}
          {activeModules.length > 0 && (
            <View style={{ marginBottom: 0 }}>
              <Text style={{
                fontSize: 11,
                color: '#9CA3AF',
                fontWeight: '700',
                textTransform: 'uppercase',
                letterSpacing: 0.8,
                marginBottom: 6,
              }}>
                {t('mentor.active_modules')}
              </Text>
              <View style={{
                flexDirection: 'row',
                gap: 6,
                flexWrap: 'wrap',
              }}>
                {activeModules.map((moduleId, index) => (
                  <View
                    key={index}
                    style={{
                      backgroundColor: '#F3F4F6',
                      borderRadius: 8,
                      paddingHorizontal: 10,
                      paddingVertical: 5,
                      borderWidth: 1,
                      borderColor: '#E5E7EB',
                    }}
                  >
                    <Text style={{
                      fontSize: 14,
                      fontWeight: '700',
                      color: '#6B7280',
                    }}>
                      {moduleId.toUpperCase()}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          )}
          </View>
          
        {/* SECTION 4: ACTIONS */}
        <View style={{
          padding: 10,
          paddingTop: 8,
          backgroundColor: 'rgba(250, 251, 252, 0.6)',
          borderTopWidth: 0.5,
          borderTopColor: 'rgba(0, 0, 0, 0.05)',
          gap: 8,
        }}>
          {/* Bouton "Évaluer" si soumissions en attente */}
          {pendingCount > 0 && (
            <TouchableOpacity 
              style={{
                backgroundColor: '#F59E0B',
                borderRadius: 12,
                paddingVertical: 10,
                alignItems: 'center',
                shadowColor: '#F59E0B',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.2,
                shadowRadius: 6,
                elevation: 3,
              }}
              onPress={() => {
                // Aller vers AdvancedSettings en mode "évaluation"
                navigation.navigate('AdvancedSettings', {
                  explorerId: explorer.explorer_uuid,
                  explorerName: explorer.name,
                  hasQuestionnaire: explorer.hasParentQuestionnaire,
                  mode: 'evaluate', // Mode évaluation
                });
              }}
              activeOpacity={0.8}
            >
              <Text style={{
                fontSize: 15,
                fontWeight: '900',
                color: '#FFFFFF',
              }}>
                {t('mentor.evaluate_challenges', { count: pendingCount, plural: pendingCount > 1 ? 's' : '' })}
              </Text>
            </TouchableOpacity>
          )}
          
          {/* Bouton "Voir le profil complet" */}
          <TouchableOpacity
            style={{
              backgroundColor: pendingCount > 0 ? 'rgba(255, 255, 255, 0.8)' : '#10B981',
              borderRadius: 12,
              paddingVertical: 10,
              alignItems: 'center',
              borderWidth: pendingCount > 0 ? 0.5 : 0,
              borderColor: pendingCount > 0 ? 'rgba(0, 0, 0, 0.1)' : 'transparent',
              shadowColor: pendingCount > 0 ? '#000' : '#10B981',
              shadowOffset: { width: 0, height: pendingCount > 0 ? 1 : 2 },
              shadowOpacity: pendingCount > 0 ? 0.04 : 0.2,
              shadowRadius: pendingCount > 0 ? 4 : 6,
              elevation: pendingCount > 0 ? 1 : 3,
            }}
            onPress={() => navigation.navigate('AdvancedSettings', {
              explorerId: explorer.explorer_uuid,
              explorerName: explorer.name,
              hasQuestionnaire: explorer.hasParentQuestionnaire,
            })}
            activeOpacity={0.8}
          >
            <Text style={{
              fontSize: 15,
              fontWeight: '700',
              color: pendingCount > 0 ? '#6B7280' : '#FFFFFF',
            }}>
              {t('mentor.manage_profile')}
            </Text>
          </TouchableOpacity>
          </View>
      </TouchableOpacity>
    );
  };

  const renderListHeader = () => (
    <>
      {/* HEADER - Uniquement pour mobile */}
      {!showSidebarLayout && (
        <View style={{ marginTop: 0, marginBottom: 12 }}>
          <Text style={{
            fontSize: 24,
            fontWeight: '900',
            color: '#1F2937',
            marginBottom: 2,
          }}>
            {t('mentor.dashboard')}
          </Text>
          <Text style={{
            fontSize: 14,
            color: '#6B7280',
            fontWeight: '500',
          }}>
            Suivez la progression de vos explorateurs en temps réel
          </Text>
        </View>
      )}

      {/* Badge soumissions urgent (si nécessaire) - uniquement si pas de sidebar */}
      {!isLargeScreen && totalPendingCount > 0 && (
        <View style={{
          backgroundColor: '#FFFFFF',
          borderRadius: 16,
          padding: 16,
          marginBottom: showSidebarLayout ? 32 : 24,
          borderLeftWidth: 6,
          borderLeftColor: '#F59E0B',
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.05,
          shadowRadius: 8,
          elevation: 2,
          flexDirection: 'row',
          alignItems: 'center',
          gap: 12,
        }}>
          <View style={{
            width: 40,
            height: 40,
            borderRadius: 20,
            backgroundColor: '#FEF3C7',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
            <Text style={{ fontSize: 20 }}>⚠️</Text>
          </View>
          <Text style={{
            fontSize: 16,
            fontWeight: '700',
            color: '#D97706',
            flex: 1,
          }}>
            {totalPendingCount} soumission{totalPendingCount > 1 ? 's' : ''} en attente d'évaluation
          </Text>
          <View style={{
            backgroundColor: '#F59E0B',
            paddingHorizontal: 16,
            paddingVertical: 8,
            borderRadius: 20,
          }}>
            <Text style={{ color: '#FFFFFF', fontWeight: '700', fontSize: 14 }}>
              Voir →
            </Text>
          </View>
        </View>
      )}

      {/* Header section explorateurs - uniquement mobile */}
      {!showSidebarLayout && (
        <View style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 20,
        }}>
          <Text style={{
            fontSize: 20,
            fontWeight: '800',
            color: '#1F2937',
          }}>
            Vos Explorateurs
          </Text>
            <TouchableOpacity 
            onPress={() => setIsCreationModalVisible(true)}
            style={{
              backgroundColor: '#10B981',
              borderRadius: 12,
              paddingVertical: 12,
              paddingHorizontal: 20,
              shadowColor: '#10B981',
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.3,
              shadowRadius: 8,
              elevation: 4,
            }}
          >
            <Text style={{
              fontSize: 15,
              fontWeight: '700',
              color: '#FFFFFF',
            }}>
              + Ajouter
              </Text>
            </TouchableOpacity>
        </View>
      )}
    </>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      {isLargeScreen && !isIPadPortrait ? (
        // ========== VERSION iPad PAYSAGE PREMIUM avec SIDEBAR ==========
        <View style={{ flex: 1, backgroundColor: '#F9FAFB' }}>
          {/* LAYOUT AVEC SIDEBAR */}
          <View style={{ flex: 1, flexDirection: 'row' }}>
          {/* SIDEBAR NAVIGATION */}
          <View style={{
            width: 260,
            backgroundColor: 'rgba(255, 255, 255, 0.98)',
            borderRightWidth: 1,
            borderRightColor: '#E5E7EB',
            paddingVertical: 24,
            paddingHorizontal: 20,
            shadowColor: '#000',
            shadowOffset: { width: 2, height: 0 },
            shadowOpacity: 0.08,
            shadowRadius: 12,
            elevation: 4,
          }}>
            {/* Header Sidebar avec Avatar */}
            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginBottom: 32,
              paddingBottom: 20,
              borderBottomWidth: 1,
              borderBottomColor: '#E5E7EB',
            }}>
              <View style={{
                width: 50,
                height: 50,
                borderRadius: 16,
                backgroundColor: '#4F46E5',
                justifyContent: 'center',
                alignItems: 'center',
                marginRight: 12,
              }}>
                <Ionicons name="person" size={26} color="#FFFFFF" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{
                  fontSize: 12,
                  fontFamily: 'PlusJakartaSans_500Medium',
                  color: '#6B7280',
                  marginBottom: 2,
                }}>
                  Mentor
          </Text>
                <Text style={{
                  fontSize: 17,
                  fontFamily: 'PlusJakartaSans_700Bold',
                  color: '#1F2937',
                }} numberOfLines={1}>
                  {mentorName}
                </Text>
              </View>
            </View>

            {/* Stats compactes */}
            <View style={{ marginBottom: 32, gap: 10 }}>
              {/* Explorateurs */}
              <View style={{
                backgroundColor: '#F8FAFC',
                borderRadius: 14,
                padding: 16,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderWidth: 1,
                borderColor: '#E2E8F0',
              }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                  <View style={{
                    width: 36,
                    height: 36,
                    borderRadius: 10,
                    backgroundColor: '#E0E7FF',
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}>
                    <Ionicons name="people" size={20} color="#4F46E5" />
                  </View>
                  <Text style={{
                    fontSize: 14,
                    fontFamily: 'PlusJakartaSans_600SemiBold',
                    color: '#64748B',
                  }}>{t('mentor.explorers')}</Text>
                </View>
                <Text style={{
                  fontSize: 24,
                  fontFamily: 'PlusJakartaSans_800ExtraBold',
                  color: '#1F2937',
                }}>
                  {totalExplorers}
                </Text>
              </View>

              {/* XP Total */}
              <View style={{
                backgroundColor: '#F8FAFC',
                borderRadius: 14,
                padding: 16,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderWidth: 1,
                borderColor: '#E2E8F0',
              }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                  <View style={{
                    width: 36,
                    height: 36,
                    borderRadius: 10,
                    backgroundColor: '#FEF3C7',
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}>
                    <Ionicons name="star" size={20} color="#D97706" />
                  </View>
                  <Text style={{
                    fontSize: 14,
                    fontFamily: 'PlusJakartaSans_600SemiBold',
                    color: '#64748B',
                  }}>XP Total</Text>
                </View>
                <Text style={{
                  fontSize: 24,
                  fontFamily: 'PlusJakartaSans_800ExtraBold',
                  color: '#1F2937',
                }}>
                  {totalXP}
                </Text>
              </View>
            </View>

            {/* Menu Items */}
            <View style={{ gap: 8 }}>
          <TouchableOpacity 
                style={{
                  backgroundColor: '#4F46E5',
                  borderRadius: 14,
                  paddingVertical: 14,
                  paddingHorizontal: 16,
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 12,
                  shadowColor: '#4F46E5',
                  shadowOffset: { width: 0, height: 4 },
                  shadowOpacity: 0.2,
                  shadowRadius: 8,
                }}
                activeOpacity={0.8}
              >
                <Ionicons name="grid" size={18} color="#FFFFFF" />
                <Text style={{
                  fontSize: 15,
                  fontFamily: 'PlusJakartaSans_600SemiBold',
                  color: '#FFFFFF',
                  flex: 1,
                }}>
                  Vue d'ensemble
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={{
                  backgroundColor: '#F8FAFC',
                  borderRadius: 14,
                  paddingVertical: 14,
                  paddingHorizontal: 16,
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 12,
                  borderWidth: 1,
                  borderColor: '#E2E8F0',
                  opacity: 0.5,
                }}
                activeOpacity={0.8}
                disabled={true}
              >
                <Ionicons name="trophy" size={18} color="#94A3B8" />
                <Text style={{
                  fontSize: 15,
                  fontFamily: 'PlusJakartaSans_600SemiBold',
                  color: '#94A3B8',
                  flex: 1,
                }}>
                  Classement
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={{
                  backgroundColor: '#F8FAFC',
                  borderRadius: 14,
                  paddingVertical: 14,
                  paddingHorizontal: 16,
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 12,
                  borderWidth: 2,
                  borderColor: '#4F46E5',
                }}
                activeOpacity={0.8}
            onPress={() => setIsCreationModalVisible(true)}
              >
                <Ionicons name="add-circle" size={20} color="#4F46E5" />
                <Text style={{
                  fontSize: 15,
                  fontFamily: 'PlusJakartaSans_700Bold',
                  color: '#4F46E5',
                  flex: 1,
                }}>
                  {t('mentor.add_explorer')}
                </Text>
              </TouchableOpacity>
            </View>

            {/* Espace flexible */}
            <View style={{ flex: 1 }} />
            
            {/* Lien Dashboard Admin (statistiques) */}
            <TouchableOpacity
              onPress={() => navigation.navigate('AdminDashboard' as never)}
              activeOpacity={0.6}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
                paddingVertical: 10,
                marginBottom: 4,
              }}
            >
              <Ionicons name="stats-chart-outline" size={16} color="#94A3B8" />
              <Text style={{
                fontSize: 13,
                fontFamily: 'PlusJakartaSans_500Medium',
                color: '#94A3B8',
              }}>
                Statistiques
              </Text>
            </TouchableOpacity>

            {/* Lien Politique de Confidentialité */}
            <TouchableOpacity
              onPress={() => navigation.navigate('PrivacyPolicy' as never)}
              activeOpacity={0.6}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
                paddingVertical: 10,
                marginBottom: 8,
              }}
            >
              <Ionicons name="shield-checkmark-outline" size={16} color="#94A3B8" />
              <Text style={{
                fontSize: 13,
                fontFamily: 'PlusJakartaSans_500Medium',
                color: '#94A3B8',
              }}>
                {t('privacy.title')}
              </Text>
            </TouchableOpacity>
            
            {/* Bouton Déconnexion en bas */}
            <TouchableOpacity
              onPress={logout}
              activeOpacity={0.6}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
                paddingVertical: 8,
              }}
          >
                <Ionicons name="arrow-back-circle-outline" size={18} color="#94A3B8" />
                <Text style={{
                  fontSize: 14,
                  fontFamily: 'PlusJakartaSans_500Medium',
                  color: '#94A3B8',
                }}>
                  {t('global.logout')}
                </Text>
          </TouchableOpacity>
        </View>

          {/* CONTENU PRINCIPAL */}
          <ScrollView 
            style={{ flex: 1 }} 
            contentContainerStyle={{ 
              padding: 40,
              maxWidth: 1200,
              width: '100%',
              alignSelf: 'center',
            }}
            showsVerticalScrollIndicator={false}
          >
          {/* Titre de page iPad */}
          <View style={{
            marginBottom: 24,
            paddingBottom: 20,
            borderBottomWidth: 1,
            borderBottomColor: '#E2E8F0',
          }}>
            <Text style={{
              fontSize: 32,
              fontFamily: 'PlusJakartaSans_800ExtraBold',
              color: '#1F2937',
              marginBottom: 6,
            }}>
              {t('mentor.dashboard')}
            </Text>
            <Text style={{
              fontSize: 15,
              fontFamily: 'PlusJakartaSans_500Medium',
              color: '#64748B',
            }}>
              Gérez vos explorateurs et suivez leur progression
            </Text>
      </View>

          {/* Header avec KPIs */}
          {renderListHeader()}

          {/* Liste des explorateurs (pleine largeur) */}
          <View style={{
            marginBottom: 40,
          }}>
            {explorersWithProgress.length > 0 ? (
              explorersWithProgress.map(explorer => renderExplorerCardIpad(explorer))
            ) : (
              <View style={{
                width: '100%',
                padding: 60,
                alignItems: 'center',
                backgroundColor: '#FFFFFF',
                borderRadius: 20,
                borderWidth: 1,
                borderColor: 'rgba(0, 0, 0, 0.06)',
              }}>
                <Text style={{
                  fontSize: 18,
                  color: '#9CA3AF',
                  fontWeight: '600',
                  textAlign: 'center',
                }}>
                  {t('mentor.no_explorers')}
                </Text>
                <Text style={{
                  fontSize: 14,
                  color: '#D1D5DB',
                  marginTop: 8,
                  textAlign: 'center',
                }}>
                  Cliquez sur "+ Ajouter" pour créer votre premier explorateur
                </Text>
              </View>
            )}
          </View>
          </ScrollView>
          </View>
        </View>
      ) : isIPadPortrait ? (
        // ========== VERSION iPad PORTRAIT PREMIUM ==========
        selectedExplorer ? (
          // Afficher les détails de l'explorateur sélectionné - VERSION iPad PORTRAIT
          <ScrollView 
            style={{ flex: 1, backgroundColor: '#F8FAFC' }} 
            contentContainerStyle={{ padding: 32, paddingBottom: 60 }}
            showsVerticalScrollIndicator={false}
          >
            {/* Header avec nom et bouton Personnaliser proéminent */}
            <View style={{ 
              backgroundColor: '#FFFFFF', 
              borderRadius: 20, 
              padding: 28,
              marginBottom: 24,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.05,
              shadowRadius: 8,
              elevation: 2,
            }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
                <View style={{ flex: 1 }}>
                  <Text style={{ 
                    fontSize: 32, 
                    fontFamily: 'PlusJakartaSans_800ExtraBold', 
                    color: '#1F2937',
                    marginBottom: 4,
                  }}>
                    {selectedExplorer.name}
                  </Text>
                  <Text style={{ fontSize: 15, fontFamily: 'PlusJakartaSans_500Medium', color: '#94A3B8' }}>
                    PIN: {selectedExplorer.pin_code}
                  </Text>
                </View>
                {selectedExplorer.progress.filter(p => p.evaluationStatus === 'SOUMIS').length > 0 && (
                  <View style={{
                    backgroundColor: '#FEF3C7',
                    borderRadius: 12,
                    paddingHorizontal: 14,
                    paddingVertical: 8,
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 6,
                  }}>
                    <Ionicons name="time" size={18} color="#B45309" />
                    <Text style={{ fontSize: 15, fontFamily: 'PlusJakartaSans_700Bold', color: '#92400E' }}>
                      {selectedExplorer.progress.filter(p => p.evaluationStatus === 'SOUMIS').length} à évaluer
                    </Text>
                  </View>
                )}
              </View>

              {/* Stats en ligne sobres */}
              <View style={{ flexDirection: 'row', gap: 16, marginBottom: 24 }}>
                <View style={{ flex: 1, backgroundColor: '#F8FAFC', borderRadius: 14, padding: 16, alignItems: 'center' }}>
                  <Text style={{ fontSize: 26, fontFamily: 'PlusJakartaSans_700Bold', color: '#1F2937' }}>
                    {selectedExplorer.xp_total}
                  </Text>
                  <Text style={{ fontSize: 13, fontFamily: 'PlusJakartaSans_500Medium', color: '#64748B' }}>XP</Text>
                </View>
                <View style={{ flex: 1, backgroundColor: '#F8FAFC', borderRadius: 14, padding: 16, alignItems: 'center' }}>
                  <Text style={{ fontSize: 26, fontFamily: 'PlusJakartaSans_700Bold', color: '#1F2937' }}>
                    {selectedExplorer.progress.length}
                  </Text>
                  <Text style={{ fontSize: 13, fontFamily: 'PlusJakartaSans_500Medium', color: '#64748B' }}>Complétés</Text>
                </View>
                <View style={{ flex: 1, backgroundColor: '#F8FAFC', borderRadius: 14, padding: 16, alignItems: 'center' }}>
                  <Text style={{ fontSize: 26, fontFamily: 'PlusJakartaSans_700Bold', color: '#1F2937' }}>
                    {selectedExplorer.progress.filter(p => p.evaluationStatus === 'VALIDE' || p.evaluationStatus === 'COMPLETION_IMMEDIATE').length}
                  </Text>
                  <Text style={{ fontSize: 13, fontFamily: 'PlusJakartaSans_500Medium', color: '#64748B' }}>Validés</Text>
                </View>
              </View>

              {/* GROS Bouton Personnaliser */}
              <TouchableOpacity 
                style={{
                  backgroundColor: '#4F46E5',
                  paddingVertical: 18,
                  paddingHorizontal: 28,
                  borderRadius: 16,
                  flexDirection: 'row',
                  justifyContent: 'center',
                  alignItems: 'center',
                  gap: 10,
                  shadowColor: '#4F46E5',
                  shadowOffset: { width: 0, height: 4 },
                  shadowOpacity: 0.25,
                  shadowRadius: 8,
                  elevation: 4,
                }}
                onPress={() => {
                  navigation.navigate('AdvancedSettings', {
                    explorerId: selectedExplorer.explorer_uuid,
                    explorerName: selectedExplorer.name,
                    hasQuestionnaire: selectedExplorer.hasParentQuestionnaire,
                  });
                }}
              >
                <Ionicons name="sparkles" size={22} color="#FFFFFF" />
                <Text style={{ fontSize: 17, fontFamily: 'PlusJakartaSans_700Bold', color: '#FFFFFF' }}>
                  {t('mentor.customize')}
                </Text>
              </TouchableOpacity>
            </View>

            {/* Section Défis Quotidiens */}
            <View style={{ marginBottom: 24 }}>
              <Text style={{ 
                fontSize: 20, 
                fontFamily: 'PlusJakartaSans_700Bold', 
                color: '#1F2937',
                marginBottom: 16,
              }}>
                Défis quotidiens
              </Text>
              {selectedExplorer.recentChallenges && selectedExplorer.recentChallenges.length > 0 ? (
                <View style={{ gap: 12 }}>
                  {selectedExplorer.recentChallenges.map((challenge) => (
                    <TouchableOpacity 
                      key={challenge.id}
                      style={{
                        backgroundColor: '#FFFFFF',
                        borderRadius: 16,
                        padding: 20,
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        shadowColor: '#000',
                        shadowOffset: { width: 0, height: 1 },
                        shadowOpacity: 0.04,
                        shadowRadius: 4,
                        elevation: 1,
                      }}
                      onPress={() => {
                        setSelectedDailyChallenge(challenge);
                        setIsDailyChallengeModalVisible(true);
                      }}
                    >
                      <View style={{ flex: 1 }}>
                        <Text style={{ fontSize: 16, fontFamily: 'PlusJakartaSans_600SemiBold', color: '#1F2937', marginBottom: 4 }}>
                          {challenge.title}
                        </Text>
                        <Text style={{ fontSize: 14, fontFamily: 'PlusJakartaSans_500Medium', color: '#94A3B8' }}>
                          {new Date(challenge.challenge_date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}
                        </Text>
                      </View>
                      <View style={{
                        backgroundColor: challenge.status === 'completed' ? '#ECFDF5' : '#FFFBEB',
                        paddingHorizontal: 12,
                        paddingVertical: 6,
                        borderRadius: 8,
                      }}>
                        <Text style={{ 
                          fontSize: 13, 
                          fontFamily: 'PlusJakartaSans_600SemiBold', 
                          color: challenge.status === 'completed' ? '#059669' : '#B45309' 
                        }}>
                          {challenge.status === 'completed' ? 'Complété' : 'En cours'}
                        </Text>
                      </View>
                    </TouchableOpacity>
                  ))}
        </View>
      ) : (
                <View style={{ backgroundColor: '#FFFFFF', borderRadius: 16, padding: 32, alignItems: 'center' }}>
                  <Text style={{ fontSize: 15, fontFamily: 'PlusJakartaSans_500Medium', color: '#94A3B8' }}>
                    Aucun défi quotidien
                  </Text>
                </View>
              )}
            </View>

            {/* Section Progrès Récents */}
            <View>
              <Text style={{ 
                fontSize: 20, 
                fontFamily: 'PlusJakartaSans_700Bold', 
                color: '#1F2937',
                marginBottom: 16,
              }}>
                Progrès récents
              </Text>
              {selectedExplorer.progress.length > 0 ? (
                <View style={{ gap: 12 }}>
                  {(() => {
                    const pending = selectedExplorer.progress.filter(p => 
                      p.evaluationStatus === 'SOUMIS' || p.evaluationStatus === 'REVISION_DEMANDEE'
                    );
                    const validated = selectedExplorer.progress.filter(p => 
                      p.evaluationStatus === 'VALIDE' || p.evaluationStatus === 'COMPLETION_IMMEDIATE'
                    ).slice(0, 3);
                    return [...pending, ...validated].map((progress) => (
                      <TouchableOpacity 
                        key={progress.id}
                        style={{
                          backgroundColor: progress.evaluationStatus === 'SOUMIS' ? '#FFFBEB' : '#FFFFFF',
                          borderRadius: 16,
                          padding: 20,
                          borderLeftWidth: progress.evaluationStatus === 'SOUMIS' ? 4 : 0,
                          borderLeftColor: '#F59E0B',
                          shadowColor: '#000',
                          shadowOffset: { width: 0, height: 1 },
                          shadowOpacity: 0.04,
                          shadowRadius: 4,
                          elevation: 1,
                        }}
                        onPress={() => {
                          const moduleId = progress.moduleId;
                          const defiId = progress.defiId;
                          setCurrentProgressItem(progress);
                          setCurrentDefiTitle(`${moduleId.toUpperCase()}/${defiId.toUpperCase().replace('DEFI', 'D')}`);
                          setIsEvaluationModalVisible(true);
                        }}
                      >
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                          <View style={{ flex: 1 }}>
                            <Text style={{ fontSize: 16, fontFamily: 'PlusJakartaSans_600SemiBold', color: '#1F2937', marginBottom: 4 }}>
                              {progress.moduleId.toUpperCase()}/{progress.defiId.toUpperCase().replace('DEFI', 'D')}
                            </Text>
                            <Text style={{ fontSize: 14, fontFamily: 'PlusJakartaSans_500Medium', color: '#94A3B8' }}>
                              {new Date(progress.completedAt).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' })}
                            </Text>
                          </View>
                          {progress.evaluationStatus === 'SOUMIS' ? (
                            <TouchableOpacity
                              style={{
                                backgroundColor: '#F59E0B',
                                paddingHorizontal: 16,
                                paddingVertical: 10,
                                borderRadius: 10,
                              }}
                              onPress={() => {
                                setCurrentProgressItem(progress);
                                setCurrentDefiTitle(`${progress.moduleId.toUpperCase()}/${progress.defiId.toUpperCase().replace('DEFI', 'D')}`);
                                setIsEvaluationModalVisible(true);
                              }}
                            >
                              <Text style={{ fontSize: 14, fontFamily: 'PlusJakartaSans_700Bold', color: '#FFFFFF' }}>
                                Évaluer
                              </Text>
                            </TouchableOpacity>
                          ) : (
                            <View style={{
                              backgroundColor: '#ECFDF5',
                              paddingHorizontal: 12,
                              paddingVertical: 6,
                              borderRadius: 8,
                            }}>
                              <Text style={{ fontSize: 13, fontFamily: 'PlusJakartaSans_600SemiBold', color: '#059669' }}>
                                Validé
                              </Text>
                            </View>
                          )}
                        </View>
                      </TouchableOpacity>
                    ));
                  })()}
                </View>
              ) : (
                <View style={{ backgroundColor: '#FFFFFF', borderRadius: 16, padding: 32, alignItems: 'center' }}>
                  <Text style={{ fontSize: 15, fontFamily: 'PlusJakartaSans_500Medium', color: '#94A3B8' }}>
                    Aucun progrès enregistré
                  </Text>
                </View>
              )}
            </View>
          </ScrollView>
        ) : (
        <ScrollView 
          style={{ flex: 1, backgroundColor: '#F8FAFC' }} 
          contentContainerStyle={{ padding: 32, paddingBottom: 60 }}
          showsVerticalScrollIndicator={false}
        >
          {/* Header Premium iPad Portrait */}
          <View style={{ marginBottom: 32 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
              <View>
                <Text style={{
                  fontSize: 34,
                  fontFamily: 'PlusJakartaSans_800ExtraBold',
                  color: '#1F2937',
                  marginBottom: 6,
                }}>
                  {t('mentor.dashboard')}
                </Text>
                <Text style={{
                  fontSize: 16,
                  fontFamily: 'PlusJakartaSans_500Medium',
                  color: '#64748B',
                }}>
                  Suivez la progression de vos explorateurs
                </Text>
              </View>
            </View>

            {/* KPIs en ligne - tons sobres */}
            <View style={{ flexDirection: 'row', gap: 16, marginBottom: 24 }}>
              {/* Explorateurs */}
              <View style={{
                flex: 1,
                backgroundColor: '#FFFFFF',
                borderRadius: 16,
                padding: 18,
                flexDirection: 'row',
                alignItems: 'center',
                gap: 14,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.04,
                shadowRadius: 6,
                elevation: 2,
              }}>
                <View style={{
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  backgroundColor: '#F1F5F9',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                  <Ionicons name="people" size={22} color="#64748B" />
                </View>
                <View>
                  <Text style={{ fontSize: 24, fontFamily: 'PlusJakartaSans_700Bold', color: '#1F2937' }}>
                    {totalExplorers}
                  </Text>
                  <Text style={{ fontSize: 13, fontFamily: 'PlusJakartaSans_500Medium', color: '#94A3B8' }}>
                    {t('mentor.explorers')}
                  </Text>
                </View>
              </View>

              {/* XP Total */}
              <View style={{
                flex: 1,
                backgroundColor: '#FFFFFF',
                borderRadius: 16,
                padding: 18,
                flexDirection: 'row',
                alignItems: 'center',
                gap: 14,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.04,
                shadowRadius: 6,
                elevation: 2,
              }}>
                <View style={{
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  backgroundColor: '#F1F5F9',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                  <Ionicons name="star" size={22} color="#64748B" />
                </View>
                <View>
                  <Text style={{ fontSize: 24, fontFamily: 'PlusJakartaSans_700Bold', color: '#1F2937' }}>
                    {totalXP}
                  </Text>
                  <Text style={{ fontSize: 13, fontFamily: 'PlusJakartaSans_500Medium', color: '#94A3B8' }}>
                    XP Total
                  </Text>
                </View>
              </View>

              {/* À évaluer */}
              {totalPendingCount > 0 && (
                <View style={{
                  flex: 1,
                  backgroundColor: '#FFFBEB',
                  borderRadius: 16,
                  padding: 18,
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 14,
                  borderWidth: 1,
                  borderColor: '#FDE68A',
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.04,
                  shadowRadius: 6,
                  elevation: 2,
                }}>
                  <View style={{
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    backgroundColor: '#FEF3C7',
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}>
                    <Ionicons name="time" size={22} color="#B45309" />
                  </View>
                  <View>
                    <Text style={{ fontSize: 24, fontFamily: 'PlusJakartaSans_700Bold', color: '#92400E' }}>
                      {totalPendingCount}
                    </Text>
                    <Text style={{ fontSize: 13, fontFamily: 'PlusJakartaSans_500Medium', color: '#B45309' }}>
                      À évaluer
                    </Text>
                  </View>
                </View>
              )}
            </View>
          </View>

          {/* Section Explorateurs */}
          <View style={{ marginBottom: 20 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <Text style={{
                fontSize: 22,
                fontFamily: 'PlusJakartaSans_700Bold',
                color: '#1F2937',
              }}>
                Vos Explorateurs
              </Text>
              <TouchableOpacity 
                onPress={() => setIsCreationModalVisible(true)}
                style={{
                  backgroundColor: '#10B981',
                  paddingVertical: 14,
                  paddingHorizontal: 24,
                  borderRadius: 14,
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 8,
                  shadowColor: '#10B981',
                  shadowOffset: { width: 0, height: 4 },
                  shadowOpacity: 0.25,
                  shadowRadius: 8,
                  elevation: 4,
                }}
              >
                <Ionicons name="add" size={22} color="#FFFFFF" />
                <Text style={{ fontSize: 16, fontFamily: 'PlusJakartaSans_700Bold', color: '#FFFFFF' }}>
                  Ajouter
                </Text>
              </TouchableOpacity>
            </View>

            {/* Grille 2 colonnes d'explorateurs */}
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 20 }}>
              {explorersWithProgress.length > 0 ? (
                explorersWithProgress.map((explorer) => {
                  const pendingCount = explorer.progress.filter(
                    p => p.evaluationStatus === 'SOUMIS' || p.evaluationStatus === 'REVISION_DEMANDEE'
                  ).length;
                  
                  return (
                    <TouchableOpacity
                      key={explorer.explorer_uuid}
                      style={{
                        width: '48%',
                        backgroundColor: '#FFFFFF',
                        borderRadius: 24,
                        padding: 24,
                        shadowColor: '#000',
                        shadowOffset: { width: 0, height: 4 },
                        shadowOpacity: 0.08,
                        shadowRadius: 12,
                        elevation: 4,
                        borderTopWidth: 4,
                        borderTopColor: pendingCount > 0 ? '#F59E0B' : '#4F46E5',
                      }}
                      onPress={() => setSelectedExplorerId(explorer.explorer_uuid)}
                      activeOpacity={0.7}
                    >
                      {/* Header carte */}
                      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 16 }}>
                        <View style={{
                          width: 56,
                          height: 56,
                          borderRadius: 16,
                          backgroundColor: pendingCount > 0 ? '#FEF3C7' : '#E0E7FF',
                          justifyContent: 'center',
                          alignItems: 'center',
                          marginRight: 14,
                        }}>
                          <Ionicons 
                            name="person" 
                            size={28} 
                            color={pendingCount > 0 ? '#D97706' : '#4F46E5'} 
                          />
                        </View>
                        <View style={{ flex: 1 }}>
                          <Text style={{
                            fontSize: 20,
                            fontFamily: 'PlusJakartaSans_700Bold',
                            color: '#1F2937',
                            marginBottom: 2,
                          }}>
                            {explorer.name}
                          </Text>
                          <Text style={{
                            fontSize: 14,
                            fontFamily: 'PlusJakartaSans_500Medium',
                            color: '#94A3B8',
                          }}>
                            PIN: {explorer.pin_code}
                          </Text>
                        </View>
                        {pendingCount > 0 && (
                          <View style={{
                            backgroundColor: '#F59E0B',
                            borderRadius: 12,
                            paddingHorizontal: 12,
                            paddingVertical: 6,
                            marginRight: 8,
                          }}>
                            <Text style={{ 
                              fontSize: 14, 
                              fontFamily: 'PlusJakartaSans_700Bold', 
                              color: '#FFFFFF' 
                            }}>
                              {pendingCount}
                            </Text>
                          </View>
                        )}
                        {/* Menu options */}
                        <TouchableOpacity
                          onPress={() => {
                            Alert.alert(
                              explorer.name,
                              "Que souhaitez-vous faire ?",
                              [
                                {
                                  text: "Délier",
                                  onPress: () => {
                                    Alert.alert(
                                      "Délier l'explorateur ?",
                                      `${explorer.name} deviendra autonome et pourra être relié à un autre mentor.`,
                                      [
                                        { text: "Annuler", style: "cancel" },
                                        { 
                                          text: "Délier", 
                                          style: "destructive",
                                          onPress: async () => {
                                            try {
                                              await unlinkExplorer(explorer.explorer_uuid);
                                              Alert.alert("Succès", `${explorer.name} a été délié.`);
                                              loadExplorers();
                                            } catch (e) {
                                              Alert.alert("Erreur", "Impossible de délier l'explorateur.");
                                            }
                                          }
                                        }
                                      ]
                                    );
                                  }
                                },
                                {
                                  text: "Supprimer",
                                  style: "destructive",
                                  onPress: () => {
                                    Alert.alert(
                                      "Supprimer définitivement ?",
                                      `Toutes les données de ${explorer.name} seront perdues. Cette action est irréversible.`,
                                      [
                                        { text: "Annuler", style: "cancel" },
                                        { 
                                          text: "Supprimer", 
                                          style: "destructive",
                                          onPress: async () => {
                                            try {
                                              await deleteExplorer(explorer.explorer_uuid);
                                              Alert.alert("Succès", `${explorer.name} a été supprimé.`);
                                              loadExplorers();
                                            } catch (e) {
                                              Alert.alert("Erreur", "Impossible de supprimer l'explorateur.");
                                            }
                                          }
                                        }
                                      ]
                                    );
                                  }
                                },
                                { text: "Annuler", style: "cancel" }
                              ]
                            );
                          }}
                          style={{
                            width: 36,
                            height: 36,
                            borderRadius: 10,
                            backgroundColor: '#F1F5F9',
                            justifyContent: 'center',
                            alignItems: 'center',
                          }}
                        >
                          <Ionicons name="ellipsis-vertical" size={18} color="#64748B" />
                        </TouchableOpacity>
                      </View>

                      {/* Stats */}
                      <View style={{ 
                        flexDirection: 'row', 
                        justifyContent: 'space-between',
                        backgroundColor: '#F8FAFC',
                        borderRadius: 14,
                        padding: 14,
                        marginBottom: 16,
                      }}>
                        <View style={{ alignItems: 'center' }}>
                          <Text style={{ fontSize: 22, fontFamily: 'PlusJakartaSans_800ExtraBold', color: '#4F46E5' }}>
                            {explorer.xp_total || 0}
                          </Text>
                          <Text style={{ fontSize: 12, fontFamily: 'PlusJakartaSans_500Medium', color: '#64748B' }}>
                            XP
                          </Text>
                        </View>
                        <View style={{ width: 1, backgroundColor: '#E2E8F0' }} />
                        <View style={{ alignItems: 'center' }}>
                          <Text style={{ fontSize: 22, fontFamily: 'PlusJakartaSans_800ExtraBold', color: '#10B981' }}>
                            {explorer.progress.filter(p => p.evaluationStatus === 'VALIDE' || p.evaluationStatus === 'COMPLETION_IMMEDIATE').length}
                          </Text>
                          <Text style={{ fontSize: 12, fontFamily: 'PlusJakartaSans_500Medium', color: '#64748B' }}>
                            Validés
                          </Text>
                        </View>
                        <View style={{ width: 1, backgroundColor: '#E2E8F0' }} />
                        <View style={{ alignItems: 'center' }}>
                          <Text style={{ fontSize: 22, fontFamily: 'PlusJakartaSans_800ExtraBold', color: '#F59E0B' }}>
                            {pendingCount}
                          </Text>
                          <Text style={{ fontSize: 12, fontFamily: 'PlusJakartaSans_500Medium', color: '#64748B' }}>
                            En attente
                          </Text>
                        </View>
                      </View>

                      {/* Bouton Personnaliser */}
                      <TouchableOpacity 
                        style={{
                          backgroundColor: '#4F46E5',
                          paddingVertical: 14,
                          paddingHorizontal: 20,
                          borderRadius: 14,
                          flexDirection: 'row',
                          justifyContent: 'center',
                          alignItems: 'center',
                          gap: 8,
                        }}
                        onPress={() => {
                          navigation.navigate('AdvancedSettings', {
                            explorerId: explorer.explorer_uuid,
                            explorerName: explorer.name,
                            hasQuestionnaire: explorer.hasParentQuestionnaire,
                          });
                        }}
                      >
                        <Ionicons name="sparkles" size={18} color="#FFFFFF" />
                        <Text style={{ fontSize: 15, fontFamily: 'PlusJakartaSans_600SemiBold', color: '#FFFFFF' }}>
                          {t('mentor.customize')}
                        </Text>
                      </TouchableOpacity>
                    </TouchableOpacity>
                  );
                })
              ) : (
                <View style={{
                  width: '100%',
                  padding: 60,
                  alignItems: 'center',
                  backgroundColor: '#FFFFFF',
                  borderRadius: 24,
                }}>
                  <Ionicons name="people-outline" size={48} color="#D1D5DB" />
                  <Text style={{
                    fontSize: 18,
                    fontFamily: 'PlusJakartaSans_600SemiBold',
                    color: '#9CA3AF',
                    marginTop: 16,
                    textAlign: 'center',
                  }}>
                    {t('mentor.no_explorers')}
                  </Text>
                  <Text style={{
                    fontSize: 14,
                    fontFamily: 'PlusJakartaSans_500Medium',
                    color: '#D1D5DB',
                    marginTop: 8,
                    textAlign: 'center',
                  }}>
                    Cliquez sur "Ajouter" pour créer votre premier explorateur
                  </Text>
                </View>
              )}
            </View>
          </View>
        </ScrollView>
        )
      ) : (
        // ========== VERSION MOBILE (iPhone) ==========
        <>
      {/* Si un explorateur est sélectionné → afficher ses détails plein écran */}
      {selectedExplorer ? (
        renderMobileExplorerDetails()
      ) : (
        /* Sinon → afficher la liste avec header */
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
          {/* Header avec KPIs */}
          {renderListHeader()}

          {/* Liste des explorateurs */}
          <View style={styles.mobileExplorersList}>
            {explorersWithProgress.length > 0 ? (
              explorersWithProgress.map(explorer => renderExplorerListItemMobile(explorer))
            ) : (
              <Text style={styles.mobileExplorersListEmpty}>
                {t('mentor.no_explorers')}
              </Text>
            )}
          </View>
        </ScrollView>
      )}
        </>
      )}
      
      <ExplorerCreationModal
        isVisible={isCreationModalVisible}
        onClose={() => setIsCreationModalVisible(false)}
        onProfileCreated={handleExplorerCreated}
      />
      
      <DiscussionModal
        isVisible={isModalVisible}
        onClose={() => setIsModalVisible(false)}
        questions={currentDiscussionQuestions}
        defiId={currentDefiId}
      />

      {currentProgressItem && (
        <MentorEvaluationModal
          isVisible={isEvaluationModalVisible}
          onClose={handleCloseEvaluation}
          progressItem={currentProgressItem}
          defiTitle={currentDefiTitle}
          defiContent={currentDefiContent}
        />
      )}

      <DailyChallengeViewModal
        isVisible={isDailyChallengeModalVisible}
        onClose={() => {
          setIsDailyChallengeModalVisible(false);
          setSelectedDailyChallenge(null);
        }}
        challenge={selectedDailyChallenge}
      />
    </SafeAreaView>
  );
};

// Styles Premium Data-Driven
const styles = StyleSheet.create({
  safeArea: { 
    flex: 1, 
    backgroundColor: '#F9FAFB', // Gris très clair pour iPad premium
  },
  loadingContainer: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    backgroundColor: '#F9FAFB',
  },
  loadingText: { 
    marginTop: PremiumTheme.spacing.sm, 
    fontSize: PremiumTheme.typography.fontSize.lg, 
    color: PremiumTheme.colors.gray,
  },
  container: {
    flex: 1,
    width: isWeb ? Math.min(width * 0.9, MAX_WIDTH) : '100%',
    alignSelf: 'center',
    padding: isWeb ? 40 : 12,
    paddingTop: isWeb ? 40 : 0,
  },
  // NOUVEAU : Section KPIs
  kpiSection: {
    marginBottom: PremiumTheme.spacing.xxxl,
  },
  welcomeText: {
    fontSize: PremiumTheme.typography.fontSize.xxl,
    fontWeight: PremiumTheme.typography.fontWeight.bold,
    color: PremiumTheme.colors.darkGray,
    marginBottom: PremiumTheme.spacing.lg,
  },
  kpiGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: PremiumTheme.spacing.md,
    marginBottom: PremiumTheme.spacing.lg,
  },
  kpiCard: {
    flex: isWeb ? 0 : 1,
    minWidth: isWeb ? 200 : '48%',
    borderRadius: PremiumTheme.borderRadius.large,
    overflow: 'hidden',
    // Ombres cross-platform
    ...(isWeb 
      ? { boxShadow: '0 4px 12px rgba(0, 0, 0, 0.12)' }
      : {
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.12,
          shadowRadius: 12,
          elevation: 6,
        }
    ),
  },
  kpiGradient: {
    padding: PremiumTheme.spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 120,
  },
  kpiValue: {
    fontSize: PremiumTheme.typography.fontSize.display,
    fontWeight: PremiumTheme.typography.fontWeight.bold,
    color: PremiumTheme.colors.white,
    marginBottom: PremiumTheme.spacing.xs,
  },
  kpiLabel: {
    fontSize: PremiumTheme.typography.fontSize.sm,
    color: PremiumTheme.colors.white,
    opacity: 0.9,
    textAlign: 'center',
  },
  pendingBadge: {
    backgroundColor: '#FEF3C7',
    borderWidth: 2,
    borderColor: PremiumTheme.colors.orange,
    borderRadius: PremiumTheme.borderRadius.large,
    padding: PremiumTheme.spacing.md,
    alignItems: 'center',
  },
  pendingBadgeText: {
    fontSize: PremiumTheme.typography.fontSize.lg,
    fontWeight: PremiumTheme.typography.fontWeight.bold,
    color: PremiumTheme.colors.orange,
  },
  // Section Explorateurs
  explorerManagement: {
    marginBottom: PremiumTheme.spacing.xl,
  },
  managementHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: PremiumTheme.spacing.lg,
  },
  subtitle: { 
    fontSize: PremiumTheme.typography.fontSize.xl, 
    fontWeight: PremiumTheme.typography.fontWeight.bold,
    color: PremiumTheme.colors.darkGray,
  },
  addButton: {
    borderRadius: PremiumTheme.borderRadius.large,
    overflow: 'hidden',
  },
  addButtonGradient: {
    paddingVertical: PremiumTheme.spacing.sm,
    paddingHorizontal: PremiumTheme.spacing.lg,
    alignItems: 'center',
  },
  addButtonText: {
    fontSize: PremiumTheme.typography.fontSize.base,
    fontWeight: PremiumTheme.typography.fontWeight.bold,
    color: PremiumTheme.colors.white,
  },

  listContent: { paddingBottom: PremiumTheme.spacing.xxxl },
  emptyText: { 
    textAlign: 'center', 
    marginTop: 50, 
    fontSize: PremiumTheme.typography.fontSize.lg, 
    color: PremiumTheme.colors.gray,
  },
  
  explorerCard: {
    padding: isWeb ? 25 : 20,
    backgroundColor: PremiumTheme.colors.white,
    borderRadius: PremiumTheme.borderRadius.xlarge,
    marginBottom: PremiumTheme.spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.08)',
    // Ombres cross-platform
    ...(isWeb 
      ? { boxShadow: '0 4px 12px rgba(0, 0, 0, 0.12)' }
      : {
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.12,
          shadowRadius: 12,
          elevation: 6,
        }
    ),
  },
  explorerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: PremiumTheme.spacing.sm,
  },
  explorerName: {
    fontSize: isWeb ? PremiumTheme.typography.fontSize.xxl : PremiumTheme.typography.fontSize.xl,
    fontWeight: PremiumTheme.typography.fontWeight.bold,
    color: PremiumTheme.colors.darkGray,
  },
  xpTotal: {
    fontSize: isWeb ? PremiumTheme.typography.fontSize.lg : PremiumTheme.typography.fontSize.base,
    fontWeight: PremiumTheme.typography.fontWeight.bold,
    color: PremiumTheme.colors.orange,
  },
  explorerID: {
    fontSize: PremiumTheme.typography.fontSize.xs,
    color: PremiumTheme.colors.gray,
    marginBottom: PremiumTheme.spacing.md,
    fontFamily: Platform.select({ web: 'monospace', default: 'System' }),
  },
  
  progressSectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4B5563',
    marginTop: 10,
    marginBottom: 5,
  },
  progressItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
  },
  progressTitle: {
    fontSize: 14,
    color: '#1F2937',
  },
  progressDate: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  emptyProgressText: {
    fontSize: 14,
    color: '#9CA3AF',
    fontStyle: 'italic',
    marginTop: 5,
  },
  noGuideText: {
    fontSize: 12,
    color: '#9CA3AF',
    textAlign: 'right',
    minWidth: 100,
  },

  // Nouveaux styles pour les badges et statuts
  headerRight: {
    alignItems: 'flex-end',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginTop: 4,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  statusPill: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    marginLeft: 8,
  },
  statusPillText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#fff',
  },
  attemptCount: {
    fontSize: 12,
    color: '#F59E0B',
    fontWeight: '600',
    marginTop: 2,
  },
  clickHint: {
    fontSize: 12,
    color: '#4F46E5',
    fontWeight: '600',
    marginTop: 6,
    fontStyle: 'italic',
  },
  buttonGroup: {
    flexDirection: 'column',
    gap: 8,
  },
  trainingStatsContainer: {
    marginTop: 15,
    backgroundColor: '#F9FAFB',
    padding: 15,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#F59E0B',
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  statLabel: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '600',
    flex: 1,
  },
  statValue: {
    fontSize: 16,
    color: '#1F2937',
    fontWeight: '700',
    flex: 1,
    textAlign: 'right',
  },
  trainingStats: {
    marginTop: 10,
    gap: 5,
  },
  statText: {
    fontSize: 14,
    color: '#1F2937',
  },
  noTrainingText: {
    fontSize: 14,
    color: '#9CA3AF',
    fontStyle: 'italic',
    marginTop: 10,
  },
  categorySubtitle: {
    fontSize: 12,
    color: '#6B7280',
    fontStyle: 'italic',
    textAlign: 'center',
    marginTop: -5,
    marginBottom: 10,
  },
  categoryDetailsContainer: {
    marginTop: 15,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  categoryHeader: {
    fontSize: 14,
    fontWeight: '700',
    color: '#3B82F6',
    marginBottom: 10,
  },
  categoryRow: {
    flexDirection: 'column',
    marginBottom: 8,
    paddingLeft: 10,
    borderLeftWidth: 2,
    borderLeftColor: '#D1D5DB',
  },
  categoryLabel: {
    fontSize: 13,
    color: '#1F2937',
    fontWeight: '600',
    marginBottom: 2,
  },
  categoryValue: {
    fontSize: 12,
    color: '#6B7280',
  },
  personalizeBadge: {
    backgroundColor: '#EEF2FF',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 16,
    marginTop: 12,
    borderWidth: 1,
    borderColor: '#C7D2FE',
    alignItems: 'center',
  },
  personalizeBadgeText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4F46E5',
  },
  // Styles pour les défis quotidiens
  challengesContainer: {
    marginTop: 10,
    gap: 12,
  },
  challengeItem: {
    backgroundColor: '#FFFBEB',
    borderRadius: 8,
    padding: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#F59E0B',
  },
  challengeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
    flexWrap: 'wrap',
  },
  challengeTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1F2937',
    flex: 1,
    marginRight: 8,
  },
  challengeStatusBadge: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 12,
  },
  challengeStatusText: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  challengeDate: {
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 4,
  },
  challengeCompletedAt: {
    fontSize: 12,
    color: '#10B981',
    fontWeight: '600',
    marginBottom: 6,
  },
  challengeDescription: {
    fontSize: 13,
    color: '#4B5563',
    lineHeight: 18,
    marginTop: 4,
  },
  viewDetailsText: {
    fontSize: 13,
    color: '#4F46E5',
    fontWeight: '600',
    marginTop: 8,
    textAlign: 'right',
  },
  // Nouveaux styles Mobile pour le layout liste → détails
  mobileExplorersList: {
    marginTop: 20,
  },
  mobileExplorerItem: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  mobileExplorerItemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  mobileExplorerName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
  },
  pendingBadgeSmall: {
    backgroundColor: '#FEF3C7',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  pendingBadgeSmallText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#F59E0B',
  },
  mobileExplorerXP: {
    fontSize: 14,
    color: '#6B7280',
  },
  mobileExplorersListEmpty: {
    textAlign: 'center',
    color: '#9CA3AF',
    fontSize: 16,
    marginTop: 40,
  },
  // Détails mobile (plein écran)
  mobileDetailsContainer: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  mobileDetailsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 4,
    paddingTop: 0,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  mobileBackButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  mobileBackButtonIcon: {
    fontSize: 20,
    color: '#1F2937',
  },
  mobileBackButtonText: {
    fontSize: 15,
    color: '#1F2937',
    fontWeight: '600',
  },
  mobileAdvancedSettingsButton: {
    backgroundColor: '#4F46E5',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  mobileAdvancedSettingsButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  mobileDetailCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    marginTop: 8,
    marginHorizontal: 12,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  mobileDetailHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  mobileDetailExplorerName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1F2937',
  },
  mobileDetailUrgentBadge: {
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#F59E0B',
  },
  mobileDetailUrgentBadgeText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#F59E0B',
  },
  mobileDetailQuickStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  mobileDetailQuickStat: {
    alignItems: 'center',
  },
  mobileDetailQuickStatLabel: {
    fontSize: 11,
    color: '#6B7280',
    textTransform: 'uppercase',
    marginBottom: 4,
    fontWeight: '600',
  },
  mobileDetailQuickStatValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
  },
  mobileDetailStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  mobileDetailStatItem: {
    flex: 1,
  },
  mobileDetailStatLabel: {
    fontSize: 11,
    color: '#6B7280',
    marginBottom: 4,
    fontWeight: '600',
  },
  mobileDetailStatValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
  },
  mobileDetailCardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 12,
  },
  mobileDetailCardEmpty: {
    textAlign: 'center',
    color: '#9CA3AF',
    fontSize: 14,
    paddingVertical: 16,
  },
  // Cartes de défis (mobile)
  mobileChallengeCard: {
    backgroundColor: '#FFFBEB',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    borderLeftWidth: 3,
    borderLeftColor: '#F59E0B',
  },
  mobileChallengeCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 6,
    gap: 8,
  },
  mobileChallengeCardTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1F2937',
    flex: 1,
  },
  mobileChallengeCardBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  mobileChallengeCardBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  mobileChallengeCardDate: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 4,
  },
  mobileChallengeCardCompleted: {
    fontSize: 11,
    color: '#10B981',
    fontWeight: '600',
  },
  mobileChallengeViewDetails: {
    fontSize: 12,
    color: '#4F46E5',
    fontWeight: '600',
    marginTop: 8,
    textAlign: 'right',
  },
  // Cartes de progrès (mobile)
  mobileProgressCard: {
    backgroundColor: '#F9FAFB',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    borderLeftWidth: 3,
    borderLeftColor: '#3B82F6',
  },
  mobileProgressCardUrgent: {
    backgroundColor: '#FEF3C7',
    borderLeftColor: '#F59E0B',
  },
  mobileProgressCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  mobileProgressCardTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1F2937',
  },
  mobileProgressCardBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  mobileProgressCardBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#FFFFFF',
    textTransform: 'uppercase',
  },
  mobileProgressCardDate: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 8,
  },
  mobileProgressCardDateRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  mobileProgressCardDaysAgo: {
    fontSize: 11,
    color: '#F59E0B',
    fontWeight: '600',
    fontStyle: 'italic',
  },
  mobileProgressClickHint: {
    fontSize: 11,
    color: '#4F46E5',
    fontWeight: '600',
    fontStyle: 'italic',
    marginTop: 4,
  },
  mobileProgressCardButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  mobileProgressCardButtonText: {
    fontSize: 13,
    fontWeight: '600',
  },
});

export default MentorDashboardScreen;
