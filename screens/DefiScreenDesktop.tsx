// /screens/DefiScreenDesktop.tsx - VERSION DESKTOP OPTIMISÉE

import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, Platform, Dimensions, ScrollView, Alert, TouchableOpacity, ActivityIndicator, Modal } from 'react-native';
import { TextInputWithVoice } from '../components/TextInputWithVoice';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import { useFocusEffect } from '@react-navigation/native';
import { saveDefiProgress, fetchExplorerProgressForDefi, ExplorerProgressItem, getExplorerProfile, willUnlockNewBadge } from '../services/dataService';
import { useAuth } from '../hooks/useAuth';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { AudioSection } from '../components/AudioSection';
import ImageUploadButton from '../components/ImageUploadButton';
import { getDefiImage, UploadedImage } from '../services/imageUploadService';

const { width, height } = Dimensions.get('window');
const isWeb = Platform.OS === 'web';

// Composant pour texte collapsible
interface CollapsibleTextProps {
    text: string;
    maxLines?: number;
    style?: any;
}

const CollapsibleText: React.FC<CollapsibleTextProps> = ({ text, maxLines = 2, style }) => {
    const [expanded, setExpanded] = useState(false);
    const { t } = useTranslation();
    
    return (
        <>
            <Text 
                style={style}
                numberOfLines={expanded ? undefined : maxLines}
            >
                {text}
            </Text>
            <TouchableOpacity 
                onPress={() => setExpanded(!expanded)}
                style={{ marginTop: 8, alignSelf: 'flex-start' }}
            >
                <Text style={{ fontSize: 14, color: '#4F46E5', fontWeight: '600' }}>
                    {expanded ? t('global.see_less') : t('global.see_more')}
                </Text>
            </TouchableOpacity>
        </>
    );
};

type DefiRouteParams = {
    moduleId: string;
    defiId: string;
    defiTitle: string;
};
type DefiScreenProps = NativeStackScreenProps<any, 'Defi'> & {
    route: { params: DefiRouteParams };
};

interface DefiContent {
    titre: string;
    scenario?: string;
    instruction: string;
    leconStrategique: string;
    briefing: any;
    question?: string;
    options?: string[];
    bonneReponseIndex?: number;
}

// Composant pour la zone de quiz/texte
interface WorkAreaRendererProps {
    content: DefiContent;
    responseText: string;
    setResponseText: (text: string) => void;
    onQuizValidation: (isCorrect: boolean, selectedIndex: number) => void;
    onQuizError: () => void;
}

const WorkAreaRenderer: React.FC<WorkAreaRendererProps> = ({ content, responseText, setResponseText, onQuizValidation, onQuizError }) => {
    const { t, i18n } = useTranslation();
    const [selectedOption, setSelectedOption] = useState<number | null>(null);
    const [validated, setValidated] = useState(false);
    const [isCorrect, setIsCorrect] = useState(false);
    const isQuiz = !!content.options && content.options.length > 0;

    const handleValidate = () => {
        if (selectedOption === null) return;
        const correct = selectedOption === content.bonneReponseIndex;
        setIsCorrect(correct);
        setValidated(true);
        onQuizValidation(correct, selectedOption);
        if (!correct) onQuizError();
    };

    const handleOptionSelect = (index: number) => {
        setSelectedOption(index);
        if (validated && !isCorrect) {
            setValidated(false);
            setIsCorrect(false);
        }
    };

    if (isQuiz) {
        return (
            <View style={workStyles.quizContainer}>
                {/* La question est déjà affichée dans la section "Instruction" plus haut */}
                {content.options?.map((option, index) => (
                    <TouchableOpacity
                        key={index}
                        style={[
                            workStyles.optionButton,
                            selectedOption === index && workStyles.selectedOption,
                            validated && isCorrect && index === content.bonneReponseIndex && workStyles.correctOption,
                        ]}
                        onPress={() => handleOptionSelect(index)}
                        disabled={validated && isCorrect}
                    >
                        <View style={workStyles.optionContent}>
                            <View style={workStyles.optionLetter}>
                                <Text style={workStyles.optionLetterText}>
                                    {String.fromCharCode(65 + index)}
                                </Text>
                            </View>
                            <Text style={workStyles.optionText}>{option}</Text>
                        </View>
                    </TouchableOpacity>
                ))}
                {!validated && (
                    <TouchableOpacity
                        style={[workStyles.validateButton, selectedOption === null && workStyles.disabledButton]}
                        onPress={handleValidate}
                        disabled={selectedOption === null}
                    >
                        <Text style={workStyles.validateButtonText}>{t('defi.validate_button') || "Valider"}</Text>
                    </TouchableOpacity>
                )}
            </View>
        );
    }

    return (
        <View style={workStyles.textInputContainer}>
            <TextInputWithVoice
                style={workStyles.textInput}
                placeholder={t('defi.write_here') || "Écris ta réponse ici..."}
                multiline
                numberOfLines={10}
                value={responseText}
                onChangeText={setResponseText}
                onVoiceResult={(text) => setResponseText(prev => prev ? `${prev} ${text}` : text)}
            />
        </View>
    );
};

