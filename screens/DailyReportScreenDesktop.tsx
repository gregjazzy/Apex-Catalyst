import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { TextInputWithVoice } from '../components/TextInputWithVoice';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import { submitDailyReport } from '../services/dailyChallengeService';

type DailyReportScreenProps = NativeStackScreenProps<any, 'DailyReport'>;

const DailyReportScreen: React.FC<DailyReportScreenProps> = ({ navigation, route }) => {
    const { t, i18n } = useTranslation();
    const { challengeId } = route.params as { challengeId: string };
    
    const [whatDid, setWhatDid] = useState('');
    const [howWent, setHowWent] = useState('');
    const [whatLearned, setWhatLearned] = useState('');
    const [rating, setRating] = useState<number | null>(null);
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async () => {
        if (!whatDid.trim() || !howWent.trim() || !whatLearned.trim() || rating === null) {
            Alert.alert(t('daily_challenge.attention'), t('daily_challenge.fill_all_fields'));
            return;
        }

        setSubmitting(true);
        try {
            // Récupérer la langue actuelle de l'interface
            const currentLanguage = i18n.language.startsWith('fr') ? 'fr' : 'en';
            console.log('🌐 [DailyReportDesktop] Langue détectée:', i18n.language, '→', currentLanguage);
            
            const result = await submitDailyReport(challengeId, {
                what_did: whatDid,
                how_went: howWent,
                what_learned: whatLearned,
                self_rating: rating,
            }, currentLanguage);

            if (result.success) {
                // Navigation vers l'écran de feedback (comme la version mobile)
                navigation.navigate('DailyFeedback', { 
                    aiFeedback: result.aiFeedback || t('daily_challenge.no_feedback', 'Feedback non disponible'),
                    validated: result.validated,
                    aiScore: result.aiScore || 0,
                    xpEarned: result.validated ? 30 : 0,
                    challengeId
                });
            } else {
                Alert.alert('Erreur', 'Impossible de soumettre le rapport');
            }
        } catch (error) {
            console.error('Erreur soumission:', error);
            Alert.alert('Erreur', 'Une erreur est survenue');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.container}>
                    {/* Bouton retour personnalisé Desktop */}
                    <TouchableOpacity 
                        style={styles.backButton}
                        onPress={() => navigation.goBack()}
                        activeOpacity={0.7}
                    >
                        <Text style={styles.backIcon}>←</Text>
                        <Text style={styles.backText}>{t('global.back')}</Text>
                    </TouchableOpacity>
                    
                    <Text style={styles.title}>{t('daily_report.title')}</Text>
                    <Text style={styles.subtitle}>{t('daily_report.subtitle')}</Text>

                    {/* Question 1 */}
                    <View style={styles.questionCard}>
                        <Text style={styles.questionTitle}>{t('daily_report.q1_title')}</Text>
                        <TextInputWithVoice
                            style={styles.textInput}
                            placeholder={t('daily_report.q1_placeholder')}
                            multiline
                            numberOfLines={4}
                            value={whatDid}
                            onChangeText={setWhatDid}
                            onVoiceResult={(text) => setWhatDid(prev => prev ? `${prev} ${text}` : text)}
                        />
                    </View>

                    {/* Question 2 */}
                    <View style={styles.questionCard}>
                        <Text style={styles.questionTitle}>{t('daily_report.q2_title')}</Text>
                        <TextInputWithVoice
                            style={styles.textInput}
                            placeholder={t('daily_report.q2_placeholder')}
                            multiline
                            numberOfLines={4}
                            value={howWent}
                            onChangeText={setHowWent}
                            onVoiceResult={(text) => setHowWent(prev => prev ? `${prev} ${text}` : text)}
                        />
                    </View>

                    {/* Question 3 */}
                    <View style={styles.questionCard}>
                        <Text style={styles.questionTitle}>{t('daily_report.q3_title')}</Text>
                        <TextInputWithVoice
                            style={styles.textInput}
                            placeholder={t('daily_report.q3_placeholder')}
                            multiline
                            numberOfLines={4}
                            value={whatLearned}
                            onChangeText={setWhatLearned}
                            onVoiceResult={(text) => setWhatLearned(prev => prev ? `${prev} ${text}` : text)}
                        />
                    </View>

                    {/* Auto-évaluation */}
                    <View style={styles.ratingCard}>
                        <Text style={styles.ratingTitle}>{t('daily_report.rating_title')}</Text>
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
                            <Text style={styles.ratingLabel}>{t('daily_report.rating_bad')}</Text>
                            <Text style={styles.ratingLabel}>{t('daily_report.rating_good')}</Text>
                        </View>
                    </View>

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
                            <Text style={styles.submitButtonText}>{t('daily_report.submit_button')}</Text>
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
    container: { flex: 1, maxWidth: 800, alignSelf: 'center', width: '100%' },
    backButton: {
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'flex-start',
        paddingVertical: 8,
        paddingHorizontal: 12,
        marginBottom: 20,
        backgroundColor: '#FFFFFF',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
    },
    backIcon: { fontSize: 18, color: '#1F2937', marginRight: 6 },
    backText: { fontSize: 15, color: '#1F2937', fontWeight: '600' },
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
    submitButton: {
        backgroundColor: '#4F46E5',
        borderRadius: 16,
        padding: 18,
        alignItems: 'center',
    },
    disabledButton: { backgroundColor: '#9CA3AF', opacity: 0.6 },
    submitButtonText: { fontSize: 18, fontWeight: 'bold', color: '#fff' },
});

export default DailyReportScreen;
