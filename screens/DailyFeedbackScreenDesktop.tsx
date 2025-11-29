// screens/DailyFeedbackScreenDesktop.tsx - Affichage du feedback IA pour défi quotidien (DESKTOP)

import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';

type DailyFeedbackScreenProps = NativeStackScreenProps<any, 'DailyFeedback'>;

const DailyFeedbackScreenDesktop: React.FC<DailyFeedbackScreenProps> = ({ navigation, route }) => {
    const { t } = useTranslation();
    const { aiFeedback, validated, aiScore, xpEarned, challengeId } = route.params as {
        aiFeedback: string;
        validated: boolean;
        aiScore: number;
        xpEarned: number;
        challengeId: string;
    };

    const handleContinue = () => {
        if (validated) {
            // Si validé : aller vers l'écran de récompense
            navigation.navigate('DailyReward', { xpEarned });
        } else {
            // Si refusé : retour au rapport pour recommencer
            navigation.navigate('DailyReport', { challengeId });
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
                    
                    {/* Icône et titre selon validation/refus */}
                    <View style={styles.header}>
                        <Text style={styles.icon}>
                            {validated ? '🎉' : '💭'}
                        </Text>
                        <Text style={styles.title}>
                            {validated 
                                ? t('daily_challenge.ai_validated_title')
                                : t('daily_challenge.ai_refused_title')
                            }
                        </Text>
                    </View>

                    {/* Score IA */}
                    <View style={styles.scoreContainer}>
                        <Text style={styles.scoreLabel}>
                            {t('daily_challenge.ai_score')}:
                        </Text>
                        <View style={styles.starsContainer}>
                            {[1, 2, 3, 4, 5].map((star) => (
                                <Text key={star} style={styles.star}>
                                    {star <= aiScore ? '⭐' : '☆'}
                                </Text>
                            ))}
                        </View>
                    </View>

                    {/* Feedback de l'IA */}
                    <View style={[
                        styles.feedbackCard,
                        validated ? styles.feedbackValidated : styles.feedbackRefused
                    ]}>
                        <Text style={styles.feedbackTitle}>
                            🤖 {t('daily_challenge.ai_feedback')}:
                        </Text>
                        <Text style={styles.feedbackText}>{aiFeedback}</Text>
                    </View>

                    {/* XP gagnés (seulement si validé) */}
                    {validated && (
                        <View style={styles.xpCard}>
                            <Text style={styles.xpText}>
                                ⚡ +{xpEarned} XP {t('global.earned')}
                            </Text>
                        </View>
                    )}

                    {/* Message d'encouragement si refusé */}
                    {!validated && (
                        <View style={styles.encouragementCard}>
                            <Text style={styles.encouragementText}>
                                {t('daily_challenge.try_again_message')}
                            </Text>
                        </View>
                    )}

                    {/* Bouton d'action */}
                    <TouchableOpacity 
                        style={[
                            styles.actionButton,
                            validated ? styles.actionButtonValidated : styles.actionButtonRefused
                        ]}
                        onPress={handleContinue}
                    >
                        <Text style={styles.actionButtonText}>
                            {validated 
                                ? t('daily_challenge.see_reward')
                                : t('daily_challenge.try_again')
                            }
                        </Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#F0F4FF',
    },
    scrollContent: {
        flexGrow: 1,
        padding: 20,
    },
    container: {
        flex: 1,
        alignItems: 'center',
        maxWidth: 600,
        alignSelf: 'center',
        width: '100%',
    },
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
    header: {
        alignItems: 'center',
        marginBottom: 24,
        marginTop: 20,
    },
    icon: {
        fontSize: 64,
        marginBottom: 12,
    },
    title: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#1F2937',
        textAlign: 'center',
    },
    scoreContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 24,
        backgroundColor: '#FFFFFF',
        padding: 16,
        borderRadius: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    scoreLabel: {
        fontSize: 16,
        fontWeight: '600',
        color: '#374151',
        marginRight: 12,
    },
    starsContainer: {
        flexDirection: 'row',
    },
    star: {
        fontSize: 24,
        marginHorizontal: 2,
    },
    feedbackCard: {
        width: '100%',
        padding: 20,
        borderRadius: 16,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    feedbackValidated: {
        backgroundColor: '#D1FAE5',
        borderLeftWidth: 4,
        borderLeftColor: '#10B981',
    },
    feedbackRefused: {
        backgroundColor: '#FEF3C7',
        borderLeftWidth: 4,
        borderLeftColor: '#F59E0B',
    },
    feedbackTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1F2937',
        marginBottom: 12,
    },
    feedbackText: {
        fontSize: 16,
        color: '#374151',
        lineHeight: 24,
    },
    xpCard: {
        backgroundColor: '#DBEAFE',
        paddingVertical: 16,
        paddingHorizontal: 32,
        borderRadius: 12,
        marginBottom: 20,
        borderWidth: 2,
        borderColor: '#3B82F6',
    },
    xpText: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#1E40AF',
        textAlign: 'center',
    },
    encouragementCard: {
        backgroundColor: '#FFFFFF',
        padding: 20,
        borderRadius: 12,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        width: '100%',
    },
    encouragementText: {
        fontSize: 15,
        color: '#6B7280',
        textAlign: 'center',
        lineHeight: 22,
    },
    actionButton: {
        paddingVertical: 16,
        paddingHorizontal: 32,
        borderRadius: 12,
        marginTop: 8,
        minWidth: 200,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 4,
    },
    actionButtonValidated: {
        backgroundColor: '#10B981',
    },
    actionButtonRefused: {
        backgroundColor: '#F59E0B',
    },
    actionButtonText: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: 'bold',
        textAlign: 'center',
    },
});

export default DailyFeedbackScreenDesktop;

