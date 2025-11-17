// /components/DailyChallengeViewModal.tsx

import React from 'react';
import { View, Text, Modal, StyleSheet, TouchableOpacity, ScrollView, Platform } from 'react-native';
import { useTranslation } from 'react-i18next';
import { ExplorerDailyChallenge } from '../services/dataService';

interface DailyChallengeViewModalProps {
    isVisible: boolean;
    onClose: () => void;
    challenge: ExplorerDailyChallenge | null;
}

export const DailyChallengeViewModal: React.FC<DailyChallengeViewModalProps> = ({ isVisible, onClose, challenge }) => {
    const { t, i18n } = useTranslation();
    
    if (!challenge) return null;

    const formatDate = (dateString: string) => {
        const locale = i18n.language === 'fr' ? 'fr-FR' : 'en-US';
        return new Date(dateString).toLocaleDateString(locale, {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
    };

    return (
        <Modal animationType="slide" transparent={true} visible={isVisible} onRequestClose={onClose}>
            <View style={styles.modalOverlay}>
                <View style={styles.modalView}>
                    {/* Header */}
                    <View style={styles.header}>
                        <Text style={styles.modalTitle}>📅 {t('mentor.daily_challenge_modal_title')}</Text>
                        <TouchableOpacity style={styles.closeButton} onPress={onClose}>
                            <Text style={styles.closeButtonText}>✕</Text>
                        </TouchableOpacity>
                    </View>

                    <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={true}>
                        {/* Badge Statut */}
                        <View style={[
                            styles.statusBadge,
                            { backgroundColor: challenge.status === 'completed' ? '#D1FAE5' : '#FEF3C7' }
                        ]}>
                            <Text style={[
                                styles.statusBadgeText,
                                { color: challenge.status === 'completed' ? '#10B981' : '#F59E0B' }
                            ]}>
                                {challenge.status === 'completed' ? `✅ ${t('mentor.status_completed')}` : `🔄 ${t('mentor.status_in_progress')}`}
                            </Text>
                        </View>

                        {/* Titre du défi */}
                        <View style={styles.titleContainer}>
                            <Text style={styles.challengeTitle}>{challenge.title}</Text>
                            <Text style={styles.challengeDate}>
                                📅 {formatDate(challenge.challenge_date)}
                            </Text>
                            {challenge.status === 'completed' && challenge.completed_at && (
                                <Text style={styles.completedAt}>
                                    ✨ {t('mentor.status_completed')} {formatDate(challenge.completed_at)} • +{challenge.xp_earned} XP
                                </Text>
                            )}
                        </View>

                        {/* Instructions */}
                        <View style={styles.contentSection}>
                            <Text style={styles.sectionTitle}>📝 {t('mentor.instructions_for_child')}</Text>
                            <Text style={styles.sectionText}>{challenge.description || t('mentor.no_instructions')}</Text>
                        </View>

                        {/* Réponse de l'explorateur */}
                        <View style={styles.responseSection}>
                            <Text style={styles.responseSectionTitle}>✍️ {t('mentor.explorer_response_title')}</Text>
                            <Text style={styles.responseSectionSubtitle}>
                                {challenge.status === 'completed' 
                                    ? t('mentor.explorer_response_subtitle_completed')
                                    : t('mentor.explorer_response_subtitle_pending')}
                            </Text>
                            
                            <View style={styles.responseBox}>
                                <Text style={styles.responseLabel}>📝 {t('mentor.question_what_did')}</Text>
                                {challenge.report_what_did ? (
                                    <Text style={styles.responseText}>{challenge.report_what_did}</Text>
                                ) : (
                                    <Text style={styles.emptyResponseText}>{t('mentor.awaiting_response')}</Text>
                                )}
                            </View>
                            
                            <View style={[styles.responseBox, { marginTop: 10 }]}>
                                <Text style={styles.responseLabel}>💭 {t('mentor.question_how_went')}</Text>
                                {challenge.report_how_went ? (
                                    <Text style={styles.responseText}>{challenge.report_how_went}</Text>
                                ) : (
                                    <Text style={styles.emptyResponseText}>{t('mentor.awaiting_response')}</Text>
                                )}
                            </View>
                            
                            <View style={[styles.responseBox, { marginTop: 10 }]}>
                                <Text style={styles.responseLabel}>🎯 {t('mentor.question_what_learned')}</Text>
                                {challenge.report_what_learned ? (
                                    <Text style={styles.responseText}>{challenge.report_what_learned}</Text>
                                ) : (
                                    <Text style={styles.emptyResponseText}>{t('mentor.awaiting_response')}</Text>
                                )}
                            </View>
                            
                            <View style={styles.ratingBox}>
                                <Text style={styles.ratingLabel}>⭐ {t('mentor.question_self_rating')} </Text>
                                {challenge.self_rating ? (
                                    <Text style={styles.ratingValue}>{'⭐'.repeat(challenge.self_rating)}</Text>
                                ) : (
                                    <Text style={styles.emptyResponseText}>{t('mentor.awaiting_rating')}</Text>
                                )}
                            </View>
                            
                            {challenge.status === 'completed' && challenge.completed_at && (
                                <Text style={styles.responseDate}>
                                    ✅ {t('mentor.submitted_on')} {formatDate(challenge.completed_at)}
                                </Text>
                            )}
                        </View>

                        {/* Feedback du parent/mentor */}
                        {challenge.mentor_comment && (
                            <View style={styles.feedbackSection}>
                                <Text style={styles.feedbackTitle}>💬 {t('mentor.your_feedback_title')}</Text>
                                <Text style={styles.feedbackText}>{challenge.mentor_comment}</Text>
                            </View>
                        )}

                        {/* Leçon Stratégique */}
                        <View style={styles.contentSection}>
                            <Text style={styles.sectionTitle}>🎯 {t('mentor.strategic_lesson_title')}</Text>
                            <Text style={styles.sectionSubtitle}>{t('mentor.strategic_lesson_subtitle')}</Text>
                            <Text style={styles.sectionText}>
                                {challenge.lecon_strategique || t('mentor.strategic_lesson_subtitle')}
                            </Text>
                        </View>

                        {/* Conseil de Continuité */}
                        <View style={styles.contentSection}>
                            <Text style={styles.sectionTitle}>💡 {t('mentor.continuity_advice_title')}</Text>
                            <Text style={styles.sectionSubtitle}>{t('mentor.continuity_advice_subtitle')}</Text>
                            <Text style={styles.sectionText}>
                                {challenge.conseil_continuite || t('mentor.continuity_advice_subtitle')}
                            </Text>
                        </View>

                        {/* Impact Long Terme */}
                        <View style={styles.contentSection}>
                            <Text style={styles.sectionTitle}>🌟 {t('mentor.long_term_impact_title')}</Text>
                            <Text style={styles.sectionSubtitle}>{t('mentor.long_term_impact_subtitle')}</Text>
                            {challenge.impact_long_terme && challenge.impact_long_terme.length > 0 ? (
                                challenge.impact_long_terme.map((impact, index) => (
                                    <Text key={index} style={styles.impactItem}>• {impact}</Text>
                                ))
                            ) : (
                                <>
                                    <Text style={styles.impactItem}>• {t('mentor.long_term_impact_subtitle')}</Text>
                                </>
                            )}
                        </View>

                        {/* XP et Récompense */}
                        {challenge.status === 'pending' && (
                            <View style={styles.rewardSection}>
                                <Text style={styles.rewardTitle}>🎁 {t('mentor.reward_title')}</Text>
                                <Text style={styles.rewardText}>
                                    {t('mentor.reward_text', { xp: challenge.xp_earned })}
                                </Text>
                            </View>
                        )}
                    </ScrollView>

                    {/* Bouton Retour */}
                    <TouchableOpacity style={styles.backButton} onPress={onClose}>
                        <Text style={styles.backButtonText}>{t('mentor.back_to_dashboard')}</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.6)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: Platform.OS === 'web' ? 30 : 15,
    },
    modalView: {
        backgroundColor: 'white',
        borderRadius: Platform.OS === 'web' ? 20 : 16,
        padding: 0,
        width: Platform.OS === 'web' ? '85%' : '95%',
        maxWidth: 800,
        height: Platform.OS === 'web' ? '88%' : '92%',
        maxHeight: Platform.OS === 'web' ? '88%' : '92%',
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
    },
    modalTitle: {
        fontSize: 22,
        fontWeight: '700',
        color: '#1F2937',
    },
    closeButton: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: '#F3F4F6',
        justifyContent: 'center',
        alignItems: 'center',
    },
    closeButtonText: {
        fontSize: 20,
        color: '#6B7280',
        fontWeight: '600',
    },
    scrollView: {
        flex: 1,
        paddingHorizontal: 20,
        paddingVertical: 15,
    },
    statusBadge: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        alignSelf: 'flex-start',
        marginBottom: 15,
    },
    statusBadgeText: {
        fontSize: 14,
        fontWeight: '600',
    },
    titleContainer: {
        marginBottom: 20,
        paddingBottom: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
    },
    challengeTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#1F2937',
        marginBottom: 8,
    },
    challengeDate: {
        fontSize: 14,
        color: '#6B7280',
        marginTop: 4,
    },
    completedAt: {
        fontSize: 13,
        color: '#10B981',
        fontWeight: '600',
        marginTop: 8,
    },
    contentSection: {
        marginBottom: 20,
        backgroundColor: '#F9FAFB',
        padding: 15,
        borderRadius: 12,
        borderLeftWidth: 4,
        borderLeftColor: '#4F46E5',
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#4F46E5',
        marginBottom: 6,
    },
    sectionSubtitle: {
        fontSize: 13,
        color: '#6B7280',
        fontStyle: 'italic',
        marginBottom: 10,
    },
    sectionText: {
        fontSize: 15,
        color: '#1F2937',
        lineHeight: 22,
    },
    impactItem: {
        fontSize: 15,
        color: '#1F2937',
        lineHeight: 24,
        marginBottom: 6,
    },
    responseSection: {
        marginBottom: 20,
        backgroundColor: '#EBF5FF',
        padding: 15,
        borderRadius: 12,
        borderLeftWidth: 4,
        borderLeftColor: '#3B82F6',
    },
    responseSectionTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#3B82F6',
        marginBottom: 6,
    },
    responseSectionSubtitle: {
        fontSize: 13,
        color: '#6B7280',
        fontStyle: 'italic',
        marginBottom: 12,
    },
    responseBox: {
        backgroundColor: '#FFFFFF',
        padding: 15,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#BFDBFE',
        minHeight: 60,
    },
    responseLabel: {
        fontSize: 13,
        fontWeight: '700',
        color: '#3B82F6',
        marginBottom: 6,
    },
    responseText: {
        fontSize: 15,
        color: '#1F2937',
        lineHeight: 22,
    },
    emptyResponseText: {
        fontSize: 15,
        color: '#9CA3AF',
        fontStyle: 'italic',
        lineHeight: 22,
    },
    ratingBox: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 12,
        padding: 10,
        backgroundColor: '#FFFFFF',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#BFDBFE',
    },
    ratingLabel: {
        fontSize: 14,
        fontWeight: '600',
        color: '#3B82F6',
    },
    ratingValue: {
        fontSize: 16,
        marginLeft: 8,
    },
    responseDate: {
        fontSize: 12,
        color: '#6B7280',
        fontStyle: 'italic',
        marginTop: 10,
    },
    feedbackSection: {
        marginBottom: 20,
        backgroundColor: '#F0FDF4',
        padding: 15,
        borderRadius: 12,
        borderLeftWidth: 4,
        borderLeftColor: '#10B981',
    },
    feedbackTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#10B981',
        marginBottom: 10,
    },
    feedbackText: {
        fontSize: 15,
        color: '#1F2937',
        lineHeight: 22,
    },
    rewardSection: {
        backgroundColor: '#FEF3C7',
        padding: 15,
        borderRadius: 12,
        borderLeftWidth: 4,
        borderLeftColor: '#F59E0B',
        marginBottom: 20,
    },
    rewardTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#F59E0B',
        marginBottom: 8,
    },
    rewardText: {
        fontSize: 15,
        color: '#1F2937',
        lineHeight: 22,
    },
    rewardXP: {
        fontWeight: '700',
        color: '#F59E0B',
        fontSize: 16,
    },
    backButton: {
        backgroundColor: '#4F46E5',
        paddingVertical: 16,
        paddingHorizontal: 24,
        borderRadius: 12,
        alignItems: 'center',
        margin: 20,
        marginTop: 10,
    },
    backButtonText: {
        fontSize: 17,
        fontWeight: '700',
        color: 'white',
    },
});

