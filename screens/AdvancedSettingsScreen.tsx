// /screens/AdvancedSettingsScreen.tsx

import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform, Switch, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import { LinearGradient } from 'expo-linear-gradient';
import { isAIValidationEnabled, setAIValidationEnabled } from '../services/aiValidatorService';
import { useResponsive } from '../hooks/useResponsive';
import { fetchExplorerProgress, ExplorerProgressItem } from '../services/dataService';
import { MentorEvaluationModal } from '../components/MentorEvaluationModal';
import { supabase } from '../config/supabase';

type Props = NativeStackScreenProps<any, 'AdvancedSettings'>;

const AdvancedSettingsScreen: React.FC<Props> = ({ navigation, route }) => {
  const { t } = useTranslation();
  const { explorerName, explorerId, hasQuestionnaire, mode } = route.params;
  const { isTablet, isDesktop } = useResponsive();
  const isLargeScreen = isTablet || isDesktop;
  const isEvaluateMode = mode === 'evaluate'; // Mode évaluation uniquement
  
  // État pour l'AI validation
  const [aiEnabled, setAiEnabled] = useState(true);
  const [loadingAI, setLoadingAI] = useState(true);
  
  // ✨ NOUVEAU : État pour Défi Show
  const [defiShowEnabled, setDefiShowEnabled] = useState(true);
  const [loadingDefiShow, setLoadingDefiShow] = useState(true);
  
  // État pour les défis (iPad uniquement)
  const [explorerProgress, setExplorerProgress] = useState<ExplorerProgressItem[]>([]);
  const [loadingProgress, setLoadingProgress] = useState(true);
  
  // States pour le modal d'évaluation
  const [isEvaluationModalVisible, setIsEvaluationModalVisible] = useState(false);
  const [currentProgressItem, setCurrentProgressItem] = useState<ExplorerProgressItem | null>(null);
  const [currentDefiTitle, setCurrentDefiTitle] = useState('');
  const [currentDefiContent, setCurrentDefiContent] = useState('');
  
  // Flag pour savoir si des changements ont été faits
  const [hasChanges, setHasChanges] = useState(false);
  
  // Charger le statut AI au montage
  useEffect(() => {
    loadAIStatus();
    loadDefiShowStatus(); // ✨ NOUVEAU
    // Charger les défis uniquement en mode évaluation et sur iPad
    if (isLargeScreen && isEvaluateMode) {
      loadProgress();
    }
  }, [explorerId, isLargeScreen, isEvaluateMode]);
  
  // Prévenir le dashboard au démontage si des changements ont été faits
  useEffect(() => {
    return () => {
      if (hasChanges) {
        // On navigue vers le dashboard avec shouldRefresh
        navigation.navigate('Mentor', { shouldRefresh: true });
      }
    };
  }, [hasChanges, navigation]);
  
  const loadAIStatus = async () => {
    try {
      const status = await isAIValidationEnabled(explorerId);
      setAiEnabled(status);
    } catch (error) {
      console.error('Erreur chargement statut AI:', error);
    } finally {
      setLoadingAI(false);
    }
  };
  
  // ✨ NOUVEAU : Charger le statut Défi Show (MENTOR)
  const loadDefiShowStatus = async () => {
    try {
      const { data, error } = await supabase
        .from('explorers')
        .select('participate_in_live_show')
        .eq('explorer_uuid', explorerId)
        .single();
      
      if (!error && data) {
        setDefiShowEnabled(data.participate_in_live_show ?? true);
      }
    } catch (error) {
      console.error('Erreur chargement statut Défi Show:', error);
    } finally {
      setLoadingDefiShow(false);
    }
  };
  
  const loadProgress = async () => {
    try {
      const progress = await fetchExplorerProgress(explorerId);
      setExplorerProgress(progress);
    } catch (error) {
      console.error('Erreur chargement progression:', error);
    } finally {
      setLoadingProgress(false);
    }
  };
  
  const handleToggleAI = async (value: boolean) => {
    setLoadingAI(true);
    try {
      const success = await setAIValidationEnabled(explorerId, value);
      if (success) {
        setAiEnabled(value);
        Alert.alert(
          t('mentor.ai_settings_updated'),
          value 
            ? t('mentor.ai_enabled_message')
            : t('mentor.ai_disabled_message')
        );
      } else {
        Alert.alert(t('global.error'), t('mentor.ai_update_error'));
      }
    } catch (error) {
      console.error('Erreur toggle AI:', error);
      Alert.alert(t('global.error'), t('mentor.ai_update_error'));
    } finally {
      setLoadingAI(false);
    }
  };
  
  // ✨ NOUVEAU : Toggle Défi Show (MENTOR - a le dernier mot)
  const handleToggleDefiShow = async (value: boolean) => {
    setLoadingDefiShow(true);
    try {
      const { error } = await supabase
        .from('explorers')
        .update({ participate_in_live_show: value })
        .eq('explorer_uuid', explorerId);
      
      if (error) {
        console.error('Erreur mise à jour Défi Show:', error);
        Alert.alert(t('global.error'), t('mentor.defi_show_update_error'));
        setLoadingDefiShow(false);
        return;
      }
      
      setDefiShowEnabled(value);
      Alert.alert(
        t('mentor.settings_updated'),
        value 
          ? t('mentor.defi_show_enabled_message', { name: explorerName })
          : t('mentor.defi_show_disabled_message', { name: explorerName })
      );
    } catch (error) {
      console.error('Erreur toggle Défi Show:', error);
      Alert.alert(t('global.error'), t('mentor.defi_show_update_error'));
    } finally {
      setLoadingDefiShow(false);
    }
  };
  
  // Fonction pour ouvrir l'évaluation d'un défi
  const handleOpenEvaluation = (progress: ExplorerProgressItem) => {
    console.log('📝 Ouverture évaluation pour:', progress.moduleId + '/' + progress.defiId);
    
    // Charger le contenu pédagogique du défi depuis i18n (comme dans MentorDashboardScreen)
    const defiKey = `${progress.moduleId.toLowerCase()}.${progress.defiId}`;
    const content = t(defiKey, { returnObjects: true }) as any;
    
    setCurrentDefiContent(content);
    setCurrentProgressItem(progress);
    const defiTitle = `${progress.moduleId.toUpperCase()}/${progress.defiId.toUpperCase().replace('DEFI', 'D')}`;
    setCurrentDefiTitle(defiTitle);
    setIsEvaluationModalVisible(true);
  };
  
  // Fonction pour fermer le modal d'évaluation
  const handleCloseEvaluation = (shouldRefresh?: boolean) => {
    setIsEvaluationModalVisible(false);
    setCurrentProgressItem(null);
    setCurrentDefiTitle('');
    setCurrentDefiContent('');
    
    // Recharger la progression locale
    loadProgress();
    
    // Si une évaluation a été faite, marquer les changements
    if (shouldRefresh) {
      setHasChanges(true);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={Platform.OS === 'web' ? styles.webContainer : { flex: 1 }}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>
            {isEvaluateMode ? `📋 ${t('mentor.challenges_to_evaluate') || 'Défis à évaluer'}` : `✨ ${t('mentor.customize_for', { name: explorerName })}`}
          </Text>
          <Text style={styles.subtitle}>
            {isEvaluateMode 
              ? `${t('mentor.evaluate_subtitle') || 'Évaluez les défis soumis par'} ${explorerName}` 
              : t('mentor.customize_subtitle')
            }
          </Text>
        </View>

        {/* SECTION DÉFIS À ÉVALUER - UNIQUEMENT iPAD ET MODE ÉVALUATION */}
        {isLargeScreen && isEvaluateMode && (
          <View style={styles.challengesSection}>
            <View style={styles.challengesHeader}>
              <Text style={styles.challengesSectionTitle}>
                ⚡ {t('mentor.challenges_to_evaluate') || 'Défis à évaluer'}
              </Text>
              {!loadingProgress && (
                <View style={[
                  styles.challengesBadge,
                  { backgroundColor: explorerProgress.filter(p => p.evaluationStatus === 'SOUMIS').length > 0 ? '#FEF3C7' : '#D1FAE5' }
                ]}>
                  <Text style={[
                    styles.challengesBadgeText,
                    { color: explorerProgress.filter(p => p.evaluationStatus === 'SOUMIS').length > 0 ? '#F59E0B' : '#10B981' }
                  ]}>
                    {explorerProgress.filter(p => p.evaluationStatus === 'SOUMIS').length}
                  </Text>
                </View>
              )}
            </View>
            
            {loadingProgress ? (
              <View style={styles.challengesLoading}>
                <ActivityIndicator size="large" color="#10B981" />
              </View>
            ) : (
              <>
                {explorerProgress.filter(p => p.evaluationStatus === 'SOUMIS').length > 0 ? (
                  <View style={styles.challengesGrid}>
                    {explorerProgress
                      .filter(p => p.evaluationStatus === 'SOUMIS')
                      .sort((a, b) => new Date(a.completedAt).getTime() - new Date(b.completedAt).getTime())
                      .map((item, index) => {
                        // Récupérer le titre du défi depuis i18n
                        const defiKey = `${item.moduleId.toLowerCase()}.${item.defiId}.titre`;
                        const defiTitle = t(defiKey);
                        const displayTitle = defiTitle !== defiKey ? defiTitle : `Défi ${item.defiId.replace('defi', '')}`;
                        const daysAgo = Math.floor((Date.now() - new Date(item.completedAt).getTime()) / (1000 * 60 * 60 * 24));
                        
                        return (
                          <TouchableOpacity
                            key={item.id || index}
                            style={styles.challengeCard}
                            onPress={() => handleOpenEvaluation(item)}
                            activeOpacity={0.7}
                          >
                            <LinearGradient
                              colors={['#FBBF24', '#F59E0B']}
                              start={{ x: 0, y: 0 }}
                              end={{ x: 1, y: 0 }}
                              style={styles.challengeCardBand}
                            />
                            
                            <View style={styles.challengeCardContent}>
                              <View style={styles.challengeCardHeader}>
                                <View style={styles.challengeCardModuleBadge}>
                                  <Text style={styles.challengeCardModuleText}>
                                    {item.moduleId.toUpperCase()}
                                  </Text>
                                </View>
                                {daysAgo > 2 && (
                                  <View style={styles.challengeCardUrgent}>
                                    <Text style={styles.challengeCardUrgentText}>
                                      🔥 {daysAgo}j
                                    </Text>
                                  </View>
                                )}
                              </View>

                              <Text style={styles.challengeCardTitle} numberOfLines={2}>
                                {displayTitle}
                              </Text>

                              <View style={styles.challengeCardMeta}>
                                <Text style={styles.challengeCardMetaLabel}>📅 Soumis</Text>
                                <Text style={styles.challengeCardMetaValue}>
                                  {new Date(item.completedAt).toLocaleDateString('fr-FR', {
                                    day: 'numeric',
                                    month: 'short',
                                  })} • {new Date(item.completedAt).toLocaleTimeString('fr-FR', {
                                    hour: '2-digit',
                                    minute: '2-digit'
                                  })}
                                </Text>
                              </View>

                              <View style={styles.challengeCardButton}>
                                <Text style={styles.challengeCardButtonText}>
                                  ⚡ Évaluer
                                </Text>
                              </View>
                            </View>
                          </TouchableOpacity>
                        );
                      })}
                  </View>
                ) : (
                  <View style={styles.challengesEmpty}>
                    <Text style={styles.challengesEmptyIcon}>✅</Text>
                    <Text style={styles.challengesEmptyText}>
                      Tous les défis sont évalués !
                    </Text>
                    <Text style={styles.challengesEmptySubtext}>
                      Aucun défi en attente d'évaluation pour {explorerName}
                    </Text>
                  </View>
                )}
              </>
            )}
          </View>
        )}

        {/* OPTIONS DE CONFIGURATION - Cachées en mode évaluation */}
        {!isEvaluateMode && (
          <>
        {/* Option 1 : Questionnaire */}
        <TouchableOpacity
          style={styles.optionCard}
          onPress={() => {
            navigation.navigate('ParentQuestionnaire', { 
              explorerId,
              explorerName 
            });
          }}
        >
          <View style={styles.optionHeader}>
            <View style={styles.optionIcon}>
              <Text style={styles.optionIconText}>📝</Text>
            </View>
            <View style={styles.optionContent}>
              <Text style={styles.optionTitle}>
                {hasQuestionnaire ? t('mentor.modify_questionnaire') : t('mentor.complete_questionnaire')}
              </Text>
              {hasQuestionnaire && (
                <View style={styles.completedBadge}>
                  <Text style={styles.completedBadgeText}>✓ {t('mentor.completed')}</Text>
                </View>
              )}
            </View>
            <Text style={styles.optionArrow}>→</Text>
          </View>
          <Text style={styles.optionDescription}>
            {t('mentor.questionnaire_description')}
          </Text>
        </TouchableOpacity>

        {/* Option 2 : Créer un défi quotidien */}
        <TouchableOpacity
          style={[styles.optionCard, styles.optionCardHighlight]}
          onPress={() => {
            navigation.navigate('CreateDailyChallenge', { 
              explorerId,
              explorerName 
            });
          }}
        >
          <View style={styles.optionHeader}>
            <View style={[styles.optionIcon, styles.optionIconHighlight]}>
              <Text style={styles.optionIconText}>📅</Text>
            </View>
            <View style={styles.optionContent}>
              <Text style={styles.optionTitle}>
                {t('mentor.propose_daily_challenge')}
              </Text>
              <View style={styles.newBadge}>
                <Text style={styles.newBadgeText}>✨ {t('mentor.new_feature')}</Text>
              </View>
            </View>
            <Text style={styles.optionArrow}>→</Text>
          </View>
          <Text style={styles.optionDescription}>
            {t('mentor.daily_challenge_description')}
          </Text>
        </TouchableOpacity>

        {/* Option 3 : Configuration AI Validator */}
        <View style={styles.optionCard}>
          <View style={styles.optionHeader}>
            <View style={[styles.optionIcon, { backgroundColor: '#F3E8FF' }]}>
              <Text style={styles.optionIconText}>🤖</Text>
            </View>
            <View style={styles.optionContent}>
              <Text style={styles.optionTitle}>
                {t('mentor.ai_validation_title') || 'Validation par IA'}
              </Text>
              <View style={[styles.newBadge, { backgroundColor: '#F3E8FF' }]}>
                <Text style={[styles.newBadgeText, { color: '#9333EA' }]}>
                  ✨ {t('mentor.beta') || 'Bêta'}
                </Text>
              </View>
            </View>
            {loadingAI ? (
              <ActivityIndicator size="small" color="#9333EA" />
            ) : (
              <Switch
                value={aiEnabled}
                onValueChange={handleToggleAI}
                trackColor={{ false: '#D1D5DB', true: '#C4B5FD' }}
                thumbColor={aiEnabled ? '#9333EA' : '#F9FAFB'}
              />
            )}
          </View>
          <Text style={styles.optionDescription}>
            {aiEnabled 
              ? (t('mentor.ai_enabled_description') || "L'IA valide automatiquement les défis et génère des feedbacks personnalisés. Vous pouvez toujours corriger ou ajouter vos commentaires.")
              : (t('mentor.ai_disabled_description') || "Vous validez manuellement chaque défi soumis par l'explorateur.")
            }
          </Text>
          
          {/* Stats AI (si disponible) */}
          {aiEnabled && (
            <View style={styles.aiStatsContainer}>
              <Text style={styles.aiStatsTitle}>💡 {t('mentor.ai_benefits') || 'Avantages'}</Text>
              <Text style={styles.aiStatItem}>• Feedback immédiat pour l'explorateur</Text>
              <Text style={styles.aiStatItem}>• Personnalisé selon le questionnaire parent</Text>
              <Text style={styles.aiStatItem}>• Vous gardez le contrôle final</Text>
            </View>
          )}
        </View>

        {/* Option 4 : Défi Show */}
        <View style={styles.optionCard}>
          <View style={styles.optionHeader}>
            <View style={[styles.optionIcon, { backgroundColor: '#FEF3C7' }]}>
              <Text style={styles.optionIconText}>🎬</Text>
            </View>
            <View style={styles.optionContent}>
              <Text style={styles.optionTitle}>
                {t('mentor.defi_show_title')}
              </Text>
              <View style={[styles.newBadge, { backgroundColor: '#FEF3C7' }]}>
                <Text style={[styles.newBadgeText, { color: '#F59E0B' }]}>
                  ✨ Hebdo
                </Text>
              </View>
            </View>
            {loadingDefiShow ? (
              <ActivityIndicator size="small" color="#F59E0B" />
            ) : (
              <Switch
                value={defiShowEnabled}
                onValueChange={handleToggleDefiShow}
                trackColor={{ false: '#D1D5DB', true: '#FCD34D' }}
                thumbColor={defiShowEnabled ? '#F59E0B' : '#F9FAFB'}
              />
            )}
          </View>
          <Text style={styles.optionDescription}>
            {defiShowEnabled 
              ? t('mentor.defi_show_enabled_description', { name: explorerName })
              : t('mentor.defi_show_disabled_description', { name: explorerName })
            }
          </Text>
          
          {/* Info Défi Show */}
          {defiShowEnabled && (
            <View style={[styles.aiStatsContainer, { backgroundColor: '#FFFBEB', borderColor: '#FCD34D' }]}>
              <Text style={[styles.aiStatsTitle, { color: '#92400E' }]}>🎬 {t('mentor.defi_show_info')}</Text>
              <Text style={[styles.aiStatItem, { color: '#78350F' }]}>• {t('mentor.defi_show_benefit_1')}</Text>
              <Text style={[styles.aiStatItem, { color: '#78350F' }]}>• {t('mentor.defi_show_benefit_2')}</Text>
              <Text style={[styles.aiStatItem, { color: '#78350F' }]}>• {t('mentor.defi_show_benefit_3')}</Text>
            </View>
          )}
        </View>

        {/* Info Card */}
        <View style={styles.infoCard}>
          <Text style={styles.infoIcon}>💡</Text>
          <Text style={styles.infoText}>
            {t('mentor.advanced_settings_info')}
          </Text>
        </View>
          </>
        )}
      </ScrollView>
      </View>
      
      {/* Modal d'évaluation */}
      {currentProgressItem && (
        <MentorEvaluationModal
          isVisible={isEvaluationModalVisible}
          onClose={handleCloseEvaluation}
          progressItem={currentProgressItem}
          defiTitle={currentDefiTitle}
          defiContent={currentDefiContent}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  webContainer: {
    flex: 1,
    width: '100%',
    maxWidth: 1200,
    alignSelf: 'center',
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 15,
  },
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 18,
    color: '#6B7280',
  },
  optionCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  optionCardHighlight: {
    borderColor: '#F59E0B',
    backgroundColor: '#FFFBEB',
  },
  optionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  optionIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#EEF2FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  optionIconHighlight: {
    backgroundColor: '#FEF3C7',
  },
  optionIconText: {
    fontSize: 28,
  },
  optionContent: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 6,
  },
  optionDescription: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
  },
  completedBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#D1FAE5',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  completedBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#10B981',
  },
  newBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  newBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#F59E0B',
  },
  optionArrow: {
    fontSize: 28,
    color: '#9CA3AF',
    marginLeft: 8,
  },
  infoCard: {
    flexDirection: 'row',
    backgroundColor: '#EBF5FF',
    padding: 16,
    borderRadius: 12,
    marginTop: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#3B82F6',
  },
  infoIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    color: '#1E40AF',
    lineHeight: 20,
  },
  aiStatsContainer: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  aiStatsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  aiStatItem: {
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 4,
    lineHeight: 18,
  },
  // Styles pour la section des défis (iPad)
  challengesSection: {
    backgroundColor: '#FFFFFF',
    padding: 24,
    borderRadius: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.06)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  challengesHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  challengesSectionTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: '#1F2937',
  },
  challengesBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  challengesBadgeText: {
    fontSize: 14,
    fontWeight: '700',
  },
  challengesLoading: {
    alignItems: 'center',
    padding: 40,
  },
  challengesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  challengeCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  challengeCardBand: {
    height: 6,
    width: '100%',
  },
  challengeCardContent: {
    padding: 16,
  },
  challengeCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  challengeCardModuleBadge: {
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  challengeCardModuleText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#4F46E5',
  },
  challengeCardUrgent: {
    backgroundColor: '#FEE2E2',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  challengeCardUrgentText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#DC2626',
  },
  challengeCardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 12,
    lineHeight: 22,
  },
  challengeCardMeta: {
    marginBottom: 16,
  },
  challengeCardMetaLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#6B7280',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  challengeCardMetaValue: {
    fontSize: 13,
    fontWeight: '500',
    color: '#374151',
  },
  challengeCardButton: {
    backgroundColor: '#F59E0B',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  challengeCardButtonText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  challengesEmpty: {
    padding: 40,
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderRadius: 16,
  },
  challengesEmptyIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  challengesEmptyText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#10B981',
    marginBottom: 8,
  },
  challengesEmptySubtext: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
  },
});

export default AdvancedSettingsScreen;

