// /screens/DefiScreen.tsx

import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, Button, StyleSheet, SafeAreaView, Platform, Dimensions, ScrollView, Alert, TextInput, TouchableOpacity, ActivityIndicator, Modal, Linking } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import { useFocusEffect } from '@react-navigation/native';
import { BriefingModal } from '../components/BriefingModal'; 
import VideoModal from '../components/VideoModal';
import { saveDefiProgress, fetchExplorerProgressForDefi, ExplorerProgressItem, getExplorerProfile, willUnlockNewBadge } from '../services/dataService';
import { useAuth } from '../hooks/useAuth'; 
import { useResponsive } from '../hooks/useResponsive';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { AudioSection } from '../components/AudioSection'; 
import { TextInputWithVoice } from '../components/TextInputWithVoice'; 
import { ApexTheme2025 } from '../config/premiumTheme2025';
import ImageUploadButton from '../components/ImageUploadButton';
import { getDefiImage, UploadedImage } from '../services/imageUploadService'; 

const { width } = Dimensions.get('window');
const isWeb = Platform.OS === 'web';
const MAX_WIDTH = 900;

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

// Typage pour les props de navigation
type DefiRouteParams = {
    moduleId: string;
    defiId: string;
    defiTitle: string;
};
type DefiScreenProps = NativeStackScreenProps<any, 'Defi'> & {
    route: { params: DefiRouteParams };
};

// Interface de type pour la structure du défi dans i18n
interface DefiContent {
    titre: string;
    scenario?: string; 
    instruction: string;
    leconStrategique: string;
    briefing: any; 
    
    // CHAMPS SPÉCIFIQUES POUR LE RENDU
    question?: string; 
    options?: string[]; 
    bonneReponseIndex?: number; 
}

// --- NOUVEAU COMPOSANT : Rendu du Contenu du Défi (QCM / Champ de Texte) ---
interface DefiContentRendererProps {
    content: DefiContent;
    responseText: string;
    setResponseText: (text: string) => void;
    onQuizValidation: (isCorrect: boolean, selectedIndex: number) => void;
    onQuizError: () => void; // Nouveau callback pour les erreurs
    moduleId?: string;
    defiId?: string;
}

const DefiContentRenderer: React.FC<DefiContentRendererProps> = ({ 
    content, 
    responseText, 
    setResponseText,
    onQuizValidation,
    onQuizError,
    moduleId,
    defiId
}) => {
    const { t } = useTranslation();
    
    // États internes pour les Quiz
    const [selectedOption, setSelectedOption] = useState<number | null>(null);
    const [validated, setValidated] = useState(false);
    const [isCorrect, setIsCorrect] = useState(false);
    
    // Détermination du type de défi
    const isQuiz = !!content.options && content.options.length > 0;
    
    // Fonction de validation interne au Quiz
    const handleValidate = () => {
        if (selectedOption === null) {
            return;
        }
        
        const correct = selectedOption === content.bonneReponseIndex;
        setIsCorrect(correct);
        setValidated(true);
        onQuizValidation(correct, selectedOption);
        
        if (!correct) {
            // Afficher la modal de leçon au lieu de l'Alert
            onQuizError();
        }
    };
    
    // Reset validation quand l'utilisateur change de réponse
    const handleOptionSelect = (index: number) => {
        setSelectedOption(index);
        // Si l'utilisateur était bloqué après une mauvaise réponse, reset
        if (validated && !isCorrect) {
            setValidated(false);
            setIsCorrect(false);
        }
    };
    
    if (isQuiz) {
        // Construire le texte complet de la question avec les options pour l'audio
        const fullQuestionText = `${content.question} Options: ${content.options?.join(', ')}`;
        
        return (
            <View style={rendererStyles.quizContainer}>
                {/* La question est déjà affichée dans la section "Instruction" plus haut avec son bouton audio */}
                
                {content.options?.map((option, index) => (
                    <TouchableOpacity
                        key={index}
                        style={[
                            rendererStyles.optionButton,
                            selectedOption === index && rendererStyles.selectedOption,
                            // Feedback visuel après validation (seulement si validé ET correct)
                            validated && isCorrect && index === content.bonneReponseIndex && rendererStyles.correctOption,
                            validated && isCorrect && index === selectedOption && !isCorrect && rendererStyles.incorrectOption,
                        ]}
                        onPress={() => handleOptionSelect(index)}
                        disabled={validated && isCorrect}
                    >
                        <View style={rendererStyles.optionContent}>
                            <View style={[
                                rendererStyles.optionLetter,
                                selectedOption === index && rendererStyles.selectedOptionLetter
                            ]}>
                                <Text style={[
                                    rendererStyles.optionLetterText,
                                    selectedOption === index && rendererStyles.selectedOptionLetterText
                                ]}>
                                    {String.fromCharCode(65 + index)}
                                </Text>
                            </View>
                            <Text style={rendererStyles.optionText}>{option}</Text>
                        </View>
                    </TouchableOpacity>
                ))}
                
                {/* Bouton de validation intégré */}
                {!validated && (
                    <View style={rendererStyles.validationArea}>
                        <TouchableOpacity
                            style={[
                                rendererStyles.validateButtonInternal,
                                selectedOption === null && rendererStyles.disabledValidateButton
                            ]}
                            onPress={handleValidate}
                            disabled={selectedOption === null}
                        >
                            <Text style={rendererStyles.validateButtonText}>
                                {t('defi.validate_button') || "Valider ma Réponse"}
                            </Text>
                        </TouchableOpacity>
                    </View>
                )}
            </View>
        );
    }
    
    // Champ de Texte (par défaut)
    return (
        <View style={rendererStyles.textInputContainer}>
            <TextInputWithVoice
                style={rendererStyles.simpleInput}
                placeholder={t('defi.write_here') || "Écris ta réponse ici..."}
                multiline
                numberOfLines={6}
                value={responseText}
                onChangeText={setResponseText}
                onVoiceResult={(text) => setResponseText(prev => prev ? `${prev} ${text}` : text)}
            />
        </View>
    );
};
// --- FIN NOUVEAU COMPOSANT ---

// --- COMPOSANT MODAL LEÇON STRATÉGIQUE ---
interface StrategicLessonModalProps {
    visible: boolean;
    onClose: () => void;
    lesson: string;
    isCorrect: boolean;
    isMentorSubmission?: boolean; // Nouveau : défi soumis au mentor
    moduleId?: string;
    defiId?: string;
}

