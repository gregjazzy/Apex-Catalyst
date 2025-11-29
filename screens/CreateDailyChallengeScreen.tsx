// /screens/CreateDailyChallengeScreen.tsx

import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert, ActivityIndicator, Platform, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import { LinearGradient } from 'expo-linear-gradient';
import { useResponsive } from '../hooks/useResponsive';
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
  const { isTablet, isDesktop } = useResponsive();
  const isLargeScreen = isTablet || isDesktop;

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [theme, setTheme] = useState('communication'); // Thème par défaut
  const [leconStrategique, setLeconStrategique] = useState('');
  const [conseilContinuite, setConseilContinuite] = useState('');
  const [impactLongTerme, setImpactLongTerme] = useState(['', '', '']);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isThemeModalVisible, setIsThemeModalVisible] = useState(false);
  const [aiHelperVisible, setAiHelperVisible] = useState(false);
  const [parentIdea, setParentIdea] = useState('');
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [isParentPriority, setIsParentPriority] = useState(false); // ✨ NOUVEAU : Flag prioritaire

  const handleGenerateWithAI = async () => {
    if (!parentIdea || parentIdea.trim().length < 10) {
      Alert.alert(
        t('global.error'),
        t('mentor.ai_helper_idea_required') || 'Décrivez d\'abord ce que vous souhaitez (minimum 10 caractères)'
      );
      return;
    }

    setIsGeneratingAI(true);

    try {
      const { generateDailyChallengeFromParentIdea } = await import('../services/aiValidatorService');
      
      const result = await generateDailyChallengeFromParentIdea(
        explorerId,
        parentIdea,
        i18n.language.startsWith('fr') ? 'fr' : 'en'
      );

      if (result) {
        // Remplir tous les champs avec la proposition de l'IA
        setTitle(result.title);
        setDescription(result.description);
        setTheme(result.theme.toLowerCase());
        setLeconStrategique(result.leconStrategique);
        setConseilContinuite(result.conseilContinuite);
        setImpactLongTerme([
          result.impactLongTerme[0] || '',
          result.impactLongTerme[1] || '',
          result.impactLongTerme[2] || '',
        ]);

        // Fermer le modal d'aide IA
        setAiHelperVisible(false);

        Alert.alert(
          '✨ ' + (t('global.success') || 'Succès'),
          t('mentor.ai_challenge_generated') || 'L\'IA a généré un défi complet ! Vous pouvez le modifier avant de l\'enregistrer.',
          [{ text: t('global.ok') }]
        );
      } else {
        Alert.alert(
          t('global.error'),
          t('mentor.ai_generation_failed') || 'Erreur lors de la génération. Réessayez.'
        );
      }
    } catch (error) {
      console.error('Erreur génération AI:', error);
      Alert.alert(
        t('global.error'),
        t('mentor.ai_generation_error') || 'Une erreur est survenue. Vérifiez votre connexion.'
      );
    } finally {
      setIsGeneratingAI(false);
    }
  };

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
        isParentPriority, // ✨ NOUVEAU : Passer le flag prioritaire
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
      <View style={Platform.OS === 'web' ? styles.webContainer : { flex: 1 }}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header avec gradient */}
        <LinearGradient
          colors={['#F59E0B', '#D97706']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[styles.headerGradient, isLargeScreen && styles.headerGradientTablet]}
        >
          <Text style={[styles.title, isLargeScreen && styles.titleTablet]}>
            📅 {t('mentor.create_daily_challenge')}
          </Text>
          <Text style={[styles.subtitle, isLargeScreen && styles.subtitleTablet]}>
            {t('mentor.for')} {explorerName}
          </Text>
        </LinearGradient>

        {/* Info Card */}
        <View style={styles.infoCard}>
          <Text style={styles.infoIcon}>💡</Text>
          <Text style={styles.infoText}>
            {t('mentor.daily_challenge_create_info')}
          </Text>
        </View>

        {/* Bouton AI Helper */}
        <TouchableOpacity
          style={styles.aiHelperButton}
          onPress={() => setAiHelperVisible(true)}
        >
          <Text style={styles.aiHelperIcon}>✨</Text>
          <View style={styles.aiHelperContent}>
            <Text style={styles.aiHelperTitle}>
              {t('mentor.ai_helper_title') || 'Être aidé par l\'IA'}
            </Text>
            <Text style={styles.aiHelperSubtitle}>
              {t('mentor.ai_helper_subtitle') || 'Décrivez votre idée, l\'IA génère un défi complet'}
            </Text>
          </View>
          <Text style={styles.aiHelperArrow}>→</Text>
        </TouchableOpacity>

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

          {/* ✨ NOUVEAU : Marquer comme Prioritaire */}
          <View style={styles.prioritySection}>
            <TouchableOpacity
              style={styles.priorityCheckbox}
              onPress={() => setIsParentPriority(!isParentPriority)}
              activeOpacity={0.7}
            >
              <View style={[styles.checkbox, isParentPriority && styles.checkboxChecked]}>
                {isParentPriority && <Text style={styles.checkmark}>✓</Text>}
              </View>
              <View style={styles.priorityTextContainer}>
                <Text style={styles.priorityLabel}>
                  ⭐ {t('mentor.mark_as_priority')}
                </Text>
                <Text style={styles.priorityHelper}>
                  {t('mentor.mark_as_priority_helper')}
                </Text>
              </View>
            </TouchableOpacity>
            
            {isParentPriority && (
              <View style={styles.priorityWarning}>
                <Text style={styles.priorityWarningIcon}>⚠️</Text>
                <Text style={styles.priorityWarningText}>
                  {t('mentor.priority_warning')}
                </Text>
              </View>
            )}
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
              <View key={index}>
                <TextInput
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
              </View>
            ))}
          </View>
        </View>

        {/* Boutons */}
        <View style={[styles.buttons, isLargeScreen && styles.buttonsTablet]}>
          <TouchableOpacity
            style={[styles.button, styles.buttonSecondary, isLargeScreen && styles.buttonTablet]}
            onPress={() => navigation.goBack()}
            disabled={isSubmitting}
            activeOpacity={0.7}
          >
            <Text style={styles.buttonSecondaryText}>{t('global.cancel')}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.button, styles.buttonPrimary, isSubmitting && styles.buttonDisabled, isLargeScreen && styles.buttonTablet]}
            onPress={handleSave}
            disabled={isSubmitting}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={isSubmitting ? ['#9CA3AF', '#9CA3AF'] : ['#10B981', '#059669']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.buttonGradient}
            >
              {isSubmitting ? (
                <>
                  <ActivityIndicator color="#FFFFFF" size="small" style={{ marginRight: 8 }} />
                  <Text style={styles.buttonPrimaryText}>
                    {t('global.saving') || 'Enregistrement...'}
                  </Text>
                </>
              ) : (
                <Text style={styles.buttonPrimaryText}>{t('global.save')}</Text>
              )}
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </ScrollView>
      </View>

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

      {/* Modal AI Helper */}
      <Modal
        visible={aiHelperVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setAiHelperVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { maxHeight: '70%' }]}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>✨ {t('mentor.ai_helper_title') || 'Assistant IA'}</Text>
              <TouchableOpacity onPress={() => setAiHelperVisible(false)}>
                <Text style={styles.modalClose}>✕</Text>
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalBody} showsVerticalScrollIndicator={false}>
              <View style={styles.aiHelperExplanation}>
                <Text style={styles.aiHelperExplanationTitle}>
                  💡 {t('mentor.ai_helper_how_it_works') || 'Comment ça marche ?'}
                </Text>
                <Text style={styles.aiHelperExplanationText}>
                  {t('mentor.ai_helper_explanation') || 
                    '1. Décrivez ce que vous voulez que votre enfant fasse\n2. L\'IA génère un défi complet avec tous les champs pédagogiques\n3. Vous pouvez modifier la proposition avant de l\'enregistrer'}
                </Text>
              </View>

              <View style={styles.formGroup}>
                <Text style={styles.label}>
                  {t('mentor.ai_helper_your_idea') || 'Votre idée de défi'} <Text style={styles.required}>*</Text>
                </Text>
                <Text style={styles.helperText}>
                  {t('mentor.ai_helper_idea_example') || 
                    'Ex: "Je veux qu\'il apprenne à ranger sa chambre tout seul" ou "Qu\'il aide un camarade en difficulté à l\'école"'}
                </Text>
                <TextInput
                  style={[styles.input, styles.textArea]}
                  value={parentIdea}
                  onChangeText={setParentIdea}
                  placeholder={t('mentor.ai_helper_idea_placeholder') || 'Décrivez ce que vous souhaitez...'}
                  placeholderTextColor="#9CA3AF"
                  multiline
                  numberOfLines={4}
                  autoFocus
                />
              </View>

              <TouchableOpacity
                style={[styles.saveButton, isGeneratingAI && styles.saveButtonDisabled]}
                onPress={handleGenerateWithAI}
                disabled={isGeneratingAI}
                activeOpacity={0.8}
              >
                <LinearGradient
                  colors={isGeneratingAI ? ['#9CA3AF', '#9CA3AF'] : ['#7C3AED', '#6D28D9']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.saveButtonGradient}
                >
                  {isGeneratingAI ? (
                    <>
                      <ActivityIndicator size="small" color="#FFFFFF" style={{ marginRight: 8 }} />
                      <Text style={styles.saveButtonText}>
                        {t('mentor.ai_generating') || 'Génération en cours...'}
                      </Text>
                    </>
                  ) : (
                    <>
                      <Text style={styles.saveButtonIcon}>✨</Text>
                      <Text style={styles.saveButtonText}>
                        {t('mentor.ai_generate_challenge') || 'Générer le défi'}
                      </Text>
                    </>
                  )}
                </LinearGradient>
              </TouchableOpacity>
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
  webContainer: {
    flex: 1,
    width: '100%',
    maxWidth: 1000,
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
  headerGradient: {
    padding: 24,
    marginBottom: 20,
    borderRadius: 16,
    shadowColor: '#F59E0B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  headerGradientTablet: {
    padding: 30,
    marginBottom: 24,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 6,
  },
  titleTablet: {
    fontSize: 32,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.95)',
    fontWeight: '500',
  },
  subtitleTablet: {
    fontSize: 18,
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
  // AI Helper Button Styles
  aiHelperButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3E8FF',
    borderWidth: 2,
    borderColor: '#9333EA',
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
  },
  aiHelperIcon: {
    fontSize: 32,
    marginRight: 12,
  },
  aiHelperContent: {
    flex: 1,
  },
  aiHelperTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#9333EA',
    marginBottom: 2,
  },
  aiHelperSubtitle: {
    fontSize: 13,
    color: '#6B21A8',
  },
  aiHelperArrow: {
    fontSize: 20,
    color: '#9333EA',
    fontWeight: '700',
  },
  aiHelperExplanation: {
    backgroundColor: '#FFFBEB',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#F59E0B',
  },
  aiHelperExplanationTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#92400E',
    marginBottom: 8,
  },
  aiHelperExplanationText: {
    fontSize: 14,
    color: '#92400E',
    lineHeight: 20,
  },
  modalClose: {
    fontSize: 28,
    color: '#6B7280',
    fontWeight: '300',
  },
  modalBody: {
    padding: 20,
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
  // ✨ NOUVEAU : Styles pour la section prioritaire
  prioritySection: {
    marginBottom: 20,
    marginTop: 12,
  },
  priorityCheckbox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FEF3C7',
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#FCD34D',
  },
  checkbox: {
    width: 28,
    height: 28,
    borderWidth: 2,
    borderColor: '#F59E0B',
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    marginRight: 12,
    marginTop: 2,
  },
  checkboxChecked: {
    backgroundColor: '#F59E0B',
    borderColor: '#D97706',
  },
  checkmark: {
    fontSize: 18,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  priorityTextContainer: {
    flex: 1,
  },
  priorityLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: '#92400E',
    marginBottom: 4,
  },
  priorityHelper: {
    fontSize: 13,
    color: '#78350F',
    lineHeight: 18,
  },
  priorityWarning: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FEE2E2',
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#FCA5A5',
    marginTop: 12,
  },
  priorityWarningIcon: {
    fontSize: 20,
    marginRight: 10,
    marginTop: 2,
  },
  priorityWarningText: {
    flex: 1,
    fontSize: 13,
    color: '#991B1B',
    lineHeight: 18,
    fontWeight: '600',
  },
  buttons: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 40,
  },
  button: {
    flex: 1,
  },
  buttonPrimary: {
    borderRadius: 14,
    overflow: 'hidden',
    shadowColor: '#10B981',
    shadowOffset: { width: 0, y: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  buttonTablet: {
    paddingVertical: 20,
  },
  buttonGradient: {
    paddingVertical: 18,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  buttonPrimaryText: {
    fontSize: 17,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonSecondary: {
    backgroundColor: '#F3F4F6',
    borderWidth: 2,
    borderColor: '#E5E7EB',
    borderRadius: 14,
    paddingVertical: 18,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonSecondaryText: {
    fontSize: 17,
    fontWeight: '700',
    color: '#6B7280',
  },
  buttons: {
    flexDirection: 'row',
    gap: 14,
    marginTop: 24,
    marginBottom: 20,
  },
  buttonsTablet: {
    gap: 18,
  },
  saveButton: {
    borderRadius: 14,
    overflow: 'hidden',
    shadowColor: '#7C3AED',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  saveButtonDisabled: {
    opacity: 0.5,
  },
  saveButtonGradient: {
    paddingVertical: 16,
    paddingHorizontal: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveButtonIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
});

export default CreateDailyChallengeScreen;