// Modal de succès
interface SuccessModalProps {
    visible: boolean;
    onClose: () => void;
    lesson: string;
    isCorrect: boolean;
}

const SuccessModal: React.FC<SuccessModalProps> = ({ visible, onClose, lesson, isCorrect }) => {
    const { t } = useTranslation();
    return (
        <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
            <View style={modalStyles.overlay}>
                <View style={modalStyles.container}>
                    <LinearGradient
                        colors={isCorrect ? ['#10B981', '#059669'] : ['#4F46E5', '#7C3AED']}
                        style={modalStyles.header}
                    >
                        <Text style={modalStyles.emoji}>{isCorrect ? '🎉' : '💡'}</Text>
                        <Text style={modalStyles.title}>
                            {isCorrect ? t('defi.completed_title') || 'Bravo !' : t('defi.feedback_incorrect') || 'Essaie encore'}
                        </Text>
                        {isCorrect && <Text style={modalStyles.xpBadge}>+100 XP</Text>}
                    </LinearGradient>
                    <View style={modalStyles.content}>
                        <Text style={modalStyles.lessonTitle}>💡 {t('defi.lecon_title') || 'Leçon Stratégique'}</Text>
                        <Text style={modalStyles.lessonText}>{lesson}</Text>
                    </View>
                    <TouchableOpacity style={modalStyles.button} onPress={onClose}>
                        <Text style={modalStyles.buttonText}>
                            {isCorrect ? t('global.continue') || 'Continuer 🚀' : t('defi.retry_button') || 'Réessayer'}
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
};

const DefiScreenDesktop: React.FC<DefiScreenProps> = ({ navigation, route }) => {
    const { t } = useTranslation();
    const { user } = useAuth();
    const { moduleId, defiId } = route.params;

    const [activeTab, setActiveTab] = useState<'instruction' | 'briefing'>('instruction');
    const [responseText, setResponseText] = useState('');
    const [existingProgress, setExistingProgress] = useState<ExplorerProgressItem | null>(null);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [isSoloExplorer, setIsSoloExplorer] = useState(false);
    const [quizValidated, setQuizValidated] = useState(false);
    const [uploadedImage, setUploadedImage] = useState<UploadedImage | null>(null);
    const [showLessonModal, setShowLessonModal] = useState(false);
    const [lessonIsCorrect, setLessonIsCorrect] = useState(false);
    const [hasUnlockedBadge, setHasUnlockedBadge] = useState(false);
    
    // États pour le modal de feedback IA (comme sur iOS)
    const [showAIFeedbackModal, setShowAIFeedbackModal] = useState(false);
    const [aiFeedbackData, setAIFeedbackData] = useState<{ feedback: string; score: number } | null>(null);

    const defiKey = `${moduleId.toLowerCase()}.${defiId}`;
    const defiContent = t(defiKey, { returnObjects: true }) as DefiContent;
    const isTextDefi = !defiContent.options || defiContent.options.length === 0;

    const loadProgress = useCallback(async () => {
        if (!user?.id) {
            setLoading(false);
            return;
        }
        try {
            const profile = await getExplorerProfile(user.id);
            if (profile) setIsSoloExplorer(profile.is_solo === true);

            const progress = await fetchExplorerProgressForDefi(user.id, moduleId, defiId);
            if (progress) {
                setExistingProgress(progress);
                setResponseText(progress.responseText || '');
            }
            
            // Charger l'image existante
            const existingImage = await getDefiImage(user.id, moduleId, defiId);
            setUploadedImage(existingImage);
        } catch (error) {
            console.error("Erreur de chargement:", error);
        } finally {
            setLoading(false);
        }
    }, [user?.id, moduleId, defiId]);

    useFocusEffect(
        useCallback(() => {
            loadProgress();
        }, [loadProgress])
    );

    const handleQuizValidation = async (isCorrect: boolean) => {
        setQuizValidated(isCorrect);
        if (isCorrect && user?.id) {
            setSubmitting(true);
            try {
                await saveDefiProgress(user.id, moduleId, defiId, responseText, 'COMPLETION_IMMEDIATE', 100);
                const hasBadge = await willUnlockNewBadge(user.id, moduleId, defiId);
                setLessonIsCorrect(true);
                setHasUnlockedBadge(hasBadge);
                setShowLessonModal(true);
            } catch (error) {
                console.error("Erreur validation:", error);
                Alert.alert("Erreur", "Impossible de sauvegarder");
            } finally {
                setSubmitting(false);
            }
        }
    };

    const handleQuizError = () => {
        setLessonIsCorrect(false);
        setShowLessonModal(true);
    };

    const handleSubmit = async () => {
        if (!responseText.trim()) {
            Alert.alert(t('global.error'), t('defi.error_empty'));
            return;
        }

        if (responseText.trim().length < 15) {
            Alert.alert(
                t('global.attention', 'Attention'),
                t('defi.error_too_short', 'Ta réponse est trop courte. Peux-tu développer un peu plus ?')
            );
            return;
        }

        if (!user?.id) return;

        setSubmitting(true);
        try {
            // Déterminer le statut d'évaluation (la vérification IA est faite dans saveDefiProgress)
            const evaluationStatus = isSoloExplorer ? 'COMPLETION_IMMEDIATE' : 'SOUMIS';
            
            const result = await saveDefiProgress(
                user.id, 
                moduleId, 
                defiId, 
                responseText, 
                evaluationStatus, 
                isSoloExplorer ? 100 : 0,
                uploadedImage?.url || null
            );

            // 🆕 Si l'IA a refusé la validation (mode solo) → Afficher le modal élégant
            if (result && !result.aiValidated && result.aiFeedback && result.finalStatus === 'submitted') {
                setAIFeedbackData({
                    feedback: result.aiFeedback,
                    score: result.aiScore || 0
                });
                setShowAIFeedbackModal(true);
                setSubmitting(false);
                return;
            }

            if (isSoloExplorer) {
                // Mode solo validé : afficher la modale de succès
                const hasBadge = await willUnlockNewBadge(user.id, moduleId, defiId);
                setHasUnlockedBadge(hasBadge);
                setLessonIsCorrect(true);
                setShowLessonModal(true);
            } else {
                // Mode mentor : afficher leçon puis retour
                setLessonIsCorrect(true);
                setShowLessonModal(true);
            }
        } catch (error) {
            console.error("Erreur soumission:", error);
            Alert.alert(t('global.error'), t('defi.submit_error'));
        } finally {
            setSubmitting(false);
        }
    };

    const handleLessonModalClose = () => {
        setShowLessonModal(false);
        if (hasUnlockedBadge) {
            navigation.navigate('Explorer', { shouldReload: true });
        } else if (lessonIsCorrect) {
            navigation.navigate('DefiList', { 
                moduleId, 
                defiCompleted: true 
            });
        }
    };

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#4F46E5" />
            </View>
        );
    }

    const canSubmit = existingProgress?.evaluationStatus !== 'VALIDE' && existingProgress?.evaluationStatus !== 'SOUMIS';

    return (
        <SafeAreaView style={styles.safeArea}>
            {/* SPLIT VIEW: 2 colonnes */}
            <View style={styles.splitContainer}>
                {/* PANEL GAUCHE: Instructions (sans onglets) */}
                <View style={styles.leftPanel}>
                    <ScrollView style={styles.leftScroll} contentContainerStyle={styles.leftScrollContent}>
                        {/* Header - Module Tag */}
                        <View style={{ 
                            backgroundColor: '#4F46E5', 
                            paddingHorizontal: 16, 
                            paddingVertical: 8, 
                            borderRadius: 12,
                            alignSelf: 'flex-start',
                            marginBottom: 16
                        }}>
                            <Text style={{ 
                                fontSize: 14, 
                                fontFamily: 'PlusJakartaSans_700Bold', 
                                color: '#FFFFFF',
                                letterSpacing: 0.5
                            }}>
                                {moduleId.toUpperCase()}
                            </Text>
                        </View>
                        
                        {/* Titre */}
                        <Text style={{ 
                            fontSize: 32, 
                            fontFamily: 'PlusJakartaSans_800ExtraBold', 
                            color: '#1F2937', 
                            marginBottom: 32,
                            lineHeight: 40
                        }}>
                            {defiContent.titre}
                        </Text>

                        {/* Scénario */}
                        {defiContent.scenario && (
                            <View style={{ 
                                marginBottom: 24, 
                                backgroundColor: '#F8FAFC', 
                                padding: 24, 
                                borderRadius: 20, 
                                borderLeftWidth: 5, 
                                borderLeftColor: '#6366F1' 
                            }}>
                                <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 14 }}>
                                    <View style={{ 
                                        width: 40, 
                                        height: 40, 
                                        borderRadius: 12, 
                                        backgroundColor: '#E0E7FF', 
                                        justifyContent: 'center', 
                                        alignItems: 'center',
                                        marginRight: 12
                                    }}>
                                        <Ionicons name="book" size={22} color="#4F46E5" />
                                    </View>
                                    <Text style={{ 
                                        fontSize: 20, 
                                        fontFamily: 'PlusJakartaSans_700Bold', 
                                        color: '#4F46E5',
                                        flex: 1
                                    }}>
                                        {t('defi.scenario_title') || 'Scénario'}
                                    </Text>
                                    <AudioSection
                                        metadata={{ moduleId, defiId, contentType: 'scenario' }}
                                        textContent={defiContent.scenario}
                                    />
                                </View>
                                <Text style={{ 
                                    fontSize: 17, 
                                    fontFamily: 'PlusJakartaSans_400Regular', 
                                    color: '#374151', 
                                    lineHeight: 28 
                                }}>
                                    {defiContent.scenario}
                                </Text>
                            </View>
                        )}

                        {/* Instruction */}
                        <View style={{ 
                            marginBottom: 24, 
                            backgroundColor: '#FFFBEB', 
                            padding: 24, 
                            borderRadius: 20, 
                            borderLeftWidth: 5, 
                            borderLeftColor: '#F59E0B' 
                        }}>
                            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 14 }}>
                                <View style={{ 
                                    width: 40, 
                                    height: 40, 
                                    borderRadius: 12, 
                                    backgroundColor: '#FEF3C7', 
                                    justifyContent: 'center', 
                                    alignItems: 'center',
                                    marginRight: 12
                                }}>
                                    <Ionicons name="document-text" size={22} color="#D97706" />
                                </View>
                                <Text style={{ 
                                    fontSize: 20, 
                                    fontFamily: 'PlusJakartaSans_700Bold', 
                                    color: '#B45309',
                                    flex: 1
                                }}>
                                    {t('defi.instruction_title') || 'Instruction'}
                                </Text>
                                <AudioSection
                                    metadata={{ moduleId, defiId, contentType: !isTextDefi ? 'question_complete' : 'instruction' }}
                                    textContent={!isTextDefi ? defiContent.question : defiContent.instruction}
                                />
                            </View>
                            {!isTextDefi && (
                                <Text style={{ 
                                    fontSize: 14, 
                                    fontFamily: 'PlusJakartaSans_500Medium', 
                                    color: '#92400E', 
                                    fontStyle: 'italic', 
                                    marginBottom: 12 
                                }}>
                                    {t('defi.quiz_instruction')}
                                </Text>
                            )}
                            <Text style={{ 
                                fontSize: 17, 
                                fontFamily: 'PlusJakartaSans_400Regular', 
                                color: '#78350F', 
                                lineHeight: 28 
                            }}>
                                {!isTextDefi ? defiContent.question : defiContent.instruction}
                            </Text>
                        </View>

                        {/* Leçon Stratégique */}
                        <View style={{ 
                            backgroundColor: '#F0FDF4', 
                            padding: 24, 
                            borderRadius: 20, 
                            borderLeftWidth: 5, 
                            borderLeftColor: '#10B981' 
                        }}>
                            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 14 }}>
                                <View style={{ 
                                    width: 40, 
                                    height: 40, 
                                    borderRadius: 12, 
                                    backgroundColor: '#D1FAE5', 
                                    justifyContent: 'center', 
                                    alignItems: 'center',
                                    marginRight: 12
                                }}>
                                    <Ionicons name="bulb" size={22} color="#059669" />
                                </View>
                                <Text style={{ 
                                    fontSize: 20, 
                                    fontFamily: 'PlusJakartaSans_700Bold', 
                                    color: '#059669'
                                }}>
                                    {t('defi.lecon_title') || 'Leçon Stratégique'}
                                </Text>
                            </View>
                            <Text style={{ 
                                fontSize: 17, 
                                fontFamily: 'PlusJakartaSans_400Regular', 
                                color: '#166534', 
                                lineHeight: 28 
                            }}>
                                {defiContent.leconStrategique}
                            </Text>
                        </View>
                    </ScrollView>
                </View>

                {/* PANEL DROIT: Zone de travail */}
                <View style={styles.rightPanel}>
                    <ScrollView style={styles.rightScroll} contentContainerStyle={styles.rightScrollContent}>
                        {/* Titre Zone de travail */}
                        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 24 }}>
                            <View style={{ 
                                width: 52, 
                                height: 52, 
                                borderRadius: 16, 
                                backgroundColor: '#10B981', 
                                justifyContent: 'center', 
                                alignItems: 'center',
                                marginRight: 16
                            }}>
                                <Ionicons name="pencil" size={28} color="#FFFFFF" />
                            </View>
                            <Text style={{ 
                                fontSize: 26, 
                                fontFamily: 'PlusJakartaSans_700Bold', 
                                color: '#1F2937' 
                            }}>
                                {t('defi.work_area') || 'Zone de travail'}
                            </Text>
                        </View>
                        
                        {isSoloExplorer && (
                            <View style={{ 
                                backgroundColor: '#D1FAE5', 
                                padding: 16, 
                                borderRadius: 16, 
                                marginBottom: 20,
                                flexDirection: 'row',
                                alignItems: 'center',
                                borderLeftWidth: 4,
                                borderLeftColor: '#10B981'
                            }}>
                                <Ionicons name="flash" size={24} color="#059669" style={{ marginRight: 12 }} />
                                <Text style={{ 
                                    fontSize: 16, 
                                    fontFamily: 'PlusJakartaSans_600SemiBold', 
                                    color: '#065F46' 
                                }}>
                                    {t('defi.solo_mode', 'Mode Solo')}
                                </Text>
                            </View>
                        )}

                        {existingProgress && existingProgress.evaluationStatus === 'REVISION' && (
                            <View style={{ 
                                backgroundColor: '#FEF3C7', 
                                padding: 16, 
                                borderRadius: 16, 
                                marginBottom: 20,
                                borderLeftWidth: 4,
                                borderLeftColor: '#F59E0B'
                            }}>
                                <Text style={{ 
                                    fontSize: 16, 
                                    fontFamily: 'PlusJakartaSans_500Medium', 
                                    color: '#92400E',
                                    lineHeight: 24
                                }}>
                                    🔄 {t('defi.revision_needed')}
                                    {existingProgress.mentorComment && `\n\n💬 ${existingProgress.mentorComment}`}
                                </Text>
                            </View>
                        )}

                        {/* Zone de travail stylée */}
                        <View style={{ 
                            backgroundColor: '#FFFFFF', 
                            borderRadius: 20, 
                            padding: 24,
                            shadowColor: '#000',
                            shadowOffset: { width: 0, height: 4 },
                            shadowOpacity: 0.08,
                            shadowRadius: 12,
                            elevation: 4,
                            marginBottom: 24
                        }}>
                            <WorkAreaRenderer
                                content={defiContent}
                                responseText={responseText}
                                setResponseText={setResponseText}
                                onQuizValidation={handleQuizValidation}
                                onQuizError={handleQuizError}
                            />
                            
                            {/* Bouton upload image - uniquement pour défis texte */}
                            {isTextDefi && user?.id && (
                                <ImageUploadButton
                                    userId={user.id}
                                    moduleId={moduleId}
                                    defiId={defiId}
                                    defiContext={defiContent.instruction || defiTitle}
                                    existingImage={uploadedImage}
                                    onImageUploaded={(image) => setUploadedImage(image)}
                                    onImageDeleted={() => setUploadedImage(null)}
                                    disabled={!canSubmit}
                                />
                            )}
                        </View>

                        {/* Boutons de soumission */}
                        {isTextDefi && canSubmit && !quizValidated && (
                            <TouchableOpacity
                                style={{ 
                                    backgroundColor: '#10B981', 
                                    padding: 20, 
                                    borderRadius: 16, 
                                    alignItems: 'center',
                                    flexDirection: 'row',
                                    justifyContent: 'center',
                                    shadowColor: '#10B981',
                                    shadowOffset: { width: 0, height: 6 },
                                    shadowOpacity: 0.3,
                                    shadowRadius: 12,
                                    elevation: 6,
                                    opacity: submitting ? 0.6 : 1
                                }}
                                onPress={handleSubmit}
                                disabled={submitting}
                            >
                                {submitting ? (
                                    <ActivityIndicator color="#fff" />
                                ) : (
                                    <>
                                        <Ionicons name="rocket" size={24} color="#FFFFFF" style={{ marginRight: 10 }} />
                                        <Text style={{ 
                                            fontSize: 18, 
                                            fontFamily: 'PlusJakartaSans_700Bold', 
                                            color: '#FFFFFF' 
                                        }}>
                                            {isSoloExplorer ? t('defi.complete_button') : t('defi.submit_mentor_button')}
                                        </Text>
                                    </>
                                )}
                            </TouchableOpacity>
                        )}

                        {existingProgress?.evaluationStatus === 'VALIDE' && (
                            <View style={{ 
                                backgroundColor: '#D1FAE5', 
                                padding: 20, 
                                borderRadius: 16, 
                                alignItems: 'center',
                                flexDirection: 'row',
                                justifyContent: 'center',
                                marginTop: 20
                            }}>
                                <Ionicons name="checkmark-circle" size={28} color="#059669" style={{ marginRight: 12 }} />
                                <Text style={{ 
                                    fontSize: 18, 
                                    fontFamily: 'PlusJakartaSans_700Bold', 
                                    color: '#065F46' 
                                }}>
                                    {t('defi.status_completed')}
                                </Text>
                            </View>
                        )}
                    </ScrollView>
                </View>
            </View>

            {/* Modal de succès */}
            <SuccessModal
                visible={showLessonModal}
                onClose={handleLessonModalClose}
                lesson={defiContent.leconStrategique}
                isCorrect={lessonIsCorrect}
            />
            
            {/* 🆕 Modal AI Feedback (Révision Demandée) - Design Premium */}
            <Modal
                visible={showAIFeedbackModal}
                transparent={true}
                animationType="fade"
                onRequestClose={() => setShowAIFeedbackModal(false)}
            >
                <View style={aiFeedbackModalStyles.overlay}>
                    <View style={aiFeedbackModalStyles.modalContainer}>
                        {/* Header Premium */}
                        <View style={aiFeedbackModalStyles.header}>
                            <View style={aiFeedbackModalStyles.headerIconContainer}>
                                <Ionicons name="bulb" size={40} color="#D97706" />
                            </View>
                            <Text style={aiFeedbackModalStyles.headerTitle}>
                                {t('defi.ai_revision_title') || 'Révision demandée'}
                            </Text>
                            <Text style={aiFeedbackModalStyles.headerSubtitle}>
                                L'IA a analysé ta réponse
                            </Text>
                        </View>
                        
                        {/* Score visuel */}
                        <View style={aiFeedbackModalStyles.scoreContainer}>
                            <Text style={aiFeedbackModalStyles.scoreLabel}>SCORE</Text>
                            <View style={aiFeedbackModalStyles.scoreCircle}>
                                <Text style={aiFeedbackModalStyles.scoreValue}>{aiFeedbackData?.score}</Text>
                                <Text style={aiFeedbackModalStyles.scoreMax}>/5</Text>
                            </View>
                        </View>
                        
                        {/* Contenu du Feedback */}
                        <View style={aiFeedbackModalStyles.feedbackContainer}>
                            <View style={aiFeedbackModalStyles.feedbackHeader}>
                                <Ionicons name="chatbubble-ellipses" size={20} color="#64748B" />
                                <Text style={aiFeedbackModalStyles.feedbackTitle}>Feedback</Text>
                            </View>
                            <ScrollView 
                                style={aiFeedbackModalStyles.content}
                                contentContainerStyle={{ paddingBottom: 8 }}
                                showsVerticalScrollIndicator={false}
                            >
                                <Text style={aiFeedbackModalStyles.feedbackText}>
                                    {aiFeedbackData?.feedback}
                                </Text>
                            </ScrollView>
                        </View>
                        
                        {/* Message d'encouragement */}
                        <View style={aiFeedbackModalStyles.footer}>
                            <Ionicons name="flash" size={22} color="#4F46E5" />
                            <Text style={aiFeedbackModalStyles.improveText}>
                                {t('defi.ai_improve_message') || 'Tu peux y arriver ! Améliore ta réponse.'}
                            </Text>
                        </View>
                        
                        {/* Boutons */}
                        <View style={aiFeedbackModalStyles.buttonContainer}>
                            <TouchableOpacity
                                style={aiFeedbackModalStyles.button}
                                onPress={() => setShowAIFeedbackModal(false)}
                                activeOpacity={0.7}
                            >
                                <Ionicons name="pencil" size={22} color="#FFFFFF" />
                                <Text style={aiFeedbackModalStyles.buttonText}>
                                    {t('defi.retry_button') || 'Modifier ma réponse'}
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    );
};