const StrategicLessonModal: React.FC<StrategicLessonModalProps> = ({ visible, onClose, lesson, isCorrect, isMentorSubmission = false, moduleId, defiId }) => {
    const { t } = useTranslation();
    
    // Extraire l'URL YouTube si elle existe
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const urls = lesson.match(urlRegex);
    const youtubeUrl = urls ? urls.find(url => url.includes('youtube.com') || url.includes('youtu.be')) : null;
    
    // Texte sans l'URL
    const textWithoutUrl = youtubeUrl 
        ? lesson.split(urlRegex).filter(part => !part.match(urlRegex)).join('').trim()
        : lesson;
    
    const handleOpenVideo = () => {
        if (youtubeUrl) {
            // Ouvrir directement dans le navigateur/app YouTube
            Linking.openURL(youtubeUrl);
        }
    };
    
    return (
        <Modal
            visible={visible}
            transparent={true}
            animationType="fade"
            onRequestClose={onClose}
        >
            <View style={lessonModalStyles.overlay}>
                <View style={lessonModalStyles.modalContainer}>
                    {/* Header avec gradient */}
                    <LinearGradient
                        colors={isCorrect ? ['#10B981', '#059669'] : ['#4F46E5', '#7C3AED']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={lessonModalStyles.header}
                    >
                        <Text style={lessonModalStyles.headerEmoji}>
                            {isCorrect ? '🎉' : '💡'}
                        </Text>
                        <Text style={lessonModalStyles.headerTitle}>
                            {isCorrect ? t('defi.completed_title') || 'Bravo !' : t('defi.feedback_incorrect') || 'Pas tout à fait'}
                        </Text>
                        {isCorrect && (
                            <Text style={lessonModalStyles.xpBadge}>+100 XP</Text>
                        )}
                    </LinearGradient>
                    
                    {/* Contenu */}
                    <View style={lessonModalStyles.content}>
                        <View style={lessonModalStyles.lessonHeader}>
                            <Text style={lessonModalStyles.lessonIcon}>💡</Text>
                            <Text style={lessonModalStyles.lessonTitle}>
                                {t('defi.lecon_title') || 'Leçon Stratégique'}
                            </Text>
                            {moduleId && defiId && (
                                <View style={styles.audioButtonContainer}>
                                    <AudioSection
                                        metadata={{
                                            moduleId: moduleId,
                                            defiId: defiId,
                                            contentType: 'lecon_strategique'
                                        }}
                                        textContent={lesson}
                                    />
                                </View>
                            )}
                        </View>
                        
                        <Text style={lessonModalStyles.lessonText}>
                            {textWithoutUrl}
                        </Text>
                        
                        {/* Bouton vidéo YouTube si présent */}
                        {youtubeUrl && (
                            <TouchableOpacity
                                style={lessonModalStyles.videoButton}
                                onPress={handleOpenVideo}
                                activeOpacity={0.7}
                            >
                                <Text style={lessonModalStyles.videoButtonText}>
                                    📹 Voir la vidéo
                                </Text>
                            </TouchableOpacity>
                        )}
                    </View>
                    
                    {/* Bouton */}
                    <TouchableOpacity
                        style={lessonModalStyles.button}
                        onPress={onClose}
                        activeOpacity={0.7}
                    >
                        <Text style={lessonModalStyles.buttonText}>
                            {isMentorSubmission 
                                ? (t('defi.submit_understood') || "J'ai compris 💡")
                                : isCorrect 
                                    ? (t('global.continue') || 'Continuer 🚀') 
                                    : (t('defi.retry_button') || 'Réessayer')
                            }
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
};
// --- FIN COMPOSANT MODAL LEÇON STRATÉGIQUE ---

const DefiScreen: React.FC<DefiScreenProps> = ({ navigation, route }) => {
    const { t } = useTranslation();
    const { user } = useAuth();
    const { isTablet, isDesktop, isLandscape, isPhone, width, height } = useResponsive();
    const isLargeScreen = (isTablet || isDesktop) && isLandscape && width > 900;
    const isIPhone = isPhone && !isTablet && !isDesktop && width < 768;
    const { moduleId, defiId, defiTitle } = route.params;
    const [isBriefingVisible, setIsBriefingVisible] = useState(false);
    
    // État pour vérifier si l'explorateur est en mode solo
    const [isSoloExplorer, setIsSoloExplorer] = useState(false);
    
    // États pour le cycle de feedback
    const [responseText, setResponseText] = useState('');
    const [existingProgress, setExistingProgress] = useState<ExplorerProgressItem | null>(null);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [showAIFeedbackModal, setShowAIFeedbackModal] = useState(false);
    const [aiFeedbackData, setAIFeedbackData] = useState<{ feedback: string; score: number } | null>(null);
    const [uploadedImage, setUploadedImage] = useState<UploadedImage | null>(null);
    
    // États pour les Quiz (QCM) - simplifiés
    const [quizValidated, setQuizValidated] = useState(false);
    const [quizFeedback, setQuizFeedback] = useState<'correct' | 'incorrect' | null>(null);
    
    // États pour la modal de leçon stratégique
    const [showLessonModal, setShowLessonModal] = useState(false);
    const [lessonIsCorrect, setLessonIsCorrect] = useState(false);
    const [hasNewBadgeToUnlock, setHasNewBadgeToUnlock] = useState(false);
    const [isMentorSubmission, setIsMentorSubmission] = useState(false);
    
    // Callback pour la validation du Quiz
    const handleQuizValidation = async (isCorrect: boolean, selectedIndex: number) => {
        setQuizValidated(isCorrect);
        setQuizFeedback(isCorrect ? 'correct' : 'incorrect');
        
        // Si correct, soumettre automatiquement
        if (isCorrect && user?.id) {
            setSubmitting(true);
            try {
                await saveDefiProgress(
                    user.id, 
                    moduleId, 
                    defiId,
                    responseText,
                    'COMPLETION_IMMEDIATE',
                    100
                );
                
                // Vérifier si un nouveau badge sera débloqué
                const hasNewBadge = await willUnlockNewBadge(user.id, moduleId, defiId);
                setHasNewBadgeToUnlock(hasNewBadge);
                
                // Afficher la modal de leçon stratégique
                setLessonIsCorrect(true);
                setShowLessonModal(true);
            } catch (error: any) {
                console.error("Erreur lors de la soumission automatique du Quiz:", error);
                Alert.alert(
                    t('global.error'),
                    "Échec de l'enregistrement de la progression: " + (error.message || error)
                );
            } finally {
                setSubmitting(false);
            }
        }
    };

    // Fonction pour fermer la modal et naviguer
    const handleLessonModalClose = () => {
        setShowLessonModal(false);
        
        // Si réponse correcte, retourner à l'écran précédent
        if (lessonIsCorrect) {
            // Signaler au DefiListScreen qu'un défi a été complété
            const parent = navigation.getParent();
            if (parent) {
                parent.setParams({ defiCompleted: true } as any);
            }
            
            // Si nouveau badge, naviguer vers Explorer avec reload
            // Sinon, simplement revenir en arrière
            if (hasNewBadgeToUnlock) {
                navigation.navigate('Explorer', { shouldReload: true });
            } else {
                navigation.goBack();
            }
        } else {
            // Si incorrecte, reset le feedback pour permettre un nouvel essai
            setQuizFeedback(null);
        }
    };
    
    // Callback pour gérer les erreurs de quiz (afficher modal avec leçon)
    const handleQuizError = () => {
        setLessonIsCorrect(false);
        setShowLessonModal(true);
    };

    // Chargement du contenu réel depuis i18n
    const defiKey = `${moduleId}.${defiId}`; 
    const contentToLoad = moduleId === 'm1' && defiId === 'defi1' ? 'm1.defi1' : defiKey; 
    const defiContent = t(contentToLoad, { returnObjects: true }) as DefiContent;

    // Charger la progression existante au montage ET à chaque focus
    const loadProgress = useCallback(async () => {
        if (!user?.id) {
            setLoading(false);
            return;
        }

        try {
            // Charger le profil de l'explorateur pour vérifier s'il est solo
            const profile = await getExplorerProfile(user.id);
            if (profile) {
                setIsSoloExplorer(profile.is_solo === true);
            }
            
            // Charger la progression du défi
            const progress = await fetchExplorerProgressForDefi(user.id, moduleId, defiId);
            setExistingProgress(progress);
            
            // Pré-remplir la réponse si elle existe
            if (progress?.responseText) {
                setResponseText(progress.responseText);
            }
            
            // Charger l'image existante si c'est un défi texte
            const existingImage = await getDefiImage(user.id, moduleId, defiId);
            setUploadedImage(existingImage);
        } catch (error) {
            console.error("Erreur lors du chargement de la progression:", error);
        } finally {
            setLoading(false);
        }
    }, [user?.id, moduleId, defiId]);

    // Charger au montage
    useEffect(() => {
        loadProgress();
    }, [loadProgress]);

    // Recharger à chaque fois que l'écran est focus
    useFocusEffect(
        useCallback(() => {
            loadProgress();
        }, [loadProgress])
    );

    // Déterminer le type de défi (texte ou QCM)
    const isTextDefi = !defiContent.options || defiContent.options.length === 0;

    // Déterminer les couleurs et messages selon le statut
    const getStatusInfo = () => {
        if (!existingProgress) return { color: '#3B82F6', message: null };
        
        // DEBUG
        console.log('🔍 Status Info:', {
            evaluationStatus: existingProgress.evaluationStatus,
            mentorComment: existingProgress.mentorComment,
            hasComment: !!existingProgress.mentorComment
        });
        
        switch (existingProgress.evaluationStatus) {
            case 'SOUMIS':
                return {
                    color: '#F59E0B',
                    message: t('defi.status_pending') || "⏳ Ton défi est en cours d'évaluation par ton mentor.",
                };
            case 'REVISION_DEMANDEE':
                return {
                    color: '#EF4444',
                    message: existingProgress.mentorComment 
                        ? `✏️ Ton mentor demande une révision : "${existingProgress.mentorComment}"`
                        : t('defi.status_revision') || "✏️ Ton mentor demande une révision",
                };
            case 'VALIDE':
                return {
                    color: '#10B981',
                    message: existingProgress.mentorComment 
                        ? `✅ Défi validé ! Commentaire : "${existingProgress.mentorComment}"`
                        : t('defi.status_validated') || "✅ Défi validé !",
                };
            case 'COMPLETION_IMMEDIATE':
                return {
                    color: '#10B981',
                    message: t('defi.status_completed') || "✅ Défi complété !",
                };
            default:
                return { color: '#3B82F6', message: null };
        }
    };

    const statusInfo = getStatusInfo();
    const canSubmit = existingProgress?.evaluationStatus !== 'SOUMIS' && existingProgress?.evaluationStatus !== 'VALIDE';
    
    // DEBUG
    console.log('🔍 DEBUG DefiScreen:', {
        hasExistingProgress: !!existingProgress,
        evaluationStatus: existingProgress?.evaluationStatus,
        canSubmit,
        isTextDefi
    });

    // Fonction de soumission
    const handleSubmit = async () => {
        const userId = user?.id;
        
        if (!userId) {
            Alert.alert(t('global.error'), "Utilisateur non connecté ou ID manquant.");
            return;
        }

        // Validation pour les défis textuels
        if (isTextDefi && !responseText.trim()) {
            Alert.alert(
                t('global.error'),
                t('defi.error_empty_response') || "Merci d'écrire une réponse avant de soumettre."
            );
            return;
        }
        
        // Validation pour les Quiz : vérifier qu'une réponse correcte a été validée
        if (!isTextDefi && !quizValidated) {
            Alert.alert(
                t('global.error'),
                "Vous devez d'abord valider votre réponse et obtenir la bonne réponse avant de soumettre."
            );
            return;
        }

        setSubmitting(true);

        try {
            // Déterminer le statut d'évaluation
            // - Quiz (QCM) : validés immédiatement
            // - Défis texte en mode solo : auto-validés (pas besoin de mentor)
            // - Défis texte avec mentor : vont en révision
            const evaluationStatus = isTextDefi 
                ? (isSoloExplorer ? 'COMPLETION_IMMEDIATE' : 'SOUMIS')
                : 'COMPLETION_IMMEDIATE';
            
            const result = await saveDefiProgress(
                userId, 
                moduleId, 
                defiId,
                responseText,
                evaluationStatus,
                100,
                uploadedImage?.url || null
            );
            
            // 🆕 Si l'IA a refusé la validation (mode solo)
            if (result && !result.aiValidated && result.aiFeedback && result.finalStatus === 'submitted') {
                setAIFeedbackData({
                    feedback: result.aiFeedback,
                    score: result.aiScore || 0
                });
                setShowAIFeedbackModal(true);
                setSubmitting(false);
                return;
            }
            
            // Message de succès adapté au mode
            if (evaluationStatus === 'SOUMIS') {
                // Défi soumis à un mentor → Afficher leçon quand même
                setHasNewBadgeToUnlock(false); // Pas de badge tant que pas validé
                setLessonIsCorrect(true);
                setIsMentorSubmission(true);
                setShowLessonModal(true);
            } else {
                // Défi complété immédiatement → Vérifier si nouveau badge
                const hasNewBadge = await willUnlockNewBadge(userId, moduleId, defiId);
                setHasNewBadgeToUnlock(hasNewBadge);
                
                // Afficher la modal de leçon stratégique
                setLessonIsCorrect(true);
                setIsMentorSubmission(false);
                setShowLessonModal(true);
            }

        } catch (error: any) {
            console.error("Erreur complète:", error);
            Alert.alert(
                t('global.error'),
                "Échec de l'enregistrement de la progression: " + (error.message || error)
            );
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <SafeAreaView style={styles.safeArea}>
                <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
                    <ActivityIndicator size="large" color="#3B82F6" />
                    <Text style={styles.subtitle}>{t('global.loading') || "Chargement..."}</Text>
                </View>
            </SafeAreaView>
        );
    }

    if (!defiContent || !defiContent.titre) {
        return (
            <SafeAreaView style={styles.safeArea}>
                <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
                    <Text style={styles.header}>{t('global.error')}</Text>
                    <Text style={styles.subtitle}>{t('dashboard.load_error')}</Text>
                    <Button title={t('global.back')} onPress={() => navigation.goBack()} color="#EF4444" />
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.safeArea}>
            {isLargeScreen ? (
                // iPad : Layout Split Horizontal avec gradient ciel (même que dashboard)
                <LinearGradient
                    colors={ApexTheme2025.gradients.sky}
                    start={ApexTheme2025.gradients.start}
                    end={ApexTheme2025.gradients.end}
                    style={{ flex: 1 }}
                >
                <View style={{ flex: 1, flexDirection: 'row' }}>
                    {/* COLONNE GAUCHE : Consignes (40%) */}
                    <ScrollView 
                        style={{ 
                            flex: 0.4, 
                            backgroundColor: 'rgba(255, 255, 255, 0.98)',
                            borderRightWidth: 1,
                            borderRightColor: 'rgba(229, 231, 235, 0.5)',
                        }}
                        contentContainerStyle={{ padding: 32 }}
                        showsVerticalScrollIndicator={true}
                    >
                        {/* Module Tag */}
                        <Text style={[styles.moduleTag, { fontSize: 14, fontFamily: 'PlusJakartaSans_600SemiBold' }]}>
                            {moduleId?.toUpperCase()}
                        </Text>
                        
                        {/* En-tête */}
                        <Text style={[styles.header, { fontSize: 30, marginBottom: 24, fontFamily: 'PlusJakartaSans_700Bold', lineHeight: 38 }]}>
                            {defiContent.titre || defiTitle}
                        </Text>
                        
                        {/* Alerte de statut */}
                        {statusInfo.message && (
                            <View style={[styles.statusAlert, { borderLeftColor: statusInfo.color, marginBottom: 24, borderRadius: 16, padding: 18 }]}>
                                <Text style={[styles.statusAlertText, { fontSize: 16, fontFamily: 'PlusJakartaSans_600SemiBold' }]}>{statusInfo.message}</Text>
                                {existingProgress?.attemptCount && existingProgress.attemptCount > 1 && (
                                    <Text style={[styles.attemptText, { fontSize: 14, fontFamily: 'PlusJakartaSans_500Medium' }]}>
                                        Tentative #{existingProgress.attemptCount}
                                    </Text>
                                )}
                            </View>
                        )}
                        
                        {/* Scénario */}
                        {defiContent.scenario && (
                            <View style={{ marginBottom: 28, backgroundColor: '#F8FAFC', padding: 20, borderRadius: 16, borderLeftWidth: 4, borderLeftColor: '#6366F1' }}>
                                <View style={styles.sectionHeader}>
                                    <Text style={[styles.sectionTitle, { fontSize: 18, fontFamily: 'PlusJakartaSans_700Bold', color: '#4F46E5' }]}>
                                        {t('defi.scenario_title') || "Scénario"}
                                    </Text>
                                    <View style={styles.audioButtonContainer}>
                                        <AudioSection
                                            metadata={{
                                                moduleId: moduleId,
                                                defiId: defiId,
                                                contentType: 'scenario'
                                            }}
                                            textContent={defiContent.scenario}
                                        />
                                    </View>
                                </View>
                                <Text style={[styles.scenarioText, { fontSize: 17, lineHeight: 28, fontFamily: 'PlusJakartaSans_400Regular', color: '#374151' }]}>
                                    {defiContent.scenario}
                                </Text>
                            </View>
                        )}
                        
                        {/* Instruction */}
                        <View style={{ marginBottom: 28, backgroundColor: '#FEF3C7', padding: 20, borderRadius: 16, borderLeftWidth: 4, borderLeftColor: '#F59E0B' }}>
                            <View style={styles.sectionHeader}>
                                <Text style={[styles.sectionTitle, { fontSize: 18, fontFamily: 'PlusJakartaSans_700Bold', color: '#B45309' }]}>
                                    {t('defi.instruction_title') || "Instruction"}
                                </Text>
                                <View style={styles.audioButtonContainer}>
                                    <AudioSection
                                        metadata={{
                                            moduleId: moduleId,
                                            defiId: defiId,
                                            contentType: !isTextDefi ? 'question_complete' : 'instruction'
                                        }}
                                        textContent={!isTextDefi ? defiContent.question : defiContent.instruction}
                                    />
                                </View>
                            </View>
                            <Text style={[styles.instructionText, { fontSize: 17, lineHeight: 28, fontFamily: 'PlusJakartaSans_400Regular', color: '#78350F' }]}>
                                {!isTextDefi ? defiContent.question : defiContent.instruction}
                            </Text>
                        </View>
                    </ScrollView>
                    
                    {/* COLONNE DROITE : Zone de Travail (60%) */}
                    <ScrollView 
                        style={{ 
                            flex: 0.6,
                            backgroundColor: '#F9FAFB',
                        }}
                        contentContainerStyle={{ padding: 40, paddingTop: 32 }}
                        showsVerticalScrollIndicator={true}
                    >
                        {/* Titre Zone de travail */}
                        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 24 }}>
                            <View style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: '#10B981', justifyContent: 'center', alignItems: 'center', marginRight: 14 }}>
                                <Ionicons name="pencil" size={24} color="#FFFFFF" />
                            </View>
                            <Text style={{ fontSize: 24, fontFamily: 'PlusJakartaSans_700Bold', color: '#1F2937' }}>
                                {t('defi.work_area_title') || 'Zone de travail'}
                            </Text>
                        </View>
                        
                        {/* Zone de travail */}
                        <View style={[styles.workArea, { 
                            marginBottom: 28, 
                            backgroundColor: '#FFFFFF', 
                            borderRadius: 20, 
                            padding: 24,
                            shadowColor: '#000',
                            shadowOffset: { width: 0, height: 4 },
                            shadowOpacity: 0.08,
                            shadowRadius: 12,
                            elevation: 4
                        }]}>
                            <DefiContentRenderer 
                                content={defiContent} 
                                responseText={responseText}
                                setResponseText={setResponseText}
                                onQuizValidation={handleQuizValidation}
                                onQuizError={handleQuizError}
                                moduleId={moduleId}
                                defiId={defiId}
                            />
                            
                            {/* Bouton upload image - uniquement pour défis texte */}
                            {console.log('🖼️ DEBUG Upload Button:', { isTextDefi, userId: user?.id, canSubmit })}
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
                        
                        {/* Feedback pour les Quiz */}
                        {!isTextDefi && quizFeedback && (
                            <View style={[
                                styles.feedbackBox,
                                { 
                                    backgroundColor: quizFeedback === 'correct' ? '#D1FAE5' : '#FEE2E2',
                                    marginBottom: 28,
                                    borderRadius: 16,
                                    padding: 18
                                }
                            ]}>
                                <Text style={[
                                    styles.feedbackText,
                                    { 
                                        color: quizFeedback === 'correct' ? '#065F46' : '#991B1B',
                                        fontSize: 17,
                                        fontFamily: 'PlusJakartaSans_600SemiBold'
                                    }
                                ]}>
                                    {quizFeedback === 'correct' 
                                        ? t('defi.correct_answer')
                                        : t('defi.incorrect_answer')
                                    }
                                </Text>
                            </View>
                        )}

                        {/* Boutons d'Action */}
                        <View style={[styles.buttonRow, { flexDirection: 'row', gap: 16 }]}>
                            {defiContent.briefing && (
                                <TouchableOpacity
                                    style={[styles.actionButton, { 
                                        flex: 1, 
                                        backgroundColor: '#3B82F6',
                                        borderRadius: 16,
                                        paddingVertical: 18,
                                        shadowColor: '#3B82F6',
                                        shadowOffset: { width: 0, height: 6 },
                                        shadowOpacity: 0.3,
                                        shadowRadius: 10,
                                        elevation: 6
                                    }]}
                                    onPress={() => setIsBriefingVisible(true)}
                                >
                                    <Ionicons name="information-circle" size={22} color="#FFFFFF" style={{ marginRight: 8 }} />
                                    <Text style={[styles.actionButtonText, { fontSize: 17, fontFamily: 'PlusJakartaSans_600SemiBold' }]}>{t('defi.briefing_button')}</Text>
                                </TouchableOpacity>
                            )}
                            
                            {/* Bouton Soumettre */}
                            {isTextDefi && (
                                <TouchableOpacity
                                    style={[
                                        styles.actionButton, 
                                        styles.submitButton,
                                        { 
                                            flex: 1, 
                                            backgroundColor: '#10B981',
                                            borderRadius: 16,
                                            paddingVertical: 18,
                                            shadowColor: '#10B981',
                                            shadowOffset: { width: 0, height: 6 },
                                            shadowOpacity: 0.3,
                                            shadowRadius: 10,
                                            elevation: 6
                                        },
                                        (!canSubmit || submitting) && styles.disabledButton
                                    ]}
                                    onPress={handleSubmit}
                                    disabled={!canSubmit || submitting}
                                >
                                    <Ionicons name="rocket" size={22} color="#FFFFFF" style={{ marginRight: 8 }} />
                                    <Text style={[
                                        styles.actionButtonText,
                                        { fontSize: 17, fontFamily: 'PlusJakartaSans_600SemiBold' },
                                        (!canSubmit || submitting) && styles.disabledButtonText
                                    ]}>
                                        {existingProgress?.evaluationStatus === 'REVISION_DEMANDEE'
                                            ? t('defi.resubmit_button') || "Soumettre à nouveau"
                                            : t('defi.submit_button') || "Soumettre le Défi"}
                                    </Text>
                                </TouchableOpacity>
                            )}
                        </View>

                        {submitting && <ActivityIndicator size="large" color="#10B981" style={{ marginVertical: 24 }} />}
                    </ScrollView>
                </View>
                </LinearGradient>
            ) : (
                // Mobile : Layout Vertical Premium iPhone
            <ScrollView 
                style={{ flex: 1, backgroundColor: isIPhone ? '#F9FAFB' : undefined }} 
                contentContainerStyle={[styles.scrollContent, isIPhone && { paddingHorizontal: 18, paddingTop: 16 }]}
                showsVerticalScrollIndicator={true}
                bounces={true}
            >
                <View style={styles.container}>
                    {/* En-tête Premium iPhone */}
                    <Text style={[
                        styles.header, 
                        isIPhone && { 
                            fontSize: 22, 
                            fontFamily: 'PlusJakartaSans_700Bold', 
                            color: '#1F2937',
                            marginBottom: 16,
                        }
                    ]}>
                        {defiContent.titre || defiTitle}
                    </Text>
                    
                    {/* Alerte de statut si elle existe */}
                    {statusInfo.message && (
                        <View style={[
                            styles.statusAlert, 
                            { borderLeftColor: statusInfo.color },
                            isIPhone && { borderRadius: 14, padding: 14, marginBottom: 16 }
                        ]}>
                            <Text style={[
                                styles.statusAlertText, 
                                isIPhone && { fontFamily: 'PlusJakartaSans_600SemiBold', fontSize: 14 }
                            ]}>
                                {statusInfo.message}
                            </Text>
                            {existingProgress?.attemptCount && existingProgress.attemptCount > 1 && (
                                <Text style={[
                                    styles.attemptText, 
                                    isIPhone && { fontFamily: 'PlusJakartaSans_500Medium', fontSize: 12 }
                                ]}>
                                    Tentative #{existingProgress.attemptCount}
                                </Text>
                            )}
                        </View>
                    )}
                    
                    {/* Scénario - Carte Premium iPhone */}
                    {defiContent.scenario && (
                        <View style={isIPhone ? {
                            backgroundColor: '#FFFFFF',
                            borderRadius: 16,
                            padding: 16,
                            marginBottom: 14,
                            borderLeftWidth: 4,
                            borderLeftColor: '#6366F1',
                            shadowColor: '#64748B',
                            shadowOffset: { width: 0, height: 2 },
                            shadowOpacity: 0.06,
                            shadowRadius: 8,
                            elevation: 2,
                        } : {}}>
                            <View style={styles.sectionHeader}>
                                {isIPhone ? (
                                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                                        <View style={{ width: 28, height: 28, borderRadius: 8, backgroundColor: '#EEF2FF', justifyContent: 'center', alignItems: 'center' }}>
                                            <Ionicons name="book-outline" size={14} color="#4F46E5" />
                                        </View>
                                        <Text style={{ fontSize: 14, fontFamily: 'PlusJakartaSans_700Bold', color: '#4F46E5' }}>
                                            {t('defi.scenario_title') || "Scénario"}
                                        </Text>
                                    </View>
                                ) : (
                                    <Text style={styles.sectionTitle}>{t('defi.scenario_title') || "Scénario"} :</Text>
                                )}
                                <View style={styles.audioButtonContainer}>
                                    <AudioSection
                                        metadata={{
                                            moduleId: moduleId,
                                            defiId: defiId,
                                            contentType: 'scenario'
                                        }}
                                        textContent={defiContent.scenario}
                                    />
                                </View>
                            </View>
                            <CollapsibleText 
                                text={defiContent.scenario}
                                maxLines={2}
                                style={isIPhone ? { fontSize: 14, lineHeight: 22, color: '#374151', fontFamily: 'PlusJakartaSans_400Regular' } : styles.scenarioText}
                            />
                        </View>
                    )}
                    
                    {/* Instruction - Carte Premium iPhone */}
                    <View style={isIPhone ? {
                        backgroundColor: '#FFFFFF',
                        borderRadius: 16,
                        padding: 16,
                        marginBottom: 14,
                        borderLeftWidth: 4,
                        borderLeftColor: '#F59E0B',
                        shadowColor: '#64748B',
                        shadowOffset: { width: 0, height: 2 },
                        shadowOpacity: 0.06,
                        shadowRadius: 8,
                        elevation: 2,
                    } : {}}>
                        <View style={styles.sectionHeader}>
                            {isIPhone ? (
                                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                                    <View style={{ width: 28, height: 28, borderRadius: 8, backgroundColor: '#FEF3C7', justifyContent: 'center', alignItems: 'center' }}>
                                        <Ionicons name="pencil" size={14} color="#D97706" />
                                    </View>
                                    <Text style={{ fontSize: 14, fontFamily: 'PlusJakartaSans_700Bold', color: '#B45309' }}>
                                        {t('defi.instruction_title') || "Instruction"}
                                    </Text>
                                </View>
                            ) : (
                                <Text style={styles.sectionTitle}>{t('defi.instruction_title') || "Instruction"} :</Text>
                            )}
                            <View style={styles.audioButtonContainer}>
                                <AudioSection
                                    metadata={{
                                        moduleId: moduleId,
                                        defiId: defiId,
                                        contentType: !isTextDefi ? 'question_complete' : 'instruction'
                                    }}
                                    textContent={!isTextDefi ? defiContent.question : defiContent.instruction}
                                />
                            </View>
                        </View>
                        <CollapsibleText 
                            text={!isTextDefi ? defiContent.question : defiContent.instruction}
                            maxLines={2}
                            style={isIPhone ? { fontSize: 14, lineHeight: 22, color: '#78350F', fontFamily: 'PlusJakartaSans_400Regular' } : styles.instructionText}
                        />
                    </View>
                    
                    {/* Zone de travail - Premium iPhone */}
                    <View style={[
                        styles.workArea, 
                        isIPhone && { 
                            backgroundColor: '#FFFFFF', 
                            borderRadius: 16, 
                            padding: 16,
                            shadowColor: '#64748B',
                            shadowOffset: { width: 0, height: 2 },
                            shadowOpacity: 0.06,
                            shadowRadius: 8,
                            elevation: 2,
                        }
                    ]}>
                        <DefiContentRenderer 
                            content={defiContent} 
                            responseText={responseText}
                            setResponseText={setResponseText}
                            onQuizValidation={handleQuizValidation}
                            onQuizError={handleQuizError}
                            moduleId={moduleId}
                            defiId={defiId}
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
                    
                    {/* Feedback pour les Quiz */}
                    {!isTextDefi && quizFeedback && (
                        <View style={[
                            styles.feedbackBox,
                            { backgroundColor: quizFeedback === 'correct' ? '#D1FAE5' : '#FEE2E2' }
                        ]}>
                            <Text style={[
                                styles.feedbackText,
                                { color: quizFeedback === 'correct' ? '#065F46' : '#991B1B' }
                            ]}>
                                {quizFeedback === 'correct' 
                                    ? t('defi.correct_answer')
                                    : t('defi.incorrect_answer')
                                }
                            </Text>
                        </View>
                    )}

                    {/* Boutons d'Action - Premium iPhone */}
                    <View style={[styles.buttonRow, isIPhone && { marginTop: 16, gap: 12 }]}>
                        {defiContent.briefing && (
                            <TouchableOpacity
                                style={[
                                    styles.actionButton, 
                                    { backgroundColor: '#3B82F6' },
                                    isIPhone && { 
                                        borderRadius: 14, 
                                        paddingVertical: 14,
                                        flexDirection: 'row',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        gap: 8,
                                        shadowColor: '#3B82F6',
                                        shadowOffset: { width: 0, height: 4 },
                                        shadowOpacity: 0.25,
                                        shadowRadius: 8,
                                        elevation: 4,
                                    }
                                ]}
                                onPress={() => setIsBriefingVisible(true)}
                            >
                                {isIPhone && <Ionicons name="document-text" size={18} color="#FFFFFF" />}
                                <Text style={[
                                    styles.actionButtonText, 
                                    isIPhone && { fontFamily: 'PlusJakartaSans_700Bold', fontSize: 15 }
                                ]}>
                                    {t('defi.briefing_button')}
                                </Text>
                            </TouchableOpacity>
                        )}
                        
                        {/* Bouton Soumettre (uniquement pour les défis texte) */}
                        {isTextDefi && (
                            <TouchableOpacity
                                style={[
                                    styles.actionButton, 
                                    styles.submitButton,
                                    { backgroundColor: '#4F46E5' },
                                    isIPhone && { 
                                        borderRadius: 14, 
                                        paddingVertical: 14,
                                        flexDirection: 'row',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        gap: 8,
                                        shadowColor: '#4F46E5',
                                        shadowOffset: { width: 0, height: 4 },
                                        shadowOpacity: 0.25,
                                        shadowRadius: 8,
                                        elevation: 4,
                                    },
                                    (!canSubmit || submitting) && styles.disabledButton
                                ]}
                                onPress={handleSubmit}
                                disabled={!canSubmit || submitting}
                            >
                                {isIPhone && <Ionicons name="paper-plane" size={18} color="#FFFFFF" />}
                                <Text style={[
                                    styles.actionButtonText,
                                    isIPhone && { fontFamily: 'PlusJakartaSans_700Bold', fontSize: 15 },
                                    (!canSubmit || submitting) && styles.disabledButtonText
                                ]}>
                                    {existingProgress?.evaluationStatus === 'REVISION_DEMANDEE'
                                        ? t('defi.resubmit_button') || "📤 Soumettre à nouveau"
                                        : t('defi.submit_button') || "Soumettre le Défi"}
                                </Text>
                            </TouchableOpacity>
                        )}
                    </View>

                    {submitting && <ActivityIndicator size="large" color="#3B82F6" style={{ marginVertical: 20 }} />}

                </View>
            </ScrollView>
            )}
            
            {/* Le Modal de la Fiche de Travail Guidée */}
            {defiContent.briefing && (
                <BriefingModal
                    isVisible={isBriefingVisible}
                    onClose={() => setIsBriefingVisible(false)}
                    defiTitle={defiContent.titre || defiTitle}
                    briefingContent={defiContent.briefing}
                    moduleId={moduleId}
                    defiId={defiId}
                />
            )}
            
            {/* Modal de Leçon Stratégique */}
            <StrategicLessonModal
                visible={showLessonModal}
                onClose={handleLessonModalClose}
                lesson={defiContent.leconStrategique}
                isCorrect={lessonIsCorrect}
                isMentorSubmission={isMentorSubmission}
                moduleId={moduleId}
                defiId={defiId}
            />
            
            {/* Modal AI Feedback (Révision Demandée) */}
            <Modal
                visible={showAIFeedbackModal}
                transparent={true}
                animationType="fade"
                onRequestClose={() => setShowAIFeedbackModal(false)}
            >
                <View style={lessonModalStyles.overlay}>
                    <View style={lessonModalStyles.modalContainer}>
                        {/* Header */}
                        <LinearGradient
                            colors={['#F59E0B', '#D97706']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={lessonModalStyles.header}
                        >
                            <Text style={lessonModalStyles.headerEmoji}>🤖</Text>
                            <Text style={lessonModalStyles.headerTitle}>
                                {t('defi.ai_revision_title')}
                            </Text>
                        </LinearGradient>
                        
                        {/* Score (en premier) */}
                        <View style={lessonModalStyles.aiFeedbackScoreContainer}>
                            <Text style={lessonModalStyles.aiFeedbackScoreLabel}>{t('defi.ai_score')}</Text>
                            <View style={lessonModalStyles.scoreCircle}>
                                <Text style={lessonModalStyles.aiFeedbackScoreValue}>{aiFeedbackData?.score}</Text>
                                <Text style={lessonModalStyles.scoreDivider}>/</Text>
                                <Text style={lessonModalStyles.scoreMax}>5</Text>
                            </View>
                        </View>
                        
                        {/* Contenu du Feedback */}
                        <ScrollView 
                            style={lessonModalStyles.content}
                            contentContainerStyle={{ paddingBottom: 20 }}
                        >
                            <Text style={lessonModalStyles.lessonText}>
                                {aiFeedbackData?.feedback}
                            </Text>
                        </ScrollView>
                        
                        {/* Message d'encouragement */}
                        <View style={lessonModalStyles.aiFeedbackFooter}>
                            <Text style={lessonModalStyles.aiFeedbackImproveText}>
                                💪 {t('defi.ai_improve_message')}
                            </Text>
                        </View>
                        
                        {/* Bouton */}
                        <TouchableOpacity
                            style={lessonModalStyles.button}
                            onPress={() => setShowAIFeedbackModal(false)}
                            activeOpacity={0.8}
                        >
                            <Text style={lessonModalStyles.buttonText}>OK</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    );
};

