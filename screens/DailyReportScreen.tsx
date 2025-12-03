// screens/DailyReportScreen.tsx - Rapport du défi quotidien (MOBILE + iPad)

import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, ActivityIndicator, useWindowDimensions } from 'react-native';
import { TextInputWithVoice } from '../components/TextInputWithVoice';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { submitDailyReport } from '../services/dailyChallengeService';
import ImageUploadButton from '../components/ImageUploadButton';
import { getDefiImage, UploadedImage } from '../services/imageUploadService';
import { useAuth } from '../hooks/useAuth';

type DailyReportScreenProps = NativeStackScreenProps<any, 'DailyReport'>;

const DailyReportScreen: React.FC<DailyReportScreenProps> = ({ navigation, route }) => {
    const { t, i18n } = useTranslation();
    const { user } = useAuth();
    const { challengeId } = route.params as { challengeId: string };
    
    const [whatDid, setWhatDid] = useState('');
    const [howWent, setHowWent] = useState('');
    const [whatLearned, setWhatLearned] = useState('');
    const [rating, setRating] = useState<number | null>(null);
    const [submitting, setSubmitting] = useState(false);
    const [uploadedImage, setUploadedImage] = useState<UploadedImage | null>(null);
    
    // Charger l'image existante au montage
    useEffect(() => {
        const loadExistingImage = async () => {
            if (user?.id && challengeId) {
                const existingImage = await getDefiImage(user.id, 'daily', challengeId);
                setUploadedImage(existingImage);
            }
        };
        loadExistingImage();
    }, [user?.id, challengeId]);
    
    // Détection iPad paysage et portrait
    const { width, height } = useWindowDimensions();
    const isIPadLandscape = width >= 1024 && width > height;
    const isIPadPortrait = width >= 768 && height > width && !isIPadLandscape;
    

    const handleSubmit = async () => {
        if (!whatDid.trim() || !howWent.trim() || !whatLearned.trim() || rating === null) {
            Alert.alert(t('daily_challenge.attention'), t('daily_challenge.fill_all_fields'));
            return;
        }

        setSubmitting(true);
        try {
            // Récupérer la langue actuelle de l'interface
            const currentLanguage = i18n.language.startsWith('fr') ? 'fr' : 'en';
            console.log('🌐 [DailyReport] Langue détectée:', i18n.language, '→', currentLanguage);
            
            const result = await submitDailyReport(challengeId, {
                what_did: whatDid,
                how_went: howWent,
                what_learned: whatLearned,
                self_rating: rating,
            }, currentLanguage);

            if (result.success) {
                // Afficher le feedback de l'IA immédiatement
                navigation.navigate('DailyFeedback', { 
                    aiFeedback: result.aiFeedback || t('daily_challenge.no_feedback'),
                    validated: result.validated,
                    aiScore: result.aiScore || 0,
                    xpEarned: result.validated ? 30 : 0,
                    challengeId
                });
            } else {
                Alert.alert(t('global.error'), 'Impossible de soumettre le rapport');
            }
        } catch (error) {
            console.error('Erreur soumission:', error);
            Alert.alert(t('global.error'), 'Une erreur est survenue');
        } finally {
            setSubmitting(false);
        }
    };

    // ============ RENDU iPad PAYSAGE ============
    // Rendu iPad (paysage ET portrait)
    const isIPad = isIPadLandscape || isIPadPortrait;
    if (isIPad) {
        return (
            <SafeAreaView style={iPadStyles.safeArea}>
                <ScrollView 
                    contentContainerStyle={iPadStyles.scrollContent}
                    showsVerticalScrollIndicator={false}
                >
                    {/* Header */}
                    <View style={iPadStyles.header}>
                        <View style={iPadStyles.titleRow}>
                            <Ionicons name="document-text" size={28} color="#4F46E5" />
                            <Text style={iPadStyles.title}>{t('daily_challenge.report_title')}</Text>
                        </View>
                        <Text style={iPadStyles.subtitle}>{t('daily_challenge.report_subtitle')}</Text>
                    </View>

                    {/* Layout 2 colonnes (paysage) ou 1 colonne (portrait) */}
                    <View style={[iPadStyles.columns, isIPadPortrait && { flexDirection: 'column' }]}>
                        {/* Colonne gauche */}
                        <View style={[iPadStyles.leftColumn, isIPadPortrait && { flex: undefined, marginRight: 0, marginBottom: 0 }]}>
                            {/* Question 1 */}
                            <View style={iPadStyles.questionCard}>
                                <View style={iPadStyles.questionHeader}>
                                    <View style={iPadStyles.questionNumber}>
                                        <Text style={iPadStyles.questionNumberText}>1</Text>
                                    </View>
                                    <Text style={iPadStyles.questionTitle}>{t('daily_challenge.what_did')}</Text>
                                </View>
                                <TextInputWithVoice
                                    containerStyle={{ flex: 1 }}
                                    style={[iPadStyles.textInput, isIPadPortrait && { minHeight: 120 }]}
                                    placeholder={t('daily_challenge.what_did_placeholder')}
                                    multiline
                                    value={whatDid}
                                    onChangeText={setWhatDid}
                                    onVoiceResult={(text) => setWhatDid(prev => prev ? `${prev} ${text}` : text)}
                                />
                            </View>

                            {/* Question 2 */}
                            <View style={iPadStyles.questionCard}>
                                <View style={iPadStyles.questionHeader}>
                                    <View style={[iPadStyles.questionNumber, { backgroundColor: '#10B981' }]}>
                                        <Text style={iPadStyles.questionNumberText}>2</Text>
                                    </View>
                                    <Text style={iPadStyles.questionTitle}>{t('daily_challenge.how_went')}</Text>
                                </View>
                                <TextInputWithVoice
                                    containerStyle={{ flex: 1 }}
                                    style={[iPadStyles.textInput, isIPadPortrait && { minHeight: 120 }]}
                                    placeholder={t('daily_challenge.how_went_placeholder')}
                                    multiline
                                    value={howWent}
                                    onChangeText={setHowWent}
                                    onVoiceResult={(text) => setHowWent(prev => prev ? `${prev} ${text}` : text)}
                                />
                            </View>
                        </View>

                        {/* Colonne droite */}
                        <View style={[iPadStyles.rightColumn, isIPadPortrait && { flex: undefined }]}>
                            {/* Question 3 */}
                            <View style={iPadStyles.questionCard}>
                                <View style={iPadStyles.questionHeader}>
                                    <View style={[iPadStyles.questionNumber, { backgroundColor: '#F59E0B' }]}>
                                        <Text style={iPadStyles.questionNumberText}>3</Text>
                                    </View>
                                    <Text style={iPadStyles.questionTitle}>{t('daily_challenge.what_learned')}</Text>
                                </View>
                                <TextInputWithVoice
                                    containerStyle={{ flex: 1 }}
                                    style={[iPadStyles.textInput, isIPadPortrait && { minHeight: 120 }]}
                                    placeholder={t('daily_challenge.what_learned_placeholder')}
                                    multiline
                                    value={whatLearned}
                                    onChangeText={setWhatLearned}
                                    onVoiceResult={(text) => setWhatLearned(prev => prev ? `${prev} ${text}` : text)}
                                />
                            </View>

                            {/* Auto-évaluation */}
                            <View style={iPadStyles.ratingCard}>
                                <View style={iPadStyles.ratingHeader}>
                                    <Ionicons name="star" size={22} color="#D97706" />
                                    <Text style={iPadStyles.ratingTitle}>{t('daily_challenge.self_rating')}</Text>
                                </View>
                                <View style={iPadStyles.ratingButtons}>
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <TouchableOpacity
                                            key={star}
                                            style={[
                                                iPadStyles.ratingButton,
                                                rating === star && iPadStyles.ratingButtonSelected,
                                            ]}
                                            onPress={() => setRating(star)}
                                        >
                                            <Text style={[
                                                iPadStyles.ratingButtonText,
                                                rating === star && iPadStyles.ratingButtonTextSelected,
                                            ]}>
                                                {star}
                                            </Text>
                                        </TouchableOpacity>
                                    ))}
                                </View>
                                <View style={iPadStyles.ratingLabels}>
                                    <View style={iPadStyles.ratingLabelRow}>
                                        <Ionicons name="sad-outline" size={18} color="#78350F" />
                                        <Text style={iPadStyles.ratingLabel}>{t('daily_challenge.rating_not_good')}</Text>
                                    </View>
                                    <View style={iPadStyles.ratingLabelRow}>
                                        <Ionicons name="happy-outline" size={18} color="#78350F" />
                                        <Text style={iPadStyles.ratingLabel}>{t('daily_challenge.rating_very_good')}</Text>
                                    </View>
                                </View>
                            </View>

                            {/* Bouton upload image */}
                            {user?.id && (
                                <ImageUploadButton
                                    userId={user.id}
                                    moduleId="daily"
                                    defiId={challengeId}
                                    defiContext={t('daily_challenge.report_title')}
                                    existingImage={uploadedImage}
                                    onImageUploaded={(image) => setUploadedImage(image)}
                                    onImageDeleted={() => setUploadedImage(null)}
                                    disabled={submitting}
                                />
                            )}

                            {/* Bouton soumission */}
                            <TouchableOpacity
                                style={[iPadStyles.submitButton, submitting && iPadStyles.submitButtonDisabled]}
                                onPress={handleSubmit}
                                disabled={submitting}
                                activeOpacity={0.8}
                            >
                                <LinearGradient
                                    colors={['#4F46E5', '#7C3AED']}
                                    style={iPadStyles.submitGradient}
                                >
                                    {submitting ? (
                                        <ActivityIndicator color="#fff" />
                                    ) : (
                                        <>
                                            <Ionicons name="paper-plane" size={20} color="#fff" />
                                            <Text style={iPadStyles.submitButtonText}>{t('daily_challenge.submit')}</Text>
                                        </>
                                    )}
                                </LinearGradient>
                            </TouchableOpacity>
                        </View>
                    </View>
                </ScrollView>
            </SafeAreaView>
        );
    }

    // ============ RENDU MOBILE ============
    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.container}>
                    <Text style={styles.title}>📝 {t('daily_challenge.report_title')}</Text>
                    <Text style={styles.subtitle}>{t('daily_challenge.report_subtitle')}</Text>

                    {/* Question 1 */}
                    <View style={styles.questionCard}>
                        <Text style={styles.questionTitle}>1️⃣ {t('daily_challenge.what_did')}</Text>
                        <TextInputWithVoice
                            style={styles.textInput}
                            placeholder={t('daily_challenge.what_did_placeholder')}
                            multiline
                            numberOfLines={4}
                            value={whatDid}
                            onChangeText={setWhatDid}
                            onVoiceResult={(text) => setWhatDid(prev => prev ? `${prev} ${text}` : text)}
                        />
                    </View>

                    {/* Question 2 */}
                    <View style={styles.questionCard}>
                        <Text style={styles.questionTitle}>2️⃣ {t('daily_challenge.how_went')}</Text>
                        <TextInputWithVoice
                            style={styles.textInput}
                            placeholder={t('daily_challenge.how_went_placeholder')}
                            multiline
                            numberOfLines={4}
                            value={howWent}
                            onChangeText={setHowWent}
                            onVoiceResult={(text) => setHowWent(prev => prev ? `${prev} ${text}` : text)}
                        />
                    </View>

                    {/* Question 3 */}
                    <View style={styles.questionCard}>
                        <Text style={styles.questionTitle}>3️⃣ {t('daily_challenge.what_learned')}</Text>
                        <TextInputWithVoice
                            style={styles.textInput}
                            placeholder={t('daily_challenge.what_learned_placeholder')}
                            multiline
                            numberOfLines={4}
                            value={whatLearned}
                            onChangeText={setWhatLearned}
                            onVoiceResult={(text) => setWhatLearned(prev => prev ? `${prev} ${text}` : text)}
                        />
                    </View>

                    {/* Auto-évaluation */}
                    <View style={styles.ratingCard}>
                        <Text style={styles.ratingTitle}>⭐ {t('daily_challenge.self_rating')}</Text>
                        <View style={styles.ratingButtons}>
                            {[1, 2, 3, 4, 5].map((star) => (
                                <TouchableOpacity
                                    key={star}
                                    style={[
                                        styles.ratingButton,
                                        rating === star && styles.ratingButtonSelected,
                                    ]}
                                    onPress={() => setRating(star)}
                                >
                                    <Text style={[
                                        styles.ratingButtonText,
                                        rating === star && styles.ratingButtonTextSelected,
                                    ]}>
                                        {star}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                        <View style={styles.ratingLabels}>
                            <Text style={styles.ratingLabel}>😕 {t('daily_challenge.rating_not_good')}</Text>
                            <Text style={styles.ratingLabel}>😊 {t('daily_challenge.rating_very_good')}</Text>
                        </View>
                    </View>

                    {/* Bouton upload image */}
                    {user?.id && (
                        <ImageUploadButton
                            userId={user.id}
                            moduleId="daily"
                            defiId={challengeId}
                            defiContext={t('daily_challenge.report_title')}
                            existingImage={uploadedImage}
                            onImageUploaded={(image) => setUploadedImage(image)}
                            onImageDeleted={() => setUploadedImage(null)}
                            disabled={submitting}
                        />
                    )}

                    {/* Bouton soumission */}
                    <TouchableOpacity
                        style={[styles.submitButton, submitting && styles.disabledButton]}
                        onPress={handleSubmit}
                        disabled={submitting}
                        activeOpacity={0.8}
                    >
                        {submitting ? (
                            <ActivityIndicator color="#fff" />
                        ) : (
                            <Text style={styles.submitButtonText}>✨ {t('daily_challenge.submit')}</Text>
                        )}
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: '#F9FAFB' },
    scrollContent: { padding: 20, paddingBottom: 40 },
    container: { flex: 1 },
    title: { fontSize: 28, fontWeight: 'bold', color: '#1F2937', marginBottom: 8 },
    subtitle: { fontSize: 16, color: '#6B7280', marginBottom: 32 },
    questionCard: {
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 20,
        marginBottom: 20,
        borderLeftWidth: 4,
        borderLeftColor: '#4F46E5',
    },
    questionTitle: { fontSize: 18, fontWeight: '600', color: '#1F2937', marginBottom: 12 },
    textInput: {
        backgroundColor: '#F9FAFB',
        borderRadius: 12,
        padding: 16,
        fontSize: 16,
        color: '#1F2937',
        borderWidth: 1,
        borderColor: '#E5E7EB',
        textAlignVertical: 'top',
    },
    ratingCard: {
        backgroundColor: '#FEF3C7',
        borderRadius: 16,
        padding: 24,
        marginBottom: 32,
    },
    ratingTitle: { fontSize: 18, fontWeight: '600', color: '#92400E', marginBottom: 16, textAlign: 'center' },
    ratingButtons: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    ratingButton: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: '#fff',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#E5E7EB',
    },
    ratingButtonSelected: {
        backgroundColor: '#4F46E5',
        borderColor: '#4F46E5',
    },
    ratingButtonText: { fontSize: 20, fontWeight: 'bold', color: '#6B7280' },
    ratingButtonTextSelected: { color: '#fff' },
    ratingLabels: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    ratingLabel: { fontSize: 14, color: '#78350F' },
    voiceHint: {
        fontSize: 12,
        color: '#6B7280',
        marginTop: 8,
        fontStyle: 'italic',
    },
    submitButton: {
        backgroundColor: '#4F46E5',
        borderRadius: 16,
        padding: 18,
        alignItems: 'center',
    },
    disabledButton: { backgroundColor: '#9CA3AF', opacity: 0.6 },
    submitButtonText: { fontSize: 18, fontWeight: 'bold', color: '#fff' },
});

