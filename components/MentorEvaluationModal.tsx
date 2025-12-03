// /components/MentorEvaluationModal.tsx

import React, { useState } from 'react';
import { View, Text, Modal, ScrollView, StyleSheet, Button, Dimensions, Platform, TextInput, Alert, ActivityIndicator, TouchableOpacity, Image, Linking } from 'react-native';
import { useTranslation } from 'react-i18next';
import { ExplorerProgressItem, validateDefi, requestRevision } from '../services/dataService';
import { DiscussionModal } from './DiscussionModal';
import { LinearGradient } from 'expo-linear-gradient';
import { useResponsive } from '../hooks/useResponsive';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');
const isWeb = Platform.OS === 'web';
const MAX_WIDTH_MOBILE = 650;
const MAX_WIDTH_TABLET = 900;

interface DefiContentForMentor {
  mentorGoal?: string;
  evaluationCriteria?: string;
  instruction?: string;
  leconStrategique?: string;
  applicationVieReelle?: string;
  conseilMentor?: string;
}

interface EvaluationModalProps {
  isVisible: boolean;
  onClose: (refresh?: boolean) => void;
  progressItem: ExplorerProgressItem;
  defiTitle: string;
  defiContent?: DefiContentForMentor;
}

export const MentorEvaluationModal: React.FC<EvaluationModalProps> = ({ isVisible, onClose, progressItem, defiTitle, defiContent }) => {
  const { t, i18n } = useTranslation();
  const { isTablet, isDesktop } = useResponsive();
  const isLargeScreen = isTablet || isDesktop;
  
  const [comment, setComment] = useState(progressItem.mentorComment || '');
  const [loading, setLoading] = useState(false);
  
  // NOUVEL ÉTAT pour le Guide de Discussion
  const [isDiscussionModalVisible, setIsDiscussionModalVisible] = useState(false);
  
  // NOUVEL ÉTAT pour afficher/masquer le contenu du défi
  const [showDefiContent, setShowDefiContent] = useState(false);
  
  // NOUVEL ÉTAT pour l'assistance IA
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  
  // NOUVEL ÉTAT pour afficher l'image en grand
  const [showImagePreview, setShowImagePreview] = useState(false);
  
  const isPendingReview = progressItem.evaluationStatus === 'SOUMIS';
  const isRevisionRequested = progressItem.evaluationStatus === 'REVISION_DEMANDEE';
  const isValidated = progressItem.evaluationStatus === 'VALIDE';
  
  const isActionable = isPendingReview || isRevisionRequested;

  // Vérifier si un guide de discussion existe pour ce défi
  const discussionKey = `${progressItem.moduleId.toLowerCase()}_${progressItem.defiId}`;
  const discussionQuestions = t(`mentor.discussion.${discussionKey}`, { returnObjects: true });
  const hasDiscussionGuide = Array.isArray(discussionQuestions) && discussionQuestions.length > 0;

  const handleAIAssist = async () => {
    setIsGeneratingAI(true);
    
    try {
      const { generateAIFeedback } = await import('../services/aiValidatorService');
      
      // Récupérer les infos nécessaires + LANGUE de l'explorateur
      const { supabase } = await import('../config/supabase');
      const { data: explorerData } = await supabase
        .from('explorers')
        .select('name, preferred_language')
        .eq('explorer_uuid', progressItem.userId)
        .single();
      
      const explorerName = explorerData?.name || 'Explorateur';
      // IMPORTANT : Utiliser la langue de l'EXPLORATEUR, pas celle de l'interface mentor
      const explorerLanguage = explorerData?.preferred_language || 'fr';
      
      // L'IA analyse et génère un feedback adapté (positif OU constructif selon la qualité)
      const aiResponse = await generateAIFeedback({
        explorerId: progressItem.userId,
        moduleId: progressItem.moduleId,
        defiId: progressItem.defiId,
        defiTitle: defiTitle,
        defiDescription: defiContent?.instruction || defiTitle,
        explorerResponse: progressItem.responseText || '',
        explorerName: explorerName,
        language: explorerLanguage.startsWith('fr') ? 'fr' : 'en', // Langue de l'explorateur
      });
      
      if (aiResponse && aiResponse.feedback) {
        setComment(aiResponse.feedback);
        
        // Message adapté selon le score
        const messageKey = aiResponse.score >= 4 
          ? 'mentor.ai_positive_suggestion' 
          : 'mentor.ai_constructive_suggestion';
        
        Alert.alert(
          '✨ ' + (t('mentor.ai_suggestion_ready') || 'Suggestion prête'),
          t(messageKey) || 'L\'IA a analysé la réponse et généré un commentaire. Vous pouvez le modifier avant de valider ou demander une révision.',
          [{ text: t('global.ok') }]
        );
      } else {
        Alert.alert(
          t('global.error'),
          t('mentor.ai_generation_failed') || 'Erreur lors de la génération. Réessayez.'
        );
      }
    } catch (error) {
      console.error('Erreur génération AI feedback mentor:', error);
      Alert.alert(
        t('global.error'),
        t('mentor.ai_generation_error') || 'Une erreur est survenue. Vérifiez votre connexion.'
      );
    } finally {
      setIsGeneratingAI(false);
    }
  };

  const handleAction = async (action: 'validate' | 'request_revision') => {
    setLoading(true);
    try {
      if (action === 'validate') {
        await validateDefi(progressItem.id, comment, progressItem.xpEarned || 100);
        Alert.alert(
          t('mentor.validation_success') || "Validé", 
          t('mentor.validation_message') || "Le défi a été validé et l'XP a été accordé !"
        );
      } else {
        if (!comment) {
          Alert.alert(
            t('global.error'), 
            t('mentor.error_comment_required') || "Le commentaire est obligatoire pour demander une révision."
          );
          setLoading(false);
          return;
        }
        await requestRevision(progressItem.id, comment);
        Alert.alert(
          t('mentor.revision_requested') || "Révision Demandée", 
          t('mentor.revision_message') || "L'explorateur devra réviser sa réponse."
        );
      }
      onClose(true);
    } catch (error) {
      console.error("Action Mentor Error:", error);
      Alert.alert(
        t('global.error') || "Erreur", 
        t('mentor.error_action') || "Action impossible. Vérifiez les droits RLS."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal animationType="slide" transparent={true} visible={isVisible} onRequestClose={() => onClose()}>
      <View style={styles.modalOverlay}>
        <View style={[styles.modalView, isLargeScreen && styles.modalViewTablet]}>
          {/* Header avec statut */}
          <View style={styles.headerSection}>
            <Text style={[styles.title, isLargeScreen && styles.titleTablet]}>{defiTitle}</Text>
            <View style={styles.statusBadge}>
              <Text style={styles.statusBadgeText}>
                Tentative #{progressItem.attemptCount || 1}
              </Text>
              <View style={[
                styles.statusIndicator,
                progressItem.evaluationStatus === 'SOUMIS' && styles.statusPending,
                progressItem.evaluationStatus === 'REVISION_DEMANDEE' && styles.statusRevision,
                progressItem.evaluationStatus === 'VALIDE' && styles.statusValidated,
              ]}>
                <Text style={styles.statusIndicatorText}>
                  {progressItem.evaluationStatus === 'SOUMIS' ? '⏳ En attente' :
                   progressItem.evaluationStatus === 'REVISION_DEMANDEE' ? '🔄 Révision' :
                   '✅ Validé'}
                </Text>
              </View>
            </View>
          </View>

          <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
            {/* NOUVEAU : Bouton pour afficher/masquer le contenu du défi */}
            {defiContent && (defiContent.instruction || defiContent.leconStrategique) && (
              <TouchableOpacity
                style={styles.toggleButton}
                onPress={() => setShowDefiContent(!showDefiContent)}
                activeOpacity={0.7}
              >
                <Text style={styles.toggleButtonIcon}>
                  {showDefiContent ? '📖' : '📚'}
                </Text>
                <Text style={styles.toggleButtonText}>
                  {showDefiContent ? "Masquer le contenu du défi" : "Voir le contenu complet du défi"}
                </Text>
              </TouchableOpacity>
            )}

            {/* Contenu du défi (affiché si showDefiContent est true) */}
            {showDefiContent && defiContent && (
              <View style={styles.defiContentBox}>
                <Text style={styles.defiContentTitle}>📚 Contenu du Défi</Text>
                
                {defiContent.instruction && (
                  <>
                    <Text style={styles.defiContentSectionTitle}>📝 Instructions</Text>
                    <Text style={styles.defiContentText}>{defiContent.instruction}</Text>
                  </>
                )}
                
                {defiContent.leconStrategique && (
                  <>
                    <Text style={styles.defiContentSectionTitle}>🎯 Leçon Stratégique</Text>
                    <Text style={styles.defiContentText}>{defiContent.leconStrategique}</Text>
                  </>
                )}
                
                {defiContent.applicationVieReelle && (
                  <>
                    <Text style={styles.defiContentSectionTitle}>🌍 Application Vie Réelle</Text>
                    <Text style={styles.defiContentText}>{defiContent.applicationVieReelle}</Text>
                  </>
                )}
                
                {defiContent.conseilMentor && (
                  <>
                    <Text style={styles.defiContentSectionTitle}>💡 Conseil Mentor</Text>
                    <Text style={styles.defiContentText}>{defiContent.conseilMentor}</Text>
                  </>
                )}
              </View>
            )}

            {/* GUIDE PÉDAGOGIQUE ET CRITÈRES D'ÉVALUATION (POUR LE MENTOR) */}
            {defiContent && (defiContent.mentorGoal || defiContent.evaluationCriteria) && (
              <View style={styles.guideBox}>
                {defiContent.mentorGoal && (
                  <>
                    <Text style={styles.guideHeader}>
                      {t('mentor.pedagogical_goal') || "🎯 But Pédagogique de ce Défi"}
                    </Text>
                    <Text style={styles.guideText}>{defiContent.mentorGoal}</Text>
                  </>
                )}
                
                {defiContent.evaluationCriteria && (
                  <>
                    <Text style={styles.guideHeader}>
                      {t('mentor.evaluation_criteria') || "📋 Critères d'Évaluation (Attendu)"}
                    </Text>
                    <Text style={styles.guideText}>{defiContent.evaluationCriteria}</Text>
                  </>
                )}
              </View>
            )}

            <Text style={styles.sectionTitle}>
              {t('mentor.explorer_response') || "Réponse de l'Explorateur"}
            </Text>
            <View style={styles.responseBox}>
              <Text style={styles.responseText}>
                {progressItem.responseText || t('mentor.no_response_recorded') || "Aucune réponse enregistrée"}
              </Text>
            </View>

            {/* BOUTON VOIR L'IMAGE - si une image a été uploadée */}
            {(progressItem as any).imageUrl && (
              <TouchableOpacity
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  backgroundColor: '#EEF2FF',
                  padding: 14,
                  borderRadius: 12,
                  marginBottom: 16,
                  gap: 10,
                }}
                onPress={() => setShowImagePreview(true)}
                activeOpacity={0.7}
              >
                <Ionicons name="image" size={22} color="#6366F1" />
                <Text style={{ fontSize: 15, fontWeight: '600', color: '#6366F1' }}>
                  {t('mentor.view_image') || "Voir l'image jointe"}
                </Text>
              </TouchableOpacity>
            )}

            {/* BOUTON GUIDE DE DISCUSSION */}
            <TouchableOpacity
              style={styles.discussionButton}
              onPress={() => {
                if (hasDiscussionGuide) {
                  setIsDiscussionModalVisible(true);
                } else {
                  Alert.alert(
                    t('mentor.info_titre') || "Information",
                    t('mentor.no_guide_available') || "Aucun guide de discussion n'est disponible pour ce défi. Évaluez librement selon vos critères pédagogiques."
                  );
                }
              }}
              activeOpacity={0.7}
            >
              <Text style={styles.discussionButtonIcon}>📖</Text>
              <Text style={styles.discussionButtonText}>
                {t('mentor.button_discussion') || "Guide de Discussion"}
              </Text>
            </TouchableOpacity>

            {isActionable && !isValidated && (
              <View>
                {progressItem.mentorComment && isRevisionRequested && (
                  <View style={{ marginBottom: 15 }}>
                    <Text style={[styles.sectionTitle, { color: '#F59E0B' }]}>
                      {t('mentor.last_comment') || "Dernier commentaire"}:
                    </Text>
                    <Text style={styles.commentText}>{progressItem.mentorComment}</Text>
                  </View>
                )}

                <Text style={styles.sectionTitle}>
                  {t('mentor.add_feedback') || "Votre Feedback"}:
                </Text>

                {/* Bouton simple : Générer une réponse */}
                <TouchableOpacity
                  style={[styles.suggestButton, (isGeneratingAI || loading) && styles.suggestButtonDisabled]}
                  onPress={handleAIAssist}
                  disabled={isGeneratingAI || loading}
                >
                  {isGeneratingAI ? (
                    <>
                      <ActivityIndicator size="small" color="#7C3AED" style={{ marginRight: 8 }} />
                      <Text style={styles.suggestButtonText}>
                        {t('mentor.generating') || 'Génération...'}
                      </Text>
                    </>
                  ) : (
                    <>
                      <Text style={styles.suggestButtonIcon}>✨</Text>
                      <Text style={styles.suggestButtonText}>
                        {t('mentor.generate_response') || 'Générer une réponse'}
                      </Text>
                    </>
                  )}
                </TouchableOpacity>

                <TextInput
                  style={[styles.commentInput, isLargeScreen && styles.commentInputTablet]}
                  onChangeText={setComment}
                  value={comment}
                  placeholder={t('mentor.comment_placeholder') || "Votre retour pédagogique..."}
                  multiline
                  numberOfLines={isLargeScreen ? 6 : 4}
                  editable={!loading && !isGeneratingAI}
                />
                
                <View style={[styles.buttonRow, isLargeScreen && styles.buttonRowTablet]}>
                  <TouchableOpacity
                    style={[styles.validateButton, loading && styles.buttonDisabled]}
                    onPress={() => handleAction('validate')}
                    disabled={loading}
                    activeOpacity={0.8}
                  >
                    <LinearGradient
                      colors={['#10B981', '#059669']}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      style={styles.buttonGradient}
                    >
                      <Text style={styles.validateButtonText}>
                        {t('mentor.validate_button') || "✓ VALIDER"}
                      </Text>
                    </LinearGradient>
                  </TouchableOpacity>
                  
                  <TouchableOpacity
                    style={[styles.revisionButton, (loading || !comment) && styles.buttonDisabled]}
                    onPress={() => handleAction('request_revision')}
                    disabled={loading || !comment}
                    activeOpacity={0.8}
                  >
                    <LinearGradient
                      colors={['#F59E0B', '#D97706']}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      style={styles.buttonGradient}
                    >
                      <Text style={styles.revisionButtonText}>
                        {t('mentor.revision_button') || "↻ RÉVISION"}
                      </Text>
                    </LinearGradient>
                  </TouchableOpacity>
                </View>
              </View>
            )}
            
            {isValidated && (
              <Text style={styles.finalizedMessage}>
                {t('mentor.finalized_message') || "Défi validé. L'Explorateur a reçu son XP."}
              </Text>
            )}
          </ScrollView>

          {loading && <ActivityIndicator size="large" color="#3B82F6" style={{ marginVertical: 20 }} />}

          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => onClose()}
            activeOpacity={0.7}
          >
            <Text style={styles.closeButtonText}>
              {t('global.cancel') || "Fermer"}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* MODAL GUIDE DE DISCUSSION */}
      {hasDiscussionGuide && (
        <DiscussionModal
          isVisible={isDiscussionModalVisible}
          onClose={() => setIsDiscussionModalVisible(false)}
          defiId={`${progressItem.moduleId.toUpperCase()}/${progressItem.defiId.toUpperCase().replace('DEFI', 'D')}`}
          questions={discussionQuestions as string[]}
        />
      )}

      {/* MODAL APERÇU IMAGE */}
      <Modal
        visible={showImagePreview}
        transparent
        animationType="fade"
        onRequestClose={() => setShowImagePreview(false)}
      >
        <TouchableOpacity 
          style={{
            flex: 1,
            backgroundColor: 'rgba(0, 0, 0, 0.9)',
            justifyContent: 'center',
            alignItems: 'center',
          }} 
          activeOpacity={1} 
          onPress={() => setShowImagePreview(false)}
        >
          {(progressItem as any).imageUrl && (
            <Image 
              source={{ uri: (progressItem as any).imageUrl }} 
              style={{
                width: '90%',
                height: '70%',
                resizeMode: 'contain',
              }}
            />
          )}
          <TouchableOpacity 
            style={{
              position: 'absolute',
              top: 50,
              right: 20,
            }}
            onPress={() => setShowImagePreview(false)}
          >
            <Ionicons name="close-circle" size={40} color="#FFFFFF" />
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    backgroundColor: 'rgba(0,0,0,0.85)' 
  },
  modalView: {
    margin: isWeb ? 40 : 20,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: isWeb ? 30 : 20,
    shadowColor: '#000',
    shadowOpacity: 0.4,
    shadowRadius: 15,
    elevation: 12,
    width: isWeb ? Math.min(width * 0.9, MAX_WIDTH_MOBILE) : width * 0.9,
    maxHeight: '90%',
  },
  modalViewTablet: {
    width: Math.min(width * 0.85, MAX_WIDTH_TABLET),
    padding: 35,
    borderRadius: 24,
  },
  headerSection: {
    marginBottom: 24,
    paddingBottom: 20,
    borderBottomWidth: 2,
    borderBottomColor: '#F3F4F6',
  },
  title: { 
    fontSize: isWeb ? 26 : 22, 
    fontWeight: '800', 
    marginBottom: 12, 
    color: '#1F2937' 
  },
  titleTablet: {
    fontSize: 30,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  statusBadgeText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
  },
  statusIndicator: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  statusPending: {
    backgroundColor: '#FEF3C7',
  },
  statusRevision: {
    backgroundColor: '#FED7AA',
  },
  statusValidated: {
    backgroundColor: '#D1FAE5',
  },
  statusIndicatorText: {
    fontSize: 13,
    fontWeight: '700',
  },
  scrollView: { width: '100%' },
  sectionTitle: { 
    fontSize: 16, 
    fontWeight: '700', 
    color: '#1F2937', 
    marginTop: 20, 
    marginBottom: 10 
  },
  responseBox: {
    padding: 18,
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#3B82F6',
    marginBottom: 20,
    minHeight: 100,
  },
  responseText: {
    fontSize: 15,
    color: '#1F2937',
    lineHeight: 24,
  },
  commentInput: {
    minHeight: 120,
    borderColor: '#D1D5DB',
    borderWidth: 2,
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    backgroundColor: 'white',
    fontSize: 15,
    textAlignVertical: 'top',
    lineHeight: 22,
  },
  commentInputTablet: {
    minHeight: 160,
    fontSize: 16,
    padding: 20,
  },
  commentText: {
    fontSize: 14,
    fontStyle: 'italic',
    color: '#4B5563',
    marginBottom: 10,
    lineHeight: 20,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 20,
  },
  buttonRowTablet: {
    gap: 16,
  },
  validateButton: {
    flex: 1,
    borderRadius: 14,
    overflow: 'hidden',
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  revisionButton: {
    flex: 1,
    borderRadius: 14,
    overflow: 'hidden',
    shadowColor: '#F59E0B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  buttonGradient: {
    paddingVertical: 16,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  validateButtonText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  revisionButtonText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  closeButton: {
    backgroundColor: '#F3F4F6',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E5E7EB',
  },
  closeButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#6B7280',
  },
  toggleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EFF6FF',
    borderWidth: 2,
    borderColor: '#DBEAFE',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  toggleButtonIcon: {
    fontSize: 18,
    marginRight: 8,
  },
  toggleButtonText: {
    fontSize: 15,
    color: '#1E40AF',
    fontWeight: '600',
  },
  discussionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#D1FAE5',
    borderWidth: 2,
    borderColor: '#A7F3D0',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  discussionButtonIcon: {
    fontSize: 18,
    marginRight: 8,
  },
  discussionButtonText: {
    fontSize: 15,
    color: '#065F46',
    fontWeight: '600',
  },
  finalizedMessage: {
    marginTop: 20,
    fontSize: 17,
    fontWeight: '700',
    color: '#10B981',
    textAlign: 'center',
    padding: 16,
    backgroundColor: '#D1FAE5',
    borderRadius: 12,
  },
  guideBox: {
    padding: 18,
    backgroundColor: '#EFF6FF',
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#3B82F6',
    marginBottom: 20,
  },
  guideHeader: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E40AF',
    marginTop: 10,
    marginBottom: 8,
  },
  guideText: {
    fontSize: 14,
    color: '#1F2937',
    lineHeight: 22,
    marginBottom: 5,
  },
  // Nouveaux styles pour le contenu du défi
  defiContentBox: {
    padding: 18,
    backgroundColor: '#F0FDF4',
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#10B981',
    marginBottom: 20,
  },
  defiContentTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#10B981',
    marginBottom: 12,
  },
  defiContentSectionTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#059669',
    marginTop: 12,
    marginBottom: 6,
  },
  defiContentText: {
    fontSize: 14,
    color: '#1F2937',
    lineHeight: 22,
    marginBottom: 8,
  },
  // Bouton suggestion AI
  suggestButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FAF5FF',
    borderWidth: 2,
    borderColor: '#E9D5FF',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  suggestButtonDisabled: {
    opacity: 0.5,
  },
  suggestButtonIcon: {
    fontSize: 18,
    marginRight: 8,
  },
  suggestButtonText: {
    fontSize: 15,
    color: '#7C3AED',
    fontWeight: '600',
  },
});