// Styles spécifiques au Rendu de Contenu (Renderer)
const rendererStyles = StyleSheet.create({
    quizContainer: {
        marginBottom: 30,
        padding: isWeb ? 24 : 18,
        backgroundColor: '#F9FAFB',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    questionText: {
        fontSize: isWeb ? 20 : 18,
        fontWeight: '700',
        marginBottom: 20,
        color: '#1F2937',
        lineHeight: isWeb ? 28 : 26,
    },
    optionButton: {
        padding: 16,
        marginVertical: 8,
        borderWidth: 2,
        borderColor: '#E5E7EB',
        borderRadius: 12,
        backgroundColor: 'white',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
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
        backgroundColor: '#F3F4F6',
        justifyContent: 'center',
        alignItems: 'center',
    },
    optionLetterText: {
        fontSize: 15,
        fontWeight: '700',
        color: '#6B7280',
    },
    selectedOption: {
        borderColor: '#3B82F6',
        borderWidth: 2,
        backgroundColor: '#EBF5FF',
    },
    selectedOptionLetter: {
        backgroundColor: '#3B82F6',
    },
    selectedOptionLetterText: {
        color: '#FFFFFF',
    },
    correctOption: {
        backgroundColor: '#D1FAE5',
        borderColor: '#10B981',
        borderWidth: 2,
    },
    incorrectOption: {
        backgroundColor: '#FEE2E2',
        borderColor: '#EF4444',
        borderWidth: 2,
    },
    validationArea: {
        marginTop: 20,
        alignItems: 'center',
    },
    validateButtonInternal: {
        backgroundColor: '#3B82F6',
        paddingVertical: 14,
        paddingHorizontal: 40,
        borderRadius: 12,
        minWidth: 200,
        alignItems: 'center',
        shadowColor: '#3B82F6',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
    },
    disabledValidateButton: {
        backgroundColor: '#D1D5DB',
        opacity: 0.6,
        shadowOpacity: 0,
    },
    validateButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '700',
    },
    optionText: {
        fontSize: isWeb ? 16 : 15,
        color: '#1F2937',
        flex: 1,
        lineHeight: 22,
    },
    textInputContainer: {
        marginBottom: 30,
    },
    simpleInput: { 
        minHeight: isWeb ? 200 : 180, 
        borderColor: '#D1D5DB', 
        borderWidth: 2, 
        padding: 16, 
        borderRadius: 12,
        backgroundColor: 'white',
        fontSize: isWeb ? 16 : 15,
        textAlignVertical: 'top',
        color: '#1F2937',
    },
});

