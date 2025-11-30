// /components/BriefingModal.tsx - Fiche de Travail Guidée Premium

import React, { useState } from 'react';
import { View, Text, Modal, ScrollView, StyleSheet, Dimensions, Platform, TextInput, TouchableOpacity, useWindowDimensions } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { AudioSection } from './AudioSection';

const { width } = Dimensions.get('window');
const isWeb = Platform.OS === 'web';
const MAX_WIDTH = 800;

interface BriefingEtape {
  titre: string;
  type_etape: 'validation_case' | 'champ_texte' | 'texte_guide';
  instruction: string;
  placeholder?: string;
}

interface BriefingContent {
    etape1: BriefingEtape;
    etape2?: BriefingEtape;
    etape3?: BriefingEtape;
}

interface BriefingProps {
  isVisible: boolean;
  onClose: () => void;
  defiTitle: string;
  briefingContent: BriefingContent;
  moduleId?: string;
  defiId?: string;
}

export const BriefingModal: React.FC<BriefingProps> = ({ isVisible, onClose, defiTitle, briefingContent, moduleId, defiId }) => {
  const { t } = useTranslation();
  const { width: screenWidth } = useWindowDimensions();
  const isIPhone = Platform.OS === 'ios' && screenWidth < 768;
  
  const [currentStep, setCurrentStep] = useState(1);
  const [checkedSteps, setCheckedSteps] = useState<Record<number, boolean>>({});
  const [textInputs, setTextInputs] = useState<Record<number, string>>({});
  
  const etapes = [briefingContent.etape1, briefingContent.etape2, briefingContent.etape3].filter(e => e !== undefined) as BriefingEtape[];
  const totalSteps = etapes.length;
  
  if (!briefingContent || totalSteps === 0) return null;

  const getEtapeContent = (step: number): BriefingEtape => {
    return etapes[step - 1];
  };

  const etape = getEtapeContent(currentStep);

  const renderStepContent = (stepData: BriefingEtape) => {
    switch(stepData.type_etape) {
      case 'validation_case':
        const isChecked = checkedSteps[currentStep] || false;
        return (
          <TouchableOpacity 
            style={isIPhone ? {
              backgroundColor: isChecked ? '#ECFDF5' : '#FFFFFF',
              borderRadius: 20,
              padding: 20,
              borderWidth: 3,
              borderColor: isChecked ? '#10B981' : '#E2E8F0',
              shadowColor: isChecked ? '#10B981' : '#64748B',
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: isChecked ? 0.2 : 0.08,
              shadowRadius: 12,
              elevation: 4,
            } : styles.validationCase} 
            onPress={() => setCheckedSteps(prev => ({ ...prev, [currentStep]: !prev[currentStep] }))}
            activeOpacity={0.7}
          >
            <View style={isIPhone ? {
              width: 36,
              height: 36,
              borderRadius: 12,
              borderWidth: 3,
              borderColor: isChecked ? '#10B981' : '#CBD5E1',
              backgroundColor: isChecked ? '#10B981' : '#FFFFFF',
              justifyContent: 'center',
              alignItems: 'center',
              marginRight: 14,
            } : [styles.checkbox, isChecked && styles.checkboxChecked]}>
              {isChecked && <Ionicons name="checkmark-sharp" size={isIPhone ? 22 : 16} color="#FFFFFF" />}
            </View>
            <Text style={isIPhone ? { 
              flex: 1,
              fontFamily: 'PlusJakartaSans_600SemiBold', 
              fontSize: 16, 
              color: '#1F2937', 
              lineHeight: 24,
            } : styles.validationText}>
              {stepData.instruction}
            </Text>
          </TouchableOpacity>
        );
        
      case 'champ_texte':
        return (
          <View style={isIPhone ? {
            backgroundColor: '#FFFFFF',
            borderRadius: 20,
            padding: 20,
            shadowColor: '#64748B',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.08,
            shadowRadius: 12,
            elevation: 4,
          } : {}}>
            {isIPhone && (
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                <View style={{ width: 36, height: 36, borderRadius: 12, backgroundColor: '#EEF2FF', justifyContent: 'center', alignItems: 'center' }}>
                  <Ionicons name="create" size={18} color="#4F46E5" />
                </View>
                <Text style={{ fontFamily: 'PlusJakartaSans_700Bold', fontSize: 15, color: '#4F46E5' }}>
                  Ton espace brouillon
                </Text>
              </View>
            )}
            <TextInput
              style={isIPhone ? {
                borderRadius: 16,
                borderWidth: 2,
                borderColor: '#E2E8F0',
                padding: 16,
                fontSize: 16,
                fontFamily: 'PlusJakartaSans_400Regular',
                minHeight: 140,
                backgroundColor: '#F8FAFC',
                color: '#1F2937',
                textAlignVertical: 'top',
              } : styles.textInput}
              placeholder={stepData.placeholder || t('defi.write_here')}
              placeholderTextColor="#94A3B8"
              multiline
              numberOfLines={4}
              value={textInputs[currentStep] || ''}
              onChangeText={(text) => setTextInputs(prev => ({ ...prev, [currentStep]: text }))}
            />
            {isIPhone && (
              <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 12, gap: 8, paddingHorizontal: 4 }}>
                <Ionicons name="information-circle" size={16} color="#64748B" />
                <Text style={{ fontFamily: 'PlusJakartaSans_500Medium', fontSize: 13, color: '#64748B' }}>
                  Écris ici pour t'exercer avant de répondre
                </Text>
              </View>
            )}
            {!isIPhone && (
              <Text style={styles.helperText}>💡 Brouillon : écris ici pour t'exercer</Text>
            )}
          </View>
        );
        
      case 'texte_guide':
      default:
        return (
          <View style={isIPhone ? {
            backgroundColor: '#ECFDF5',
            borderRadius: 20,
            padding: 20,
            borderLeftWidth: 5,
            borderLeftColor: '#10B981',
            shadowColor: '#10B981',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.12,
            shadowRadius: 12,
            elevation: 4,
          } : {}}>
            {isIPhone && (
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                <View style={{ 
                  width: 40, 
                  height: 40, 
                  borderRadius: 12, 
                  backgroundColor: '#D1FAE5', 
                  justifyContent: 'center', 
                  alignItems: 'center',
                  shadowColor: '#10B981',
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.15,
                  shadowRadius: 4,
                }}>
                  <Ionicons name="bulb" size={22} color="#10B981" />
                </View>
                <Text style={{ fontFamily: 'PlusJakartaSans_700Bold', fontSize: 16, color: '#059669' }}>
                  Conseil stratégique
                </Text>
              </View>
            )}
            <Text style={isIPhone ? { 
              fontFamily: 'PlusJakartaSans_500Medium', 
              fontSize: 16, 
              color: '#065F46', 
              lineHeight: 26,
            } : styles.guideText}>
              {isIPhone ? stepData.instruction : `${t('defi.advice')} : ${stepData.instruction}`}
            </Text>
          </View>
        );
    }
  };

  // ═══════════════════════════════════════════════════════════════
  // 📱 RENDU IPHONE PREMIUM
  // ═══════════════════════════════════════════════════════════════
  if (isIPhone) {
    return (
      <Modal animationType="fade" transparent={true} visible={isVisible} onRequestClose={onClose}>
        <View style={{ 
          flex: 1, 
          justifyContent: 'center', 
          alignItems: 'center', 
          backgroundColor: 'rgba(15, 23, 42, 0.7)',
          padding: 16,
        }}>
          <View style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 28,
            width: '100%',
            maxHeight: '90%',
            minHeight: 400,
            shadowColor: '#1E293B',
            shadowOffset: { width: 0, height: 16 },
            shadowOpacity: 0.25,
            shadowRadius: 40,
            elevation: 24,
          }}>
            {/* ═══ HEADER GRADIENT ═══ */}
            <LinearGradient
              colors={['#4F46E5', '#6366F1']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{
                paddingTop: 28,
                paddingBottom: 24,
                paddingHorizontal: 24,
                alignItems: 'center',
              }}
            >
              {/* Icône centrale */}
              <View style={{ 
                width: 64, 
                height: 64, 
                borderRadius: 20, 
                backgroundColor: 'rgba(255,255,255,0.2)', 
                justifyContent: 'center', 
                alignItems: 'center',
                marginBottom: 16,
              }}>
                <Ionicons name="clipboard-outline" size={32} color="#FFFFFF" />
              </View>
              
              <Text style={{ 
                fontFamily: 'PlusJakartaSans_800ExtraBold', 
                fontSize: 22, 
                color: '#FFFFFF',
                textAlign: 'center',
                marginBottom: 6,
              }}>
                Fiche de Travail
              </Text>
              
              <Text style={{ 
                fontFamily: 'PlusJakartaSans_500Medium', 
                fontSize: 14, 
                color: 'rgba(255,255,255,0.85)',
                textAlign: 'center',
              }} numberOfLines={2}>
                {defiTitle}
              </Text>
              
              {/* Indicateurs d'étapes */}
              <View style={{ 
                flexDirection: 'row', 
                justifyContent: 'center', 
                gap: 10, 
                marginTop: 20,
                backgroundColor: 'rgba(255,255,255,0.15)',
                paddingHorizontal: 16,
                paddingVertical: 10,
                borderRadius: 20,
              }}>
                {etapes.map((_, index) => (
                  <View 
                    key={index}
                    style={{
                      width: index + 1 === currentStep ? 28 : 10,
                      height: 10,
                      borderRadius: 5,
                      backgroundColor: index + 1 <= currentStep ? '#FFFFFF' : 'rgba(255,255,255,0.35)',
                    }}
                  />
                ))}
              </View>
            </LinearGradient>
            
            {/* ═══ CONTENU ═══ */}
            <ScrollView 
              style={{ flexGrow: 1, flexShrink: 1 }} 
              contentContainerStyle={{ padding: 24, paddingBottom: 32, flexGrow: 1 }}
              showsVerticalScrollIndicator={false}
            >
              {/* Badge étape */}
              <View style={{ 
                flexDirection: 'row', 
                alignItems: 'center', 
                marginBottom: 20,
                gap: 12,
              }}>
                <LinearGradient
                  colors={['#4F46E5', '#6366F1']}
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 14,
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}
                >
                  <Text style={{ fontFamily: 'PlusJakartaSans_800ExtraBold', fontSize: 18, color: '#FFFFFF' }}>
                    {currentStep}
                  </Text>
                </LinearGradient>
                <View>
                  <Text style={{ fontFamily: 'PlusJakartaSans_500Medium', fontSize: 12, color: '#64748B', marginBottom: 2 }}>
                    ÉTAPE {currentStep} SUR {totalSteps}
                  </Text>
                  <Text style={{ fontFamily: 'PlusJakartaSans_700Bold', fontSize: 18, color: '#1F2937' }}>
                    {etape.titre}
                  </Text>
                </View>
                
                {/* Audio */}
                {moduleId && defiId && (
                  <View style={{ marginLeft: 'auto' }}>
                    <AudioSection
                      metadata={{
                        moduleId: moduleId,
                        defiId: defiId,
                        stepKey: `etape${currentStep}`,
                        contentType: 'briefing_step_instruction'
                      }}
                      textContent={etape.instruction}
                    />
                  </View>
                )}
              </View>
              
              {/* Contenu de l'étape */}
              {renderStepContent(etape)}
            </ScrollView>
            
            {/* ═══ BOUTONS ═══ */}
            <View style={{ 
              flexDirection: 'row', 
              gap: 12, 
              padding: 20,
              paddingTop: 16,
              borderTopWidth: 1,
              borderTopColor: '#F1F5F9',
              backgroundColor: '#FAFBFC',
            }}>
              <TouchableOpacity
                onPress={() => setCurrentStep(Math.max(1, currentStep - 1))}
                disabled={currentStep === 1}
                style={{
                  flex: 1,
                  paddingVertical: 16,
                  borderRadius: 14,
                  backgroundColor: currentStep === 1 ? '#F1F5F9' : '#FFFFFF',
                  borderWidth: 2,
                  borderColor: currentStep === 1 ? '#E2E8F0' : '#E2E8F0',
                  alignItems: 'center',
                  flexDirection: 'row',
                  justifyContent: 'center',
                  gap: 8,
                }}
              >
                <Ionicons name="chevron-back" size={18} color={currentStep === 1 ? '#94A3B8' : '#64748B'} />
                <Text style={{
                  fontFamily: 'PlusJakartaSans_600SemiBold',
                  fontSize: 16,
                  color: currentStep === 1 ? '#94A3B8' : '#64748B',
                }}>
                  Retour
                </Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                onPress={() => currentStep < totalSteps ? setCurrentStep(currentStep + 1) : onClose()}
                style={{
                  flex: 1.5,
                  paddingVertical: 16,
                  borderRadius: 14,
                  overflow: 'hidden',
                }}
              >
                <LinearGradient
                  colors={currentStep < totalSteps ? ['#4F46E5', '#6366F1'] : ['#10B981', '#059669']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    top: 0,
                    bottom: 0,
                  }}
                />
                <View style={{ 
                  flexDirection: 'row', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  gap: 8,
                }}>
                  <Text style={{
                    fontFamily: 'PlusJakartaSans_700Bold',
                    fontSize: 16,
                    color: '#FFFFFF',
                  }}>
                    {currentStep < totalSteps ? 'Suivant' : 'Terminer'}
                  </Text>
                  <Ionicons 
                    name={currentStep < totalSteps ? "chevron-forward" : "checkmark-circle"} 
                    size={20} 
                    color="#FFFFFF" 
                  />
                </View>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    );
  }

  // ═══════════════════════════════════════════════════════════════
  // 💻 RENDU DESKTOP/AUTRES (original)
  // ═══════════════════════════════════════════════════════════════
  return (
    <Modal animationType="slide" transparent={true} visible={isVisible} onRequestClose={onClose}>
      <View style={styles.modalOverlay}>
        <View style={styles.modalView}>
          <Text style={styles.title}>{t('defi.briefing_button')}</Text>
          <Text style={styles.subtitle}>{defiTitle}</Text>
          
          <View style={styles.stepIndicator}>
            <Text style={styles.stepText}>Étape {currentStep} sur {totalSteps}</Text>
          </View>

          <ScrollView style={styles.scrollView}>
            <View style={styles.stepHeader}>
              <Text style={styles.stepTitle}>{etape.titre}</Text>
              {moduleId && defiId && (
                <View style={styles.audioButtonContainer}>
                  <AudioSection
                    metadata={{
                      moduleId: moduleId,
                      defiId: defiId,
                      stepKey: `etape${currentStep}`,
                      contentType: 'briefing_step_instruction'
                    }}
                    textContent={etape.instruction}
                  />
                </View>
              )}
            </View>
            
            <View style={styles.contentArea}>
              {renderStepContent(etape)}
            </View>
          </ScrollView>
          
          <View style={styles.buttonRow}>
            <TouchableOpacity
              onPress={() => setCurrentStep(Math.max(1, currentStep - 1))}
              disabled={currentStep === 1}
              style={{
                paddingVertical: 12,
                paddingHorizontal: 24,
                borderRadius: 8,
                backgroundColor: currentStep === 1 ? '#E5E7EB' : '#F3F4F6',
              }}
            >
              <Text style={{ fontSize: 16, color: currentStep === 1 ? '#9CA3AF' : '#6B7280', fontWeight: '600' }}>
                {t('global.back') || "Précédent"}
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              onPress={() => currentStep < totalSteps ? setCurrentStep(currentStep + 1) : onClose()}
              style={{
                paddingVertical: 12,
                paddingHorizontal: 24,
                borderRadius: 8,
                backgroundColor: '#3B82F6',
              }}
            >
              <Text style={{ fontSize: 16, color: '#FFFFFF', fontWeight: '600' }}>
                {currentStep < totalSteps ? t('defi.next') || "Suivant" : t('global.close_guide')}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.8)' },
  modalView: {
    margin: isWeb ? 40 : 20,
    backgroundColor: 'white',
    borderRadius: 15,
    padding: isWeb ? 40 : 25,
    shadowColor: '#000',
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 10,
    width: isWeb ? Math.min(width * 0.9, MAX_WIDTH) : width * 0.9, 
    maxHeight: '90%',
  },
  title: { fontSize: isWeb ? 30 : 24, fontWeight: '700', marginBottom: 5, color: '#1F2937', textAlign: 'center' },
  subtitle: { fontSize: isWeb ? 18 : 16, color: '#6B7280', marginBottom: 20, textAlign: 'center' },
  stepIndicator: { marginBottom: 15, paddingVertical: 5, borderBottomWidth: 1, borderBottomColor: '#E5E7EB' },
  stepText: { fontSize: 16, fontWeight: '500', color: '#3B82F6', textAlign: 'center' },
  scrollView: { width: '100%', marginBottom: 20 },
  stepHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 15,
    marginBottom: 10,
  },
  stepTitle: { fontSize: isWeb ? 24 : 20, fontWeight: 'bold', color: '#1F2937' },
  audioButtonContainer: {
    marginLeft: 8,
  },
  instructionText: { fontSize: isWeb ? 16 : 14, color: '#4B5563', marginBottom: 20, lineHeight: isWeb ? 24 : 20, textAlign: 'center' },
  contentArea: { padding: 15, backgroundColor: '#F9FAFB', borderRadius: 10, borderWidth: 1, borderColor: '#E5E7EB' },
  guideText: { fontSize: isWeb ? 18 : 16, color: '#10B981', fontWeight: '500' },
  validationCase: { flexDirection: 'row', alignItems: 'center', padding: 10, justifyContent: 'center' },
  checkbox: { width: 24, height: 24, borderRadius: 4, borderWidth: 2, borderColor: '#3B82F6', marginRight: 10, justifyContent: 'center', alignItems: 'center' },
  checkboxChecked: { backgroundColor: '#3B82F6' },
  checkmark: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' },
  validationText: { fontSize: 16, color: '#1F2937', flex: 1 },
  textInput: {
    minHeight: 100,
    borderColor: '#D1D5DB',
    borderWidth: 1,
    padding: 10,
    borderRadius: 6,
    backgroundColor: 'white',
    fontSize: isWeb ? 16 : 14,
    textAlignVertical: 'top'
  },
  helperText: {
    fontSize: 12,
    color: '#6B7280',
    fontStyle: 'italic',
    marginTop: 8,
    textAlign: 'center'
  },
  buttonRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10, paddingHorizontal: isWeb ? 30 : 0 },
});
