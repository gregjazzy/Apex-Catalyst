// /screens/CreateDailyChallengeScreen.tsx

import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, TextInput, Alert, ActivityIndicator, Platform, Modal } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import { createCustomDailyChallenge } from '../services/dataService';

type Props = NativeStackScreenProps<any, 'CreateDailyChallenge'>;

// Thèmes disponibles pour les défis quotidiens
const DAILY_CHALLENGE_THEMES = [
  { 
    key: 'communication', 
    icon: '💬', 
    labelFr: 'Communication', 
    labelEn: 'Communication',
    descriptionFr: 'Apprendre à écouter, s\'exprimer, poser des questions',
    descriptionEn: 'Learn to listen, express yourself, ask questions'
  },
  { 
    key: 'autonomie', 
    icon: '🎯', 
    labelFr: 'Autonomie', 
    labelEn: 'Autonomy',
    descriptionFr: 'Prendre des décisions, être responsable, se débrouiller',
    descriptionEn: 'Make decisions, be responsible, manage on your own'
  },
  { 
    key: 'creativite', 
    icon: '🎨', 
    labelFr: 'Créativité', 
    labelEn: 'Creativity',
    descriptionFr: 'Imaginer, créer, innover, penser différemment',
    descriptionEn: 'Imagine, create, innovate, think differently'
  },
  { 
    key: 'empathie', 
    icon: '❤️', 
    labelFr: 'Empathie', 
    labelEn: 'Empathy',
    descriptionFr: 'Comprendre les autres, aider, partager, être bienveillant',
    descriptionEn: 'Understand others, help, share, be kind'
  },
  { 
    key: 'perseverance', 
    icon: '💪', 
    labelFr: 'Persévérance', 
    labelEn: 'Perseverance',
    descriptionFr: 'Ne pas abandonner, faire des efforts, s\'améliorer',
    descriptionEn: 'Don\'t give up, make efforts, improve yourself'
  },
  { 
    key: 'organisation', 
    icon: '📋', 
    labelFr: 'Organisation', 
    labelEn: 'Organization',
    descriptionFr: 'Ranger, planifier, gérer son temps efficacement',
    descriptionEn: 'Tidy up, plan, manage time effectively'
  },
  { 
    key: 'curiosite', 
    icon: '🔍', 
    labelFr: 'Curiosité', 
    labelEn: 'Curiosity',
    descriptionFr: 'Explorer, découvrir, poser des questions, apprendre',
    descriptionEn: 'Explore, discover, ask questions, learn'
  },
  { 
    key: 'sante', 
    icon: '🏃', 
    labelFr: 'Santé & Bien-être', 
    labelEn: 'Health & Wellness',
    descriptionFr: 'Bouger, manger sainement, prendre soin de soi',
    descriptionEn: 'Move, eat healthy, take care of yourself'
  },
];

