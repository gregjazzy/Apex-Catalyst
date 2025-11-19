// /components/MentorEvaluationModal.tsx

import React, { useState } from 'react';
import { View, Text, Modal, ScrollView, StyleSheet, Button, Dimensions, Platform, TextInput, Alert, ActivityIndicator, TouchableOpacity } from 'react-native';
import { useTranslation } from 'react-i18next';
import { ExplorerProgressItem, validateDefi, requestRevision } from '../services/dataService';
import { DiscussionModal } from './DiscussionModal';

const { width } = Dimensions.get('window');
const isWeb = Platform.OS === 'web';
const MAX_WIDTH = 650;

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
  const [comment, setComment] = useState(progressItem.mentorComment || '');
  const [loading, setLoading] = useState(false);
  
  // NOUVEL ÉTAT pour le Guide de Discussion
  const [isDiscussionModalVisible, setIsDiscussionModalVisible] = useState(false);
  
  // NOUVEL ÉTAT pour afficher/masquer le contenu du défi
  const [showDefiContent, setShowDefiContent] = useState(false);
  
  // NOUVEL ÉTAT pour l'assistance IA
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  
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
        <View style={styles.modalView}>
          <Text style={styles.title}>{defiTitle}</Text>
          <Text style={styles.subtitle}>
            Tentative #{progressItem.attemptCount || 1} - Statut: {progressItem.evaluationStatus || 'SOUMIS'}
          </Text>

          <ScrollView style={styles.scrollView}>
            {/* NOUVEAU : Bouton pour afficher/masquer le contenu du défi */}
            {defiContent && (defiContent.instruction || defiContent.leconStrategique) && (
              <View style={{ marginBottom: 20 }}>
                <Button
                  title={showDefiContent ? "📖 Masquer le contenu du défi" : "📖 Voir le contenu complet du défi"}
                  onPress={() => setShowDefiContent(!showDefiContent)}
                  color="#3B82F6"
                />
              </View>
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

            {/* BOUTON GUIDE DE DISCUSSION */}
            <View style={{ marginBottom: 20 }}>
              <Button
                title={t('mentor.button_discussion') || "📖 Guide de Discussion"}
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
                color="#10B981"
              />
            </View>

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
                  style={styles.commentInput}
                  onChangeText={setComment}
                  value={comment}
                  placeholder={t('mentor.comment_placeholder') || "Votre retour pédagogique..."}
                  multiline
                  numberOfLines={4}
                  editable={!loading && !isGeneratingAI}
                />
                
                <View style={styles.buttonRow}>
                  <Button
                    title={t('mentor.validate_button') || "✓ VALIDER"}
                    onPress={() => handleAction('validate')}
                    color="#10B981"
                    disabled={loading}
                  />
                  <Button
                    title={t('mentor.revision_button') || "↻ RÉVISION"}
                    onPress={() => handleAction('request_revision')}
                    color="#F59E0B"
                    disabled={loading || !comment}
                  />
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

          <Button title={t('global.cancel') || "Fermer"} onPress={() => onClose()} color="#6B7280" />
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
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    backgroundColor: 'rgba(0,0,0,0.8)' 
  },
  modalView: {
    margin: isWeb ? 40 : 20,
    backgroundColor: 'white',
    borderRadius: 15,
    padding: isWeb ? 30 : 20,
    shadowColor: '#000',
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 10,
    width: isWeb ? Math.min(width * 0.9, MAX_WIDTH) : width * 0.9,
    maxHeight: '90%',
  },
  title: { 
    fontSize: isWeb ? 26 : 22, 
    fontWeight: '700', 
    marginBottom: 5, 
    color: '#1F2937' 
  },
  subtitle: { 
    fontSize: 14, 
    color: '#6B7280', 
    marginBottom: 15 
  },
  scrollView: { width: '100%' },
  sectionTitle: { 
    fontSize: 16, 
    fontWeight: 'bold', 
    color: '#3B82F6', 
    marginTop: 15, 
    marginBottom: 5 
  },
  responseBox: {
    padding: 15,
    backgroundColor: '#F9FAFB',
    borderRadius: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#3B82F6',
    marginBottom: 20,
    minHeight: 100,
  },
  responseText: {
    fontSize: 15,
    color: '#1F2937',
    lineHeight: 22,
  },
  commentInput: {
    minHeight: 100,
    borderColor: '#D1D5DB',
    borderWidth: 1,
    padding: 10,
    borderRadius: 5,
    marginBottom: 20,
    backgroundColor: 'white',
    fontSize: 14,
    textAlignVertical: 'top',
  },
  commentText: {
    fontSize: 14,
    fontStyle: 'italic',
    color: '#4B5563',
    marginBottom: 10,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    gap: 10,
  },
  finalizedMessage: {
    marginTop: 20,
    fontSize: 16,
    fontWeight: 'bold',
    color: '#10B981',
    textAlign: 'center',
  },
  guideBox: {
    padding: 15,
    backgroundColor: '#EFF6FF',
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#3B82F6',
    marginBottom: 20,
  },
  guideHeader: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E40AF',
    marginTop: 10,
    marginBottom: 8,
  },
  guideText: {
    fontSize: 14,
    color: '#1F2937',
    lineHeight: 20,
    marginBottom: 5,
  },
  // Nouveaux styles pour le contenu du défi
  defiContentBox: {
    padding: 16,
    backgroundColor: '#F0FDF4',
    borderRadius: 8,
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
    lineHeight: 20,
    marginBottom: 8,
  },
  // Bouton suggestion simple et discret
  suggestButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F3F4F6',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 14,
    marginBottom: 12,
  },
  suggestButtonDisabled: {
    opacity: 0.5,
  },
  suggestButtonIcon: {
    fontSize: 16,
    marginRight: 6,
  },
  suggestButtonText: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
});

