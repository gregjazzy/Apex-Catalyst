import React, { useState, useEffect } from 'react';
import { Modal, View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { useTranslation } from 'react-i18next';
import { LinearGradient } from 'expo-linear-gradient';
import { useResponsive } from '../hooks/useResponsive';
import { saveParentQuestionnaire, ChildProfile, getChildProfile } from '../services/dataService';

interface ParentQuestionnaireModalProps {
    visible: boolean;
    explorerId: string;
    explorerName: string;
    onComplete: () => void;
    onSkip: () => void;
}

const ParentQuestionnaireModal: React.FC<ParentQuestionnaireModalProps> = ({
    visible,
    explorerId,
    explorerName,
    onComplete,
    onSkip,
}) => {
    const { t } = useTranslation();
    const { isTablet, isDesktop } = useResponsive();
    const isLargeScreen = isTablet || isDesktop;
    
    const [bestFriend, setBestFriend] = useState('');
    const [favoriteActivity, setFavoriteActivity] = useState('');
    const [favoriteGame, setFavoriteGame] = useState('');
    const [addictionType, setAddictionType] = useState('');
    const [addictionDetail, setAddictionDetail] = useState('');
    const [mainStrength, setMainStrength] = useState('');
    const [mainChallenge1, setMainChallenge1] = useState('');
    const [mainChallenge2, setMainChallenge2] = useState('');
    const [parentGoal1, setParentGoal1] = useState('');
    const [parentGoal2, setParentGoal2] = useState('');
    const [siblingName, setSiblingName] = useState('');
    const [siblingAge, setSiblingAge] = useState('');
    const [parentNotes, setParentNotes] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [loading, setLoading] = useState(false);

    const addictionOptions = [
        { key: 'video_games', label: t('questionnaire.q4_options.video_games') },
        { key: 'tiktok', label: t('questionnaire.q4_options.tiktok') },
        { key: 'youtube', label: t('questionnaire.q4_options.youtube') },
        { key: 'phone', label: t('questionnaire.q4_options.phone') },
        { key: 'none', label: t('questionnaire.q4_options.none') },
    ];

    const strengthOptions = [
        { key: 'creativity', label: t('questionnaire.q5_options.creativity') },
        { key: 'leadership', label: t('questionnaire.q5_options.leadership') },
        { key: 'empathy', label: t('questionnaire.q5_options.empathy') },
        { key: 'curiosity', label: t('questionnaire.q5_options.curiosity') },
        { key: 'perseverance', label: t('questionnaire.q5_options.perseverance') },
    ];

    const challenge1Options = [
        { key: 'shyness', label: t('questionnaire.q6_options.shyness') },
        { key: 'concentration', label: t('questionnaire.q6_options.concentration') },
        { key: 'anger', label: t('questionnaire.q6_options.anger') },
        { key: 'screen_addiction', label: t('questionnaire.q6_options.screen_addiction') },
        { key: 'social', label: t('questionnaire.q6_options.social') },
        { key: 'procrastination', label: t('questionnaire.q6_options.procrastination') },
    ];

    const challenge2Options = [
        { key: 'anxiety', label: t('questionnaire.q7_options.anxiety') },
        { key: 'egocentrism', label: t('questionnaire.q7_options.egocentrism') },
        { key: 'sibling_conflicts', label: t('questionnaire.q7_options.sibling_conflicts') },
        { key: 'empathy_lack', label: t('questionnaire.q7_options.empathy_lack') },
        { key: 'impulsivity', label: t('questionnaire.q7_options.impulsivity') },
        { key: 'organization', label: t('questionnaire.q7_options.organization') },
    ];

    const goalOptions = [
        { key: 'confidence', label: t('questionnaire.q8_options.confidence') },
        { key: 'relationships', label: t('questionnaire.q8_options.relationships') },
        { key: 'emotions', label: t('questionnaire.q8_options.emotions') },
        { key: 'autonomy', label: t('questionnaire.q8_options.autonomy') },
        { key: 'reduce_screens', label: t('questionnaire.q8_options.reduce_screens') },
        { key: 'concentration', label: t('questionnaire.q8_options.concentration') },
    ];

    useEffect(() => {
        const loadExistingData = async () => {
            if (!visible || !explorerId) return;
            setLoading(true);
            try {
                const profile = await getChildProfile(explorerId);
                if (profile) {
                    setBestFriend(profile.best_friend || '');
                    setFavoriteActivity(profile.favorite_activity || '');
                    setFavoriteGame(profile.favorite_game || '');
                    setAddictionType(profile.addiction_type || '');
                    setAddictionDetail(profile.addiction_detail || '');
                    setMainStrength(profile.main_strength || '');
                    setMainChallenge1(profile.main_challenge_1 || '');
                    setMainChallenge2(profile.main_challenge_2 || '');
                    setParentGoal1(profile.parent_goal_1 || '');
                    setParentGoal2(profile.parent_goal_2 || '');
                    setSiblingName(profile.sibling_name || '');
                    setSiblingAge(profile.sibling_age ? profile.sibling_age.toString() : '');
                    setParentNotes(profile.parent_notes || '');
                }
            } catch (error) {
                console.error('Erreur chargement profil:', error);
            } finally {
                setLoading(false);
            }
        };
        loadExistingData();
    }, [visible, explorerId]);

    const handleSubmit = async () => {
        setSubmitting(true);
        try {
            const data: Partial<ChildProfile> = {
                best_friend: bestFriend,
                favorite_activity: favoriteActivity,
                favorite_game: favoriteGame,
                addiction_type: addictionType,
                addiction_detail: addictionDetail,
                main_strength: mainStrength,
                main_challenge_1: mainChallenge1,
                main_challenge_2: mainChallenge2,
                parent_goal_1: parentGoal1,
                parent_goal_2: parentGoal2,
                sibling_name: siblingName,
                sibling_age: siblingAge ? parseInt(siblingAge) : undefined,
                parent_notes: parentNotes,
            };
            const success = await saveParentQuestionnaire(explorerId, data);
            if (success) {
                Alert.alert(t('questionnaire.success_title'), t('questionnaire.success_message') + ' ' + explorerName);
                onComplete();
            } else {
                Alert.alert('Erreur', 'Impossible de sauvegarder');
            }
        } catch (error) {
            console.error('Erreur soumission:', error);
            Alert.alert('Erreur', 'Une erreur est survenue');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <Modal visible={visible} animationType="slide" presentationStyle="pageSheet">
            <View style={styles.container}>
                <LinearGradient
                    colors={['#4F46E5', '#6366F1']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.headerGradient}
                >
                    <Text style={[styles.title, isLargeScreen && styles.titleTablet]}>
                        ✨ {t('questionnaire.title')} {explorerName}
                    </Text>
                    <Text style={[styles.subtitle, isLargeScreen && styles.subtitleTablet]}>
                        {t('questionnaire.subtitle')}
                    </Text>
                </LinearGradient>

                {loading ? (
                    <View style={styles.loadingContainer}>
                        <ActivityIndicator size="large" color="#4F46E5" />
                        <Text style={styles.loadingText}>{t('questionnaire.loading')}</Text>
                    </View>
                ) : (
                    <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
                    <View style={styles.section}>
                        <Text style={styles.question}>1. {t('questionnaire.q1')}</Text>
                        <TextInput
                            style={styles.input}
                            placeholder={t('questionnaire.q1_placeholder')}
                            value={bestFriend}
                            onChangeText={setBestFriend}
                        />
                    </View>

                    <View style={styles.section}>
                        <Text style={styles.question}>2. {t('questionnaire.q2')}</Text>
                        <TextInput
                            style={styles.input}
                            placeholder={t('questionnaire.q2_placeholder')}
                            value={favoriteActivity}
                            onChangeText={setFavoriteActivity}
                        />
                    </View>

                    <View style={styles.section}>
                        <Text style={styles.question}>3. {t('questionnaire.q3')}</Text>
                        <TextInput
                            style={styles.input}
                            placeholder={t('questionnaire.q3_placeholder')}
                            value={favoriteGame}
                            onChangeText={setFavoriteGame}
                        />
                    </View>

                    <View style={styles.section}>
                        <Text style={styles.question}>4. {t('questionnaire.q4')}</Text>
                        <View style={styles.optionsRow}>
                            {addictionOptions.map((opt) => (
                                <TouchableOpacity
                                    key={opt.key}
                                    style={[styles.optionButton, addictionType === opt.label && styles.optionSelected]}
                                    onPress={() => setAddictionType(opt.label)}
                                >
                                    <Text style={[styles.optionText, addictionType === opt.label && styles.optionTextSelected]}>
                                        {opt.label}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                        {addictionType && addictionType !== t('questionnaire.q4_options.none') && (
                            <TextInput
                                style={[styles.input, styles.inputSmall]}
                                placeholder={t('questionnaire.q4_detail')}
                                value={addictionDetail}
                                onChangeText={setAddictionDetail}
                            />
                        )}
                    </View>

                    <View style={styles.section}>
                        <Text style={styles.question}>5. {t('questionnaire.q5')}</Text>
                        <View style={styles.optionsRow}>
                            {strengthOptions.map((opt) => (
                                <TouchableOpacity
                                    key={opt.key}
                                    style={[styles.optionButton, mainStrength === opt.label && styles.optionSelected]}
                                    onPress={() => setMainStrength(opt.label)}
                                >
                                    <Text style={[styles.optionText, mainStrength === opt.label && styles.optionTextSelected]}>
                                        {opt.label}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>

                    <View style={styles.section}>
                        <Text style={styles.question}>6. {t('questionnaire.q6')}</Text>
                        <View style={styles.optionsColumn}>
                            {challenge1Options.map((opt) => (
                                <TouchableOpacity
                                    key={opt.key}
                                    style={[styles.optionButtonWide, mainChallenge1 === opt.label && styles.optionSelected]}
                                    onPress={() => setMainChallenge1(opt.label)}
                                >
                                    <Text style={[styles.optionText, mainChallenge1 === opt.label && styles.optionTextSelected]}>
                                        {opt.label}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>

                    <View style={styles.section}>
                        <Text style={styles.question}>7. {t('questionnaire.q7')}</Text>
                        <View style={styles.optionsColumn}>
                            {challenge2Options.map((opt) => (
                                <TouchableOpacity
                                    key={opt.key}
                                    style={[styles.optionButtonWide, mainChallenge2 === opt.label && styles.optionSelected]}
                                    onPress={() => setMainChallenge2(opt.label)}
                                >
                                    <Text style={[styles.optionText, mainChallenge2 === opt.label && styles.optionTextSelected]}>
                                        {opt.label}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>

                    <View style={styles.section}>
                        <Text style={styles.question}>8. {t('questionnaire.q8')}</Text>
                        <Text style={styles.questionSubtext}>{t('questionnaire.q8_subtitle')}</Text>
                        <View style={styles.optionsColumn}>
                            {goalOptions.map((opt) => (
                                <TouchableOpacity
                                    key={opt.key}
                                    style={[
                                        styles.optionButtonWide, 
                                        (parentGoal1 === opt.label || parentGoal2 === opt.label) && styles.optionSelected
                                    ]}
                                    onPress={() => {
                                        if (parentGoal1 === opt.label) {
                                            setParentGoal1(parentGoal2);
                                            setParentGoal2('');
                                        } else if (parentGoal2 === opt.label) {
                                            setParentGoal2('');
                                        } else if (!parentGoal1) {
                                            setParentGoal1(opt.label);
                                        } else if (!parentGoal2) {
                                            setParentGoal2(opt.label);
                                        } else {
                                            setParentGoal1(opt.label);
                                        }
                                    }}
                                >
                                    <Text style={[
                                        styles.optionText, 
                                        (parentGoal1 === opt.label || parentGoal2 === opt.label) && styles.optionTextSelected
                                    ]}>
                                        {opt.label}
                                        {parentGoal1 === opt.label && ' (1)'}
                                        {parentGoal2 === opt.label && ' (2)'}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>

                    <View style={styles.section}>
                        <Text style={styles.question}>9. {t('questionnaire.q9')}</Text>
                        <TextInput
                            style={styles.input}
                            placeholder={t('questionnaire.q9_name')}
                            value={siblingName}
                            onChangeText={setSiblingName}
                        />
                        <TextInput
                            style={[styles.input, styles.inputSmall]}
                            placeholder={t('questionnaire.q9_age')}
                            keyboardType="number-pad"
                            value={siblingAge}
                            onChangeText={setSiblingAge}
                        />
                    </View>

                    <View style={styles.section}>
                        <Text style={styles.question}>10. {t('questionnaire.q10')}</Text>
                        <TextInput
                            style={[styles.input, styles.inputMultiline]}
                            placeholder={t('questionnaire.q10_placeholder')}
                            multiline
                            numberOfLines={4}
                            value={parentNotes}
                            onChangeText={setParentNotes}
                        />
                    </View>
                </ScrollView>
                )}

                <View style={styles.footer}>
                    <TouchableOpacity 
                        style={[styles.skipButton, isLargeScreen && styles.skipButtonTablet]} 
                        onPress={onSkip}
                        activeOpacity={0.7}
                    >
                        <Text style={styles.skipButtonText}>{t('questionnaire.skip')}</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.submitButton, submitting && styles.submitButtonDisabled, isLargeScreen && styles.submitButtonTablet]}
                        onPress={handleSubmit}
                        disabled={submitting}
                        activeOpacity={0.8}
                    >
                        <LinearGradient
                            colors={submitting ? ['#9CA3AF', '#9CA3AF'] : ['#10B981', '#059669']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            style={styles.submitButtonGradient}
                        >
                            {submitting && <ActivityIndicator size="small" color="#fff" style={{ marginRight: 8 }} />}
                            <Text style={styles.submitButtonText}>
                                {submitting ? t('questionnaire.submitting') : t('questionnaire.submit')}
                            </Text>
                        </LinearGradient>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F9FAFB' },
    headerGradient: { 
        padding: 24, 
        paddingTop: 40,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 6,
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
        fontSize: 15, 
        color: 'rgba(255,255,255,0.9)', 
        lineHeight: 22,
    },
    subtitleTablet: {
        fontSize: 17,
    },
    loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    loadingText: { fontSize: 16, color: '#6B7280', marginTop: 12 },
    scrollView: { flex: 1 },
    scrollContent: { padding: 20, paddingBottom: 40 },
    section: { marginBottom: 28 },
    question: { 
        fontSize: 17, 
        fontWeight: '700', 
        color: '#1F2937', 
        marginBottom: 14,
        lineHeight: 24,
    },
    questionSubtext: { 
        fontSize: 14, 
        color: '#6B7280', 
        marginBottom: 12, 
        fontStyle: 'italic',
        lineHeight: 20,
    },
    input: { 
        backgroundColor: '#fff', 
        borderWidth: 2, 
        borderColor: '#E5E7EB', 
        borderRadius: 12, 
        padding: 14, 
        fontSize: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 1,
    },
    inputSmall: { marginTop: 10 },
    inputMultiline: { height: 120, textAlignVertical: 'top', lineHeight: 22 },
    optionsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
    optionsColumn: { gap: 10 },
    optionButton: { 
        backgroundColor: '#fff', 
        borderWidth: 2, 
        borderColor: '#E5E7EB', 
        borderRadius: 12, 
        paddingVertical: 10, 
        paddingHorizontal: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 1,
    },
    optionButtonWide: { 
        backgroundColor: '#fff', 
        borderWidth: 2, 
        borderColor: '#E5E7EB', 
        borderRadius: 12, 
        paddingVertical: 14, 
        paddingHorizontal: 18,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 1,
    },
    optionSelected: { 
        backgroundColor: '#4F46E5', 
        borderColor: '#4F46E5',
        shadowColor: '#4F46E5',
        shadowOpacity: 0.3,
    },
    optionText: { fontSize: 15, color: '#1F2937', fontWeight: '500' },
    optionTextSelected: { color: '#fff', fontWeight: '700' },
    footer: { 
        flexDirection: 'row', 
        padding: 18, 
        backgroundColor: '#fff', 
        borderTopWidth: 1, 
        borderTopColor: '#E5E7EB', 
        gap: 14,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 4,
    },
    skipButton: { 
        flex: 1, 
        backgroundColor: '#F3F4F6', 
        borderRadius: 14, 
        padding: 18, 
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#E5E7EB',
    },
    skipButtonTablet: {
        padding: 20,
    },
    skipButtonText: { fontSize: 16, fontWeight: '700', color: '#6B7280' },
    submitButton: { 
        flex: 2, 
        borderRadius: 14, 
        overflow: 'hidden',
        shadowColor: '#10B981',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 6,
    },
    submitButtonTablet: {
        flex: 2.5,
    },
    submitButtonDisabled: { 
        shadowColor: '#9CA3AF',
        shadowOpacity: 0.2,
    },
    submitButtonGradient: {
        padding: 18,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
    },
    submitButtonText: { fontSize: 17, fontWeight: '800', color: '#fff', letterSpacing: 0.5 },
});

export default ParentQuestionnaireModal;