// Styles principaux
const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#E5E7EB' },
  scrollContent: {
    padding: isWeb ? 40 : 20,
    paddingBottom: 100,
  },
  container: {
    width: isWeb ? Math.min(width * 0.9, MAX_WIDTH) : '100%',
    backgroundColor: 'white',
    borderRadius: isWeb ? 16 : 12,
    padding: isWeb ? 40 : 24,
    shadowColor: '#000',
    shadowOpacity: isWeb ? 0.08 : 0.04,
    shadowRadius: isWeb ? 16 : 8,
    shadowOffset: { width: 0, height: isWeb ? 4 : 2 },
    elevation: isWeb ? 8 : 4,
  },
  moduleTag: { 
    fontSize: 13, 
    color: '#FFFFFF', 
    fontWeight: '700', 
    marginBottom: 12,
    backgroundColor: '#3B82F6', // Bleu indigo cohérent
    alignSelf: 'flex-start',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
  },
  header: { fontSize: isWeb ? 28 : 24, fontWeight: '800', color: '#1F2937', marginBottom: 20 },
  subtitle: { fontSize: isWeb ? 18 : 16, color: '#6B7280', marginBottom: 20 },
  
  // Badge Mode Autonome
  soloBadge: {
    backgroundColor: '#D1FAE5',
    borderLeftWidth: 4,
    borderLeftColor: '#10B981',
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
  },
  soloBadgeText: {
    fontSize: 14,
    color: '#065F46',
    fontWeight: '600',
    textAlign: 'center',
  },
  
  // Alerte de statut (Challenge completed!)
  statusAlert: {
    backgroundColor: '#ECFDF5',
    borderLeftWidth: 4,
    borderLeftColor: '#10B981',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  statusAlertText: {
    fontSize: isWeb ? 16 : 15,
    color: '#065F46',
    fontWeight: '700',
    lineHeight: isWeb ? 24 : 20,
  },
  attemptText: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 8,
    fontStyle: 'italic',
  },
  
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 15,
    marginBottom: 10,
  },
  sectionTitle: { fontSize: isWeb ? 20 : 17, fontWeight: '700', color: '#6366F1' },
  audioButtonContainer: {
    marginLeft: 8,
  },
  scenarioText: { fontSize: isWeb ? 18 : 16, color: '#4B5563', marginBottom: 10, lineHeight: isWeb ? 28 : 24 },
  instructionText: { fontSize: isWeb ? 18 : 16, color: '#4B5563', marginBottom: 20, lineHeight: isWeb ? 28 : 24 },
  workArea: { 
    padding: 5, 
    borderRadius: 8, 
    marginBottom: 30,
    backgroundColor: 'white'
  },
  buttonRow: { flexDirection: isWeb ? 'row' : 'column', justifyContent: 'space-around', marginTop: 10, marginBottom: 30, paddingHorizontal: isWeb ? '15%' : 0, gap: 10 },
  actionButton: {
    backgroundColor: '#3B82F6', // Bleu indigo cohérent
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 5,
    minHeight: 54,
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  submitButton: {
    backgroundColor: '#3B82F6', // Bleu indigo cohérent (même couleur pour cohérence)
    shadowColor: '#3B82F6',
  },
  validateButton: {
    backgroundColor: '#3B82F6', // Bleu indigo cohérent
    shadowColor: '#3B82F6',
  },
  disabledButton: {
    backgroundColor: '#D1D5DB',
    opacity: 0.5,
    shadowOpacity: 0,
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  disabledButtonText: {
    color: '#9CA3AF',
  },
  feedbackBox: {
    padding: 15,
    borderRadius: 8,
    marginVertical: 15,
    borderWidth: 2,
  },
  feedbackText: {
    fontSize: 15,
    fontWeight: '600',
    textAlign: 'center',
  },
  lecon: { 
    fontSize: isWeb ? 16 : 14, 
    fontWeight: '500', 
    fontStyle: 'italic', 
    color: '#10B981', 
    borderTopWidth: 1, 
    borderTopColor: '#E5E7EB', 
    paddingTop: 15, 
    textAlign: 'center' 
  },
});