// ============ STYLES iPad PAYSAGE - Pleine page ============
const iPadStyles = StyleSheet.create({
    safeArea: { 
        flex: 1, 
        backgroundColor: '#F9FAFB',
    },
    scrollContent: { 
        flexGrow: 1,
        padding: 32,
        paddingHorizontal: 40,
    },
    header: {
        marginBottom: 24,
    },
    titleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        marginBottom: 6,
    },
    title: { 
        fontSize: 34, 
        fontFamily: 'PlusJakartaSans_700Bold',
        color: '#1F2937',
    },
    subtitle: { 
        fontSize: 18, 
        fontFamily: 'PlusJakartaSans_400Regular',
        color: '#6B7280',
        marginLeft: 44,
    },
    columns: {
        flex: 1,
        flexDirection: 'row',
        gap: 32,
    },
    leftColumn: {
        flex: 1,
        gap: 20,
    },
    rightColumn: {
        flex: 1,
        gap: 20,
    },
    questionCard: {
        flex: 1,
        backgroundColor: '#fff',
        borderRadius: 20,
        padding: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.1,
        shadowRadius: 16,
        elevation: 8,
        // Structure flex pour que l'input prenne tout l'espace
        display: 'flex',
    },
    questionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
        marginBottom: 16,
        flexShrink: 0,
    },
    questionNumber: {
        width: 38,
        height: 38,
        borderRadius: 19,
        backgroundColor: '#4F46E5',
        justifyContent: 'center',
        alignItems: 'center',
    },
    questionNumberText: {
        fontSize: 18,
        fontFamily: 'PlusJakartaSans_700Bold',
        color: '#fff',
    },
    questionTitle: { 
        fontSize: 20, 
        fontFamily: 'PlusJakartaSans_600SemiBold',
        color: '#1F2937',
        flex: 1,
    },
    textInput: {
        flex: 1,
        backgroundColor: '#F9FAFB',
        borderRadius: 14,
        padding: 18,
        fontSize: 17,
        fontFamily: 'PlusJakartaSans_400Regular',
        color: '#1F2937',
        borderWidth: 1,
        borderColor: '#E5E7EB',
        textAlignVertical: 'top',
    },
    ratingCard: {
        backgroundColor: '#FFFBEB',
        borderRadius: 20,
        padding: 24,
        borderWidth: 1,
        borderColor: '#FDE68A',
    },
    ratingHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
        marginBottom: 20,
    },
    ratingTitle: { 
        fontSize: 20, 
        fontFamily: 'PlusJakartaSans_600SemiBold',
        color: '#92400E',
    },
    ratingButtons: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 16,
        marginBottom: 16,
    },
    ratingButton: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: '#fff',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#E5E7EB',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 6,
        elevation: 3,
    },
    ratingButtonSelected: {
        backgroundColor: '#4F46E5',
        borderColor: '#4F46E5',
        shadowColor: '#4F46E5',
        shadowOpacity: 0.35,
    },
    ratingButtonText: { 
        fontSize: 24, 
        fontFamily: 'PlusJakartaSans_700Bold',
        color: '#6B7280',
    },
    ratingButtonTextSelected: { 
        color: '#fff',
    },
    ratingLabels: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 8,
    },
    ratingLabelRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    ratingLabel: { 
        fontSize: 15, 
        fontFamily: 'PlusJakartaSans_500Medium',
        color: '#78350F',
    },
    submitButton: {
        borderRadius: 16,
        overflow: 'hidden',
        shadowColor: '#4F46E5',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.35,
        shadowRadius: 16,
        elevation: 10,
    },
    submitButtonDisabled: {
        opacity: 0.6,
    },
    submitGradient: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
        paddingVertical: 20,
        paddingHorizontal: 32,
    },
    submitButtonText: { 
        fontSize: 19, 
        fontFamily: 'PlusJakartaSans_700Bold',
        color: '#fff',
    },
});

export default DailyReportScreen;
