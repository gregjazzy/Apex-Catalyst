// /screens/MentorDashboardScreen.tsx

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { View, Text, Button, StyleSheet, Platform, Dimensions, FlatList, ActivityIndicator, Alert, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';
import * as Animatable from 'react-native-animatable';
import { useTranslation } from 'react-i18next';
import { useFocusEffect } from '@react-navigation/native';
import { useAuth } from '../hooks/useAuth';
import { useResponsive } from '../hooks/useResponsive';
import { DiscussionModal } from '../components/DiscussionModal';
import { ExplorerCreationModal } from '../components/ExplorerCreationModal';
import { MentorEvaluationModal } from '../components/MentorEvaluationModal';
import { DailyChallengeViewModal } from '../components/DailyChallengeViewModal';
import { fetchMentorExplorers, ExplorerProfile, fetchExplorerProgress, ExplorerProgressItem, fetchAllExplorerSpeedDrillStats, SpeedDrillStats, hasParentCompletedQuestionnaire, fetchExplorerRecentChallenges, ExplorerDailyChallenge } from '../services/dataService';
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

const MentorDashboardScreen: React.FC<NativeStackScreenProps<any, 'Mentor'>> = ({ navigation }) => {
  const { t, i18n } = useTranslation();
  const { user, logout } = useAuth();
  const { isLargeScreen } = useResponsive();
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

  // Recharger les données à chaque fois que l'écran devient focus
  useFocusEffect(
    useCallback(() => {
      if (user) {
        loadExplorers();
      }
    }, [user, loadExplorers])
  );

  // Forcer le re-render quand la langue change
  useEffect(() => {
  }, [i18n.language]);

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

  // Obtenir l'explorateur sélectionné
  const selectedExplorer = useMemo(() => {
    if (!selectedExplorerId) return null;
    return explorersWithProgress.find(exp => exp.explorer_uuid === selectedExplorerId) || null;
  }, [selectedExplorerId, explorersWithProgress]);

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
    if (shouldRefresh) {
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
        {/* Header avec bouton retour */}
        <View style={styles.mobileDetailsHeader}>
          <TouchableOpacity onPress={handleBackToList} style={styles.mobileBackButton}>
            <Text style={styles.mobileBackButtonText}>← {t('global.back')}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.mobileAdvancedSettingsButton}
            onPress={() => {
              navigation.navigate('AdvancedSettings', {
                explorerId: selectedExplorer.explorer_uuid,
                explorerName: selectedExplorer.name,
                hasQuestionnaire: selectedExplorer.hasParentQuestionnaire,
              });
            }}
          >
            <Text style={styles.mobileAdvancedSettingsButtonText}>✨ {t('mentor.customize')}</Text>
          </TouchableOpacity>
        </View>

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
          style={styles.personalizeBadge}
          onPress={() => {
            navigation.navigate('AdvancedSettings', {
              explorerId: item.explorer_uuid,
              explorerName: item.name,
              hasQuestionnaire: item.hasParentQuestionnaire,
            });
          }}
        >
          <Text style={styles.personalizeBadgeText}>
            ✨ {t('mentor.customize')}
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
  
  // Composant Header pour le FlatList (KPIs + Tabs)
  const renderExplorerCardIpad = (explorer: ExplorerProfileWithProgress) => {
    const pendingCount = explorer.progress.filter(p => p.evaluationStatus === 'SOUMIS').length;
    const validatedCount = explorer.progress.filter(p => 
      p.evaluationStatus === 'VALIDE' || p.evaluationStatus === 'COMPLETION_IMMEDIATE'
    ).length;
    const totalProgress = explorer.progress.length;
    
    // Calcul de la dernière activité
    const getLastActivity = () => {
      if (!explorer.progress || explorer.progress.length === 0) return "Aucune activité";
      const lastDate = new Date(Math.max(...explorer.progress.map(p => new Date(p.completedAt).getTime())));
      const days = Math.floor((Date.now() - lastDate.getTime()) / (1000 * 60 * 60 * 24));
      if (days === 0) return "🟢 Actif aujourd'hui";
      if (days === 1) return "🟡 Actif il y a 1 jour";
      if (days <= 3) return `🟡 Actif il y a ${days} jours`;
      return `🔴 Actif il y a ${days} jours`;
    };
    
    const progressPercent = totalProgress > 0 ? Math.round((validatedCount / totalProgress) * 100) : 0;
    
    return (
      <TouchableOpacity
        key={explorer.explorer_uuid}
        style={{
          width: 'calc(50% - 10px)', // 2 colonnes avec gap de 20px
          minWidth: '48%',
          backgroundColor: '#FFFFFF',
          borderRadius: 20,
          padding: 24,
          marginBottom: 0,
          borderWidth: 1,
          borderColor: 'rgba(0, 0, 0, 0.06)',
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.08,
          shadowRadius: 12,
          elevation: 4,
        }}
        onPress={() => navigation.navigate('AdvancedSettings', {
          explorerId: explorer.explorer_uuid,
          explorerName: explorer.name,
          hasQuestionnaire: explorer.hasParentQuestionnaire,
        })}
        activeOpacity={0.8}
      >
        {/* Header : Nom + Badge Soumissions */}
        <View style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 16,
        }}>
          <Text style={{
            fontSize: 20,
            fontWeight: '800',
            color: '#1F2937',
            flex: 1,
          }} numberOfLines={1}>
            {explorer.name}
          </Text>
          {pendingCount > 0 && (
            <View style={{
              backgroundColor: '#FEF3C7',
              borderRadius: 12,
              paddingHorizontal: 12,
              paddingVertical: 6,
              borderWidth: 2,
              borderColor: '#F59E0B',
            }}>
              <Text style={{
                fontSize: 14,
                fontWeight: '700',
                color: '#F59E0B',
              }}>
                🔴 {pendingCount}
              </Text>
            </View>
          )}
        </View>

        {/* Badge dernière activité */}
        <Text style={{
          fontSize: 13,
          color: '#6B7280',
          marginBottom: 16,
          fontWeight: '500',
        }}>
          {getLastActivity()}
        </Text>

        {/* Barre de progression XP */}
        <View style={{ marginBottom: 20 }}>
          <View style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginBottom: 8,
          }}>
            <Text style={{ fontSize: 13, color: '#6B7280', fontWeight: '600' }}>
              Progression
            </Text>
            <Text style={{ fontSize: 13, color: '#10B981', fontWeight: '700' }}>
              {progressPercent}%
            </Text>
          </View>
          <View style={{
            height: 8,
            backgroundColor: '#F3F4F6',
            borderRadius: 4,
            overflow: 'hidden',
          }}>
            <View style={{
              height: '100%',
              width: `${progressPercent}%`,
              backgroundColor: '#10B981',
              borderRadius: 4,
            }} />
          </View>
        </View>

        {/* Stats Rapides */}
        <View style={{
          flexDirection: 'row',
          justifyContent: 'space-around',
          paddingTop: 16,
          borderTopWidth: 1,
          borderTopColor: '#F3F4F6',
        }}>
          <View style={{ alignItems: 'center' }}>
            <Text style={{ fontSize: 12, color: '#9CA3AF', marginBottom: 4, fontWeight: '500' }}>
              PIN
            </Text>
            <Text style={{ fontSize: 18, fontWeight: '800', color: '#4F46E5' }}>
              {explorer.pin_code}
            </Text>
          </View>
          <View style={{ alignItems: 'center' }}>
            <Text style={{ fontSize: 12, color: '#9CA3AF', marginBottom: 4, fontWeight: '500' }}>
              XP
            </Text>
            <Text style={{ fontSize: 18, fontWeight: '800', color: '#F59E0B' }}>
              {explorer.xp_total}
            </Text>
          </View>
          <View style={{ alignItems: 'center' }}>
            <Text style={{ fontSize: 12, color: '#9CA3AF', marginBottom: 4, fontWeight: '500' }}>
              Validés
            </Text>
            <Text style={{ fontSize: 18, fontWeight: '800', color: '#10B981' }}>
              {validatedCount}
            </Text>
          </View>
        </View>

        {/* Bouton d'action visuel */}
        <View style={{
          marginTop: 16,
          paddingTop: 16,
          borderTopWidth: 1,
          borderTopColor: '#F3F4F6',
          alignItems: 'center',
        }}>
          <Text style={{
            fontSize: 14,
            color: '#10B981',
            fontWeight: '700',
          }}>
            👁️ Voir les détails →
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  const renderListHeader = () => (
    <>
      {/* NOUVEAU : Section KPIs Premium pour parents */}
      <Animatable.View animation="fadeInDown" duration={600} style={styles.kpiSection}>
        <Text style={styles.welcomeText}>👋 {t('mentor.hello_mentor')}, {mentorName}</Text>
        
        <View style={styles.kpiGrid}>
          {/* KPI 1 : Explorateurs */}
          <View style={styles.kpiCard}>
            <LinearGradient
              colors={['#4F46E5', '#7C3AED']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.kpiGradient}
            >
              <Text style={styles.kpiValue}>{totalExplorers}</Text>
              <Text style={styles.kpiLabel}>{t('mentor.explorers')}</Text>
            </LinearGradient>
          </View>
          
          {/* KPI 2 : XP Total */}
          <View style={styles.kpiCard}>
            <LinearGradient
              colors={['#F59E0B', '#F97316']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.kpiGradient}
            >
              <Text style={styles.kpiValue}>{totalXP}</Text>
              <Text style={styles.kpiLabel}>{t('mentor.total_xp')}</Text>
            </LinearGradient>
          </View>
          
          {/* KPI 3 : Défis validés */}
          <View style={styles.kpiCard}>
            <LinearGradient
              colors={['#10B981', '#059669']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.kpiGradient}
            >
              <Text style={styles.kpiValue}>{completedChallenges}</Text>
              <Text style={styles.kpiLabel}>{t('mentor.validated_challenges')}</Text>
            </LinearGradient>
          </View>
          
          {/* KPI 4 : Performance Speed Drills */}
          <View style={styles.kpiCard}>
            <LinearGradient
              colors={['#3B82F6', '#2563EB']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.kpiGradient}
            >
              <Text style={styles.kpiValue}>{avgAccuracy}%</Text>
              <Text style={styles.kpiLabel}>{t('mentor.avg_speed_drills')}</Text>
            </LinearGradient>
          </View>
        </View>
        
        {/* Badge "À évaluer" si nécessaire */}
        {totalPendingCount > 0 && (
          <Animatable.View animation="pulse" iterationCount="infinite" duration={2000}>
            <TouchableOpacity 
              style={styles.pendingBadge}
              onPress={() => setFilterStatus('PENDING')}
            >
              <Text style={styles.pendingBadgeText}>
                ⚠️ {t('mentor.status_pending_review', { count: totalPendingCount, plural: totalPendingCount > 1 ? 's' : '' })}
              </Text>
            </TouchableOpacity>
          </Animatable.View>
        )}
      </Animatable.View>

      {/* Section Gestion des Explorateurs */}
      <View style={styles.explorerManagement}>
        <View style={styles.managementHeader}>
          <Text style={styles.subtitle}>
            {t('mentor.explorers')}
          </Text>
          <TouchableOpacity 
            style={styles.addButton} 
            onPress={() => setIsCreationModalVisible(true)}
          >
            <LinearGradient
              colors={PremiumTheme.gradients.primary.colors}
              start={PremiumTheme.gradients.primary.start}
              end={PremiumTheme.gradients.primary.end}
              style={styles.addButtonGradient}
            >
              <Text style={styles.addButtonText}>{t('mentor.add_button')}</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    </>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      {isLargeScreen ? (
        // ========== VERSION iPad ==========
        <ScrollView style={[styles.container, { maxWidth: 1400 }]} showsVerticalScrollIndicator={false}>
          {/* Header avec KPIs */}
          {renderListHeader()}

          {/* Liste des explorateurs en 2 colonnes */}
          <View style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            gap: 20,
            marginBottom: 40,
          }}>
            {explorersWithProgress.length > 0 ? (
              explorersWithProgress.map(explorer => renderExplorerCardIpad(explorer))
            ) : (
              <Text style={styles.mobileExplorersListEmpty}>
                {t('mentor.no_explorers')}
              </Text>
            )}
          </View>
        </ScrollView>
      ) : (
        // ========== VERSION MOBILE (inchangé) ==========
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
    backgroundColor: PremiumTheme.colors.lightGray,
  },
  loadingContainer: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    backgroundColor: PremiumTheme.colors.lightGray,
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
    padding: isWeb ? 40 : 20,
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
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  mobileBackButton: {
    padding: 8,
  },
  mobileBackButtonText: {
    fontSize: 16,
    color: '#4F46E5',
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
    padding: 16,
    margin: 16,
    marginBottom: 12,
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