const CreateDailyChallengeScreen: React.FC<Props> = ({ navigation, route }) => {
  const { t, i18n } = useTranslation();
  const { explorerName, explorerId } = route.params;

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [theme, setTheme] = useState('communication'); // Thème par défaut
  const [leconStrategique, setLeconStrategique] = useState('');
  const [conseilContinuite, setConseilContinuite] = useState('');
  const [impactLongTerme, setImpactLongTerme] = useState(['', '', '']);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isThemeModalVisible, setIsThemeModalVisible] = useState(false);

  const handleSave = async () => {
    if (!title || !description) {
      Alert.alert(
        t('global.error'),
        t('mentor.daily_challenge_required_fields')
      );
      return;
    }

    setIsSubmitting(true);

    try {
      // Filtrer les impacts non vides
      const impacts = impactLongTerme.filter(impact => impact.trim() !== '');

      const result = await createCustomDailyChallenge({
        explorerId,
        title,
        description,
        theme,
        leconStrategique: leconStrategique || undefined,
        conseilContinuite: conseilContinuite || undefined,
        impactLongTerme: impacts.length > 0 ? impacts : undefined,
      });

      if (result.success) {
        // Extraire la date du défi créé depuis les logs ou calculer
        const successMessage = t('mentor.daily_challenge_created_success_with_info');
        
        Alert.alert(
          t('global.success'),
          successMessage,
          [
            {
              text: t('global.ok'),
              onPress: () => {
                // Retour à la page précédente (Réglages avancés)
                navigation.goBack();
              },
            },
          ]
        );
      } else {
        Alert.alert(
          t('global.error'),
          result.error || t('mentor.daily_challenge_create_error')
        );
      }
    } catch (error: any) {
      console.error('Erreur création défi:', error);
      Alert.alert(
        t('global.error'),
        error.message || t('mentor.daily_challenge_create_error')
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const getSelectedTheme = () => {
    const selectedTheme = DAILY_CHALLENGE_THEMES.find(t => t.key === theme);
    return selectedTheme ? (i18n.language === 'fr' ? selectedTheme.labelFr : selectedTheme.labelEn) : '';
  };

  const handleSelectTheme = (themeKey: string) => {
    setTheme(themeKey);
    setIsThemeModalVisible(false);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>📅 {t('mentor.create_daily_challenge')}</Text>
          <Text style={styles.subtitle}>{t('mentor.for')} {explorerName}</Text>
        </View>

        {/* Info Card */}
        <View style={styles.infoCard}>
          <Text style={styles.infoIcon}>💡</Text>
          <Text style={styles.infoText}>
            {t('mentor.daily_challenge_create_info')}
          </Text>
        </View>

        {/* Formulaire */}
        <View style={styles.form}>
          {/* Titre du défi */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>
              {t('mentor.daily_challenge_title')} <Text style={styles.required}>*</Text>
            </Text>
            <TextInput
              style={styles.input}
              value={title}
              onChangeText={setTitle}
              placeholder={t('mentor.daily_challenge_title_placeholder')}
              placeholderTextColor="#9CA3AF"
            />
          </View>

          {/* Thème du défi */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>
              {t('mentor.daily_challenge_theme')} <Text style={styles.required}>*</Text>
            </Text>
            <TouchableOpacity
              style={styles.themeSelector}
              onPress={() => setIsThemeModalVisible(true)}
            >
              <View style={styles.themeSelectorContent}>
                <Text style={styles.themeSelectorIcon}>
                  {DAILY_CHALLENGE_THEMES.find(t => t.key === theme)?.icon}
                </Text>
                <Text style={styles.themeSelectorText}>{getSelectedTheme()}</Text>
              </View>
              <Text style={styles.themeSelectorArrow}>▼</Text>
            </TouchableOpacity>
          </View>

          {/* Description / Instructions */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>
              {t('mentor.daily_challenge_instructions')} <Text style={styles.required}>*</Text>
            </Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={description}
              onChangeText={setDescription}
              placeholder={t('mentor.daily_challenge_instructions_placeholder')}
              placeholderTextColor="#9CA3AF"
              multiline
              numberOfLines={4}
            />
          </View>

          {/* Section Pédagogique (ce que verra l'enfant) */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>📚 {t('mentor.pedagogical_section')}</Text>
            <Text style={styles.sectionSubtitle}>{t('mentor.pedagogical_section_description')}</Text>
          </View>

          {/* Leçon Stratégique */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>
              {t('mentor.strategic_lesson_title')}
            </Text>
            <Text style={styles.helperText}>{t('mentor.strategic_lesson_helper')}</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={leconStrategique}
              onChangeText={setLeconStrategique}
              placeholder={t('mentor.strategic_lesson_placeholder')}
              placeholderTextColor="#9CA3AF"
              multiline
              numberOfLines={3}
            />
          </View>

          {/* Conseil de Continuité */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>
              {t('mentor.continuity_advice_title')}
            </Text>
            <Text style={styles.helperText}>{t('mentor.continuity_advice_helper')}</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={conseilContinuite}
              onChangeText={setConseilContinuite}
              placeholder={t('mentor.continuity_advice_placeholder')}
              placeholderTextColor="#9CA3AF"
              multiline
              numberOfLines={3}
            />
          </View>

          {/* Impact à Long Terme */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>
              {t('mentor.long_term_impact_title')}
            </Text>
            <Text style={styles.helperText}>{t('mentor.long_term_impact_helper')}</Text>
            {impactLongTerme.map((impact, index) => (
              <TextInput
                key={index}
                style={[styles.input, styles.inputSmall]}
                value={impact}
                onChangeText={(text) => {
                  const newImpact = [...impactLongTerme];
                  newImpact[index] = text;
                  setImpactLongTerme(newImpact);
                }}
                placeholder={`${t('mentor.impact')} ${index + 1}`}
                placeholderTextColor="#9CA3AF"
              />
            ))}
          </View>
        </View>

        {/* Boutons */}
        <View style={styles.buttons}>
          <TouchableOpacity
            style={[styles.button, styles.buttonSecondary]}
            onPress={() => navigation.goBack()}
            disabled={isSubmitting}
          >
            <Text style={styles.buttonSecondaryText}>{t('global.cancel')}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.button, styles.buttonPrimary, isSubmitting && styles.buttonDisabled]}
            onPress={handleSave}
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.buttonPrimaryText}>{t('global.save')}</Text>
            )}
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Modal de sélection de thème */}
      <Modal
        visible={isThemeModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setIsThemeModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{t('mentor.daily_challenge_theme')}</Text>
              <TouchableOpacity
                onPress={() => setIsThemeModalVisible(false)}
                style={styles.modalCloseButton}
              >
                <Text style={styles.modalCloseButtonText}>✕</Text>
              </TouchableOpacity>
            </View>
            <ScrollView style={styles.modalScroll} showsVerticalScrollIndicator={false}>
              {DAILY_CHALLENGE_THEMES.map((themeItem) => (
                <TouchableOpacity
                  key={themeItem.key}
                  style={[
                    styles.themeModalItem,
                    theme === themeItem.key && styles.themeModalItemSelected
                  ]}
                  onPress={() => handleSelectTheme(themeItem.key)}
                >
                  <View style={styles.themeModalIcon}>
                    <Text style={styles.themeModalIconText}>{themeItem.icon}</Text>
                  </View>
                  <View style={styles.themeModalContent}>
                    <Text style={[
                      styles.themeModalLabel,
                      theme === themeItem.key && styles.themeModalLabelSelected
                    ]}>
                      {i18n.language === 'fr' ? themeItem.labelFr : themeItem.labelEn}
                    </Text>
                    <Text style={styles.themeModalDescription}>
                      {i18n.language === 'fr' ? themeItem.descriptionFr : themeItem.descriptionEn}
                    </Text>
                  </View>
                  {theme === themeItem.key && (
                    <View style={styles.themeModalCheck}>
                      <Text style={styles.themeModalCheckIcon}>✓</Text>
                    </View>
                  )}
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>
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
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
  },
  infoCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFBEB',
    padding: 16,
    borderRadius: 12,
    marginBottom: 24,
    borderLeftWidth: 4,
    borderLeftColor: '#F59E0B',
  },
  infoIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    color: '#92400E',
    lineHeight: 20,
  },
  form: {
    marginBottom: 24,
  },
  formGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  helperText: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 8,
    fontStyle: 'italic',
  },
  required: {
    color: '#EF4444',
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
    color: '#1F2937',
  },
  textArea: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  inputSmall: {
    marginBottom: 8,
  },
  // Dropdown selector
  themeSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 14,
  },
  themeSelectorContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  themeSelectorIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  themeSelectorText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  themeSelectorArrow: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '80%',
    paddingBottom: Platform.OS === 'ios' ? 34 : 20,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
  },
  modalCloseButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalCloseButtonText: {
    fontSize: 20,
    color: '#6B7280',
    fontWeight: '600',
  },
  modalScroll: {
    padding: 16,
  },
  themeModalItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderWidth: 2,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  themeModalItemSelected: {
    borderColor: '#4F46E5',
    backgroundColor: '#EEF2FF',
  },
  themeModalIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  themeModalIconText: {
    fontSize: 24,
  },
  themeModalContent: {
    flex: 1,
  },
  themeModalLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 4,
  },
  themeModalLabelSelected: {
    color: '#4F46E5',
  },
  themeModalDescription: {
    fontSize: 13,
    color: '#6B7280',
    lineHeight: 18,
  },
  themeModalCheck: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#4F46E5',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  themeModalCheckIcon: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  sectionHeader: {
    marginBottom: 16,
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    fontStyle: 'italic',
  },
  buttons: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 40,
  },
  button: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonPrimary: {
    backgroundColor: '#4F46E5',
  },
  buttonPrimaryText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  buttonDisabled: {
    backgroundColor: '#9CA3AF',
    opacity: 0.6,
  },
  buttonSecondary: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#E5E7EB',
  },
  buttonSecondaryText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#6B7280',
  },
});

export default CreateDailyChallengeScreen;

