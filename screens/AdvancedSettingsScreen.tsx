// /screens/AdvancedSettingsScreen.tsx

import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform, Switch, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import { LinearGradient } from 'expo-linear-gradient';
import { isAIValidationEnabled, setAIValidationEnabled } from '../services/aiValidatorService';

type Props = NativeStackScreenProps<any, 'AdvancedSettings'>;

const AdvancedSettingsScreen: React.FC<Props> = ({ navigation, route }) => {
  const { t } = useTranslation();
  const { explorerName, explorerId, hasQuestionnaire} = route.params;
  
  // État pour l'AI validation
  const [aiEnabled, setAiEnabled] = useState(true);
  const [loadingAI, setLoadingAI] = useState(true);
  
  // Charger le statut AI au montage
  useEffect(() => {
    loadAIStatus();
  }, [explorerId]);
  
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

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>✨ {t('mentor.customize_for', { name: explorerName })}</Text>
          <Text style={styles.subtitle}>{t('mentor.customize_subtitle')}</Text>
        </View>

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

        {/* Info Card */}
        <View style={styles.infoCard}>
          <Text style={styles.infoIcon}>💡</Text>
          <Text style={styles.infoText}>
            {t('mentor.advanced_settings_info')}
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F9FAFB',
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
});

export default AdvancedSettingsScreen;

