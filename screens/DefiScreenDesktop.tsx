// /screens/DefiScreenDesktop.tsx - VERSION DESKTOP OPTIMISÉE

import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, Platform, Dimensions, ScrollView, Alert, TextInput, TouchableOpacity, ActivityIndicator, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import { useFocusEffect } from '@react-navigation/native';
import { saveDefiProgress, fetchExplorerProgressForDefi, ExplorerProgressItem, getExplorerProfile, willUnlockNewBadge } from '../services/dataService';
import { useAuth } from '../hooks/useAuth';
import { LinearGradient } from 'expo-linear-gradient';
import { supabase } from '../config/supabase';
import { AudioSection } from '../components/AudioSection';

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
                    {expanded ? '▲ Voir moins' : '▼ Voir plus'}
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
            <TextInput
                style={workStyles.textInput}
                placeholder={t('defi.write_here') || "Écris ta réponse ici..."}
                multiline
                numberOfLines={10}
                value={responseText}
                onChangeText={setResponseText}
            />
                onResult={(text) => setResponseText(prev => prev ? `${prev} ${text}` : text)}
                language={i18n.language === 'en' ? 'en' : 'fr'}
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
    const [showLessonModal, setShowLessonModal] = useState(false);
    const [lessonIsCorrect, setLessonIsCorrect] = useState(false);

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
                setShowLessonModal(true);
                if (hasBadge) navigation.navigate('Explorer', { shouldReload: true });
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
        if (!user?.id) return;

        setSubmitting(true);
        try {
            // 🔍 Vérifier si l'IA est activée pour cet explorateur
            const { data: explorerData } = await supabase
                .from('explorers')
                .select('ai_validation_enabled')
                .eq('explorer_uuid', user.id)
                .single();
            
            const aiEnabled = explorerData?.ai_validation_enabled !== false;
            
            // Déterminer le statut
            let status: 'VALIDE' | 'SOUMIS' | 'COMPLETION_IMMEDIATE';
            
            if (isSoloExplorer) {
                if (!aiEnabled) {
                    // Solo SANS IA = impossible
                    Alert.alert(
                        t('global.error'),
                        "La validation automatique par IA est désactivée. Vous devez activer un mentor pour soumettre ce défi."
                    );
                    setSubmitting(false);
                    return;
                }
                status = 'COMPLETION_IMMEDIATE';
            } else {
                status = 'SOUMIS';
            }
            
            const result = await saveDefiProgress(user.id, moduleId, defiId, responseText, status, isSoloExplorer ? 100 : 0);

            // Si l'IA a refusé (mode solo), afficher le feedback
            if (result && !result.aiValidated && result.aiFeedback) {
                Alert.alert(
                    '🤖 Révision Demandée',
                    `${result.aiFeedback}\n\nScore: ${result.aiScore || 0}/100\n\nAméliore ta réponse et réessaie !`,
                    [{ text: 'OK' }]
                );
                return;
            }

            if (isSoloExplorer) {
                // Mode solo : afficher la modale de succès
                const hasBadge = await willUnlockNewBadge(user.id, moduleId, defiId);
                setLessonIsCorrect(true);
                setShowLessonModal(true);
                if (hasBadge) navigation.navigate('Explorer', { shouldReload: true });
            } else {
                // Mode mentor : juste un message, pas de modale
                Alert.alert(
                    t('defi.submit_title') || '📤 Défi soumis !',
                    t('defi.submit_message') || 'Ton mentor va le corriger bientôt.',
                    [
                        {
                            text: 'OK',
                            onPress: () => navigation.goBack()
                        }
                    ]
                );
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
        if (lessonIsCorrect) {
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
                {/* PANEL GAUCHE: Instructions + Briefing */}
                <View style={styles.leftPanel}>
                    <ScrollView style={styles.leftScroll} contentContainerStyle={styles.leftScrollContent}>
                        {/* Header */}
                        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                            <Text style={styles.backIcon}>←</Text>
                            <Text style={styles.backText}>{t('global.back')}</Text>
                        </TouchableOpacity>

                        <Text style={styles.moduleTag}>{moduleId.toUpperCase()}</Text>
                        <Text style={styles.title}>{defiContent.titre}</Text>

                        {/* Tabs */}
                        <View style={styles.tabs}>
                            <TouchableOpacity
                                style={[styles.tab, activeTab === 'instruction' && styles.activeTab]}
                                onPress={() => setActiveTab('instruction')}
                            >
                                <Text style={[styles.tabText, activeTab === 'instruction' && styles.activeTabText]}>
                                    📋 Instructions
                                </Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={[styles.tab, activeTab === 'briefing' && styles.activeTab]}
                                onPress={() => setActiveTab('briefing')}
                            >
                                <Text style={[styles.tabText, activeTab === 'briefing' && styles.activeTabText]}>
                                    🎯 Briefing
                                </Text>
                            </TouchableOpacity>
                        </View>

                        {/* Contenu selon l'onglet */}
                        {activeTab === 'instruction' ? (
                            <View style={styles.tabContent}>
                                {defiContent.scenario && (
                                    <>
                                        <View style={styles.sectionHeader}>
                                            <Text style={styles.sectionTitle}>📖 Scénario</Text>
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
                                            style={styles.text}
                                        />
                                    </>
                                )}
                                <View style={styles.sectionHeader}>
                                    <Text style={styles.sectionTitle}>📝 Instruction</Text>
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
                                {!isTextDefi && (
                                    <Text style={styles.quizInstruction}>{t('defi.quiz_instruction')}</Text>
                                )}
                                <CollapsibleText 
                                    text={!isTextDefi ? defiContent.question : defiContent.instruction}
                                    maxLines={2}
                                    style={styles.text}
                                />
                            </View>
                        ) : (
                            <View style={styles.tabContent}>
                                <Text style={styles.sectionTitle}>🎯 Étapes du Briefing</Text>
                                {defiContent.briefing && Object.keys(defiContent.briefing).map((key, index) => {
                                    const step = defiContent.briefing[key];
                                    return (
                                        <View key={key} style={styles.stepCard}>
                                            <View style={styles.stepHeader}>
                                                <View style={styles.stepNumber}>
                                                    <Text style={styles.stepNumberText}>{index + 1}</Text>
                                                </View>
                                                <Text style={styles.stepTitle}>{step.titre}</Text>
                                            </View>
                                            <Text style={styles.stepText}>{step.instruction}</Text>
                                        </View>
                                    );
                                })}
                            </View>
                        )}

                        {/* Leçon stratégique en bas */}
                        <View style={styles.lessonBox}>
                            <Text style={styles.lessonTitle}>💡 Leçon Stratégique</Text>
                            <Text style={styles.lessonText}>{defiContent.leconStrategique}</Text>
                        </View>
                    </ScrollView>
                </View>

                {/* PANEL DROIT: Zone de travail */}
                <View style={styles.rightPanel}>
                    <ScrollView style={styles.rightScroll} contentContainerStyle={styles.rightScrollContent}>
                        <Text style={styles.workTitle}>✍️ {t('defi.work_area')}</Text>
                        
                        {isSoloExplorer && (
                            <View style={styles.soloBadge}>
                                <Text style={styles.soloBadgeText}>🤖 {t('defi.solo_mode')}</Text>
                            </View>
                        )}

                        {existingProgress && existingProgress.evaluationStatus === 'REVISION' && (
                            <View style={styles.revisionAlert}>
                                <Text style={styles.revisionText}>
                                    🔄 {t('defi.revision_needed')}
                                    {existingProgress.mentorComment && `\n\n💬 ${existingProgress.mentorComment}`}
                                </Text>
                            </View>
                        )}

                        <WorkAreaRenderer
                            content={defiContent}
                            responseText={responseText}
                            setResponseText={setResponseText}
                            onQuizValidation={handleQuizValidation}
                            onQuizError={handleQuizError}
                        />

                        {/* Boutons de soumission */}
                        {isTextDefi && canSubmit && !quizValidated && (
                            <View style={styles.submitArea}>
                                <TouchableOpacity
                                    style={[styles.submitButton, submitting && styles.disabledButton]}
                                    onPress={handleSubmit}
                                    disabled={submitting}
                                >
                                    {submitting ? (
                                        <ActivityIndicator color="#fff" />
                                    ) : (
                                        <Text style={styles.submitButtonText}>
                                            {isSoloExplorer ? '✅ Terminer' : '📤 Soumettre au Mentor'}
                                        </Text>
                                    )}
                                </TouchableOpacity>
                            </View>
                        )}

                        {existingProgress?.evaluationStatus === 'VALIDE' && (
                            <View style={styles.validatedBadge}>
                                <Text style={styles.validatedText}>✅ {t('defi.status_completed')}</Text>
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
        minHeight: 200,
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

export default DefiScreenDesktop;