// Styles pour la Modal de Leçon Stratégique
const lessonModalStyles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    modalContainer: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        width: '100%',
        maxWidth: 500,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
        elevation: 10,
    },
    header: {
        padding: 24,
        alignItems: 'center',
    },
    headerEmoji: {
        fontSize: 48,
        marginBottom: 8,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: '700',
        color: '#FFFFFF',
        marginBottom: 8,
    },
    xpBadge: {
        fontSize: 18,
        fontWeight: '600',
        color: '#FFFFFF',
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        paddingHorizontal: 16,
        paddingVertical: 4,
        borderRadius: 12,
    },
    content: {
        padding: 24,
    },
    lessonHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
    },
    lessonIcon: {
        fontSize: 24,
        marginRight: 8,
    },
    lessonTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#1F2937',
    },
    lessonText: {
        fontSize: 16,
        lineHeight: 24,
        color: '#4B5563',
    },
    videoButton: {
        backgroundColor: '#FFFFFF',
        marginTop: 16,
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderRadius: 8,
        alignItems: 'center',
        alignSelf: 'center',
        borderWidth: 1.5,
        borderColor: '#E5E7EB',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    videoButtonText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#6B7280',
    },
    button: {
        backgroundColor: '#4F46E5',
        margin: 20,
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
    },
    buttonText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#FFFFFF',
    },
    // Styles AI Feedback
    aiFeedbackScoreContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 12,
        paddingHorizontal: 16,
        backgroundColor: '#FEF3C7',
        borderRadius: 12,
        marginHorizontal: 20,
        marginTop: 16,
        marginBottom: 12,
        borderWidth: 2,
        borderColor: '#FBBF24',
    },
    aiFeedbackScoreLabel: {
        fontSize: 10,
        fontWeight: '700',
        color: '#92400E',
        textTransform: 'uppercase',
        letterSpacing: 1.2,
        marginBottom: 6,
    },
    scoreCircle: {
        flexDirection: 'row',
        alignItems: 'baseline',
        justifyContent: 'center',
    },
    aiFeedbackScoreValue: {
        fontSize: 40,
        fontWeight: '800',
        color: '#F59E0B',
    },
    scoreDivider: {
        fontSize: 28,
        fontWeight: '400',
        color: '#F59E0B',
        marginHorizontal: 4,
    },
    scoreMax: {
        fontSize: 28,
        fontWeight: '600',
        color: '#F59E0B',
    },
    aiFeedbackFooter: {
        backgroundColor: '#DBEAFE',
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 12,
        marginHorizontal: 20,
        marginBottom: 16,
        borderWidth: 2,
        borderColor: '#60A5FA',
    },
    aiFeedbackImproveText: {
        fontSize: 14,
        fontWeight: '700',
        color: '#1E40AF',
        textAlign: 'center',
        lineHeight: 20,
    },
});

export default DefiScreen;