// Styles pour WorkAreaRenderer
const workStyles = StyleSheet.create({
    quizContainer: { marginTop: 20 },
    questionText: { fontSize: 18, fontWeight: '600', color: '#1F2937', marginBottom: 20 },
    optionButton: {
        backgroundColor: '#F9FAFB',
        padding: 16,
        borderRadius: 12,
        marginBottom: 12,
        borderWidth: 2,
        borderColor: '#E5E7EB',
    },
    optionContent: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    optionLetter: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: '#E5E7EB',
        justifyContent: 'center',
        alignItems: 'center',
    },
    optionLetterText: {
        fontSize: 16,
        fontWeight: '700',
        color: '#6B7280',
    },
    selectedOption: { borderColor: '#3B82F6', backgroundColor: '#EEF2FF' },
    correctOption: { borderColor: '#10B981', backgroundColor: '#D1FAE5' },
    optionText: { fontSize: 16, color: '#1F2937', flex: 1 },
    validateButton: {
        backgroundColor: '#3B82F6', // Bleu indigo cohérent
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
        marginTop: 20,
    },
    disabledButton: { backgroundColor: '#9CA3AF', opacity: 0.6 },
    validateButtonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
    textInputContainer: { marginTop: 20 },
    textInput: {
        backgroundColor: '#F9FAFB',
        padding: 16,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        fontSize: 16,
        minHeight: 280,
        textAlignVertical: 'top',
    },
});

// Styles pour la modal
const modalStyles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    container: {
        width: '90%',
        maxWidth: 600,
        backgroundColor: '#fff',
        borderRadius: 20,
        overflow: 'hidden',
    },
    header: {
        padding: 30,
        alignItems: 'center',
    },
    emoji: { fontSize: 60, marginBottom: 10 },
    title: { fontSize: 28, fontWeight: 'bold', color: '#fff', marginBottom: 10 },
    xpBadge: {
        backgroundColor: 'rgba(255,255,255,0.3)',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    content: { padding: 30 },
    lessonTitle: { fontSize: 20, fontWeight: '600', color: '#4F46E5', marginBottom: 15 },
    lessonText: { fontSize: 16, color: '#4B5563', lineHeight: 24 },
    button: {
        backgroundColor: '#3B82F6', // Bleu indigo cohérent
        padding: 18,
        margin: 20,
        borderRadius: 12,
        alignItems: 'center',
    },
    buttonText: { color: '#fff', fontSize: 18, fontWeight: '600' },
});

// Styles principaux
const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: '#F9FAFB' },
    loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    splitContainer: {
        flex: 1,
        flexDirection: 'row',
    },
    leftPanel: {
        width: '50%',
        borderRightWidth: 1,
        borderRightColor: '#E5E7EB',
        backgroundColor: '#fff',
    },
    leftScroll: { flex: 1 },
    leftScrollContent: { padding: 40 },
    rightPanel: {
        width: '50%',
        backgroundColor: '#F9FAFB',
    },
    rightScroll: { flex: 1 },
    rightScrollContent: { padding: 40 },
    backButton: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
    },
    backIcon: { fontSize: 24, color: '#4F46E5', marginRight: 8 },
    backText: { fontSize: 16, color: '#4F46E5', fontWeight: '600' },
    moduleTag: { fontSize: 14, color: '#6B7280', fontWeight: '500', marginBottom: 8 },
    title: { fontSize: 32, fontWeight: 'bold', color: '#1F2937', marginBottom: 30 },
    tabs: {
        flexDirection: 'row',
        marginBottom: 30,
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
    },
    tab: {
        flex: 1,
        paddingVertical: 12,
        alignItems: 'center',
    },
    activeTab: {
        borderBottomWidth: 3,
        borderBottomColor: '#4F46E5',
    },
    tabText: { fontSize: 16, color: '#6B7280', fontWeight: '500' },
    activeTabText: { color: '#4F46E5', fontWeight: '600' },
    tabContent: { marginBottom: 30 },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 20,
        marginBottom: 12,
    },
    sectionTitle: { fontSize: 20, fontWeight: '600', color: '#4F46E5' },
    audioButtonContainer: {
        marginLeft: 8,
    },
    text: { fontSize: 16, color: '#4B5563', lineHeight: 24, marginBottom: 15 },
    quizInstruction: { fontSize: 14, color: '#6B7280', fontStyle: 'italic', marginBottom: 10 },
    stepCard: {
        backgroundColor: '#F9FAFB',
        padding: 20,
        borderRadius: 12,
        marginBottom: 16,
        borderLeftWidth: 4,
        borderLeftColor: '#3B82F6', // Bleu indigo cohérent
    },
    stepHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
    stepNumber: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: '#3B82F6', // Bleu indigo cohérent
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    stepNumberText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
    stepTitle: { fontSize: 18, fontWeight: '600', color: '#1F2937', flex: 1 },
    stepText: { fontSize: 15, color: '#4B5563', lineHeight: 22 },
    lessonBox: {
        backgroundColor: '#EEF2FF',
        padding: 24,
        borderRadius: 12,
        borderLeftWidth: 4,
        borderLeftColor: '#3B82F6', // Bleu indigo cohérent
        marginTop: 30,
    },
    lessonTitle: { fontSize: 20, fontWeight: '600', color: '#3B82F6', marginBottom: 12 },
    lessonText: { fontSize: 16, color: '#4B5563', lineHeight: 24 },
    workTitle: { fontSize: 24, fontWeight: 'bold', color: '#1F2937', marginBottom: 20 },
    soloBadge: {
        backgroundColor: '#D1FAE5',
        padding: 12,
        borderRadius: 8,
        marginBottom: 20,
        borderLeftWidth: 4,
        borderLeftColor: '#10B981',
    },
    soloBadgeText: { fontSize: 14, color: '#065F46', fontWeight: '600', textAlign: 'center' },
    revisionAlert: {
        backgroundColor: '#FEF3C7',
        padding: 16,
        borderRadius: 8,
        marginBottom: 20,
        borderLeftWidth: 4,
        borderLeftColor: '#F59E0B',
    },
    revisionText: { fontSize: 14, color: '#92400E', lineHeight: 20 },
    submitArea: { marginTop: 30 },
    submitButton: {
        backgroundColor: '#3B82F6', // Bleu indigo cohérent
        padding: 18,
        borderRadius: 12,
        alignItems: 'center',
    },
    submitButtonText: { color: '#fff', fontSize: 18, fontWeight: '600' },
    validatedBadge: {
        backgroundColor: '#D1FAE5',
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
        marginTop: 20,
    },
    validatedText: { fontSize: 16, color: '#065F46', fontWeight: '600' },
});

// 🆕 Styles pour le Modal AI Feedback (Révision Demandée) - Design Premium
const aiFeedbackModalStyles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(15, 23, 42, 0.6)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
    },
    modalContainer: {
        backgroundColor: '#FFFFFF',
        borderRadius: 32,
        width: '100%',
        maxWidth: 540,
        maxHeight: '88%',
        overflow: 'hidden',
        shadowColor: '#0F172A',
        shadowOffset: { width: 0, height: 20 },
        shadowOpacity: 0.25,
        shadowRadius: 40,
        elevation: 20,
    },
    header: {
        paddingTop: 36,
        paddingBottom: 24,
        paddingHorizontal: 32,
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#F1F5F9',
    },
    headerIconContainer: {
        width: 84,
        height: 84,
        borderRadius: 26,
        backgroundColor: '#FEF3C7',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 18,
    },
    headerTitle: {
        fontSize: 26,
        fontFamily: 'PlusJakartaSans_700Bold',
        color: '#1F2937',
        marginBottom: 6,
    },
    headerSubtitle: {
        fontSize: 16,
        fontFamily: 'PlusJakartaSans_500Medium',
        color: '#64748B',
    },
    scoreContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 24,
        marginHorizontal: 32,
        marginTop: 24,
        backgroundColor: '#F8FAFC',
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    scoreLabel: {
        fontSize: 13,
        fontFamily: 'PlusJakartaSans_700Bold',
        color: '#94A3B8',
        textTransform: 'uppercase',
        letterSpacing: 1.5,
        marginBottom: 10,
    },
    scoreCircle: {
        flexDirection: 'row',
        alignItems: 'baseline',
        justifyContent: 'center',
    },
    scoreValue: {
        fontSize: 56,
        fontFamily: 'PlusJakartaSans_800ExtraBold',
        color: '#D97706',
    },
    scoreMax: {
        fontSize: 28,
        fontFamily: 'PlusJakartaSans_600SemiBold',
        color: '#94A3B8',
        marginLeft: 2,
    },
    feedbackContainer: {
        marginHorizontal: 32,
        marginTop: 24,
    },
    feedbackHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        marginBottom: 14,
    },
    feedbackTitle: {
        fontSize: 14,
        fontFamily: 'PlusJakartaSans_600SemiBold',
        color: '#64748B',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    content: {
        maxHeight: 200,
        backgroundColor: '#F8FAFC',
        borderRadius: 18,
        padding: 20,
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    feedbackText: {
        fontSize: 17,
        fontFamily: 'PlusJakartaSans_500Medium',
        lineHeight: 28,
        color: '#475569',
    },
    footer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
        backgroundColor: '#EEF2FF',
        paddingVertical: 16,
        paddingHorizontal: 24,
        borderRadius: 16,
        marginHorizontal: 32,
        marginTop: 20,
        borderWidth: 1,
        borderColor: '#E0E7FF',
    },
    improveText: {
        fontSize: 16,
        fontFamily: 'PlusJakartaSans_600SemiBold',
        color: '#4F46E5',
        textAlign: 'center',
    },
    buttonContainer: {
        padding: 32,
        paddingTop: 24,
    },
    button: {
        backgroundColor: '#4F46E5',
        paddingVertical: 18,
        borderRadius: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12,
        shadowColor: '#4F46E5',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
    },
    buttonText: {
        fontSize: 18,
        fontFamily: 'PlusJakartaSans_700Bold',
        color: '#FFFFFF',
    },
});

export default DefiScreenDesktop;
