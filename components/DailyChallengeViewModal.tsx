// /components/DailyChallengeViewModal.tsx

import React from 'react';
import { View, Text, Modal, StyleSheet, TouchableOpacity, ScrollView, Platform, useWindowDimensions } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';
import { ExplorerDailyChallenge } from '../services/dataService';

interface DailyChallengeViewModalProps {
    isVisible: boolean;
    onClose: () => void;
    challenge: ExplorerDailyChallenge | null;
}

export const DailyChallengeViewModal: React.FC<DailyChallengeViewModalProps> = ({ isVisible, onClose, challenge }) => {
    const { t, i18n } = useTranslation();
    const { width, height } = useWindowDimensions();
    const isIPadLandscape = Platform.OS === 'ios' && width > 900 && width > height;
    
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

    // Version iPad Paysage
    if (isIPadLandscape) {
        return (
            <Modal animationType="fade" transparent={true} visible={isVisible} onRequestClose={onClose}>
                <View style={iPadStyles.overlay}>
                    <View style={iPadStyles.modal}>
                        {/* Header */}
                        <View style={iPadStyles.header}>
                            <View style={iPadStyles.headerLeft}>
                                <View style={iPadStyles.headerIcon}>
                                    <Ionicons name="calendar" size={24} color="#4F46E5" />
                                </View>
                                <View>
                                    <Text style={iPadStyles.headerTitle}>{t('mentor.daily_challenge_modal_title')}</Text>
                                    <Text style={iPadStyles.headerSubtitle}>{formatDate(challenge.challenge_date)}</Text>
                                </View>
                            </View>
                            <TouchableOpacity style={iPadStyles.closeButton} onPress={onClose}>
                                <Ionicons name="close" size={24} color="#64748B" />
                            </TouchableOpacity>
                        </View>

                        {/* 2 colonnes */}
                        <View style={iPadStyles.columns}>
                            {/* Colonne gauche - Défi */}
                            <ScrollView style={iPadStyles.leftColumn} showsVerticalScrollIndicator={false}>
                                {/* Badge Statut */}
                                <View style={[
                                    iPadStyles.statusBadge,
                                    { backgroundColor: challenge.status === 'completed' ? '#F0FDF4' : '#FEF3C7',
                                      borderColor: challenge.status === 'completed' ? '#BBF7D0' : '#FDE68A' }
                                ]}>
                                    <Ionicons 
                                        name={challenge.status === 'completed' ? 'checkmark-circle' : 'time'} 
                                        size={20} 
                                        color={challenge.status === 'completed' ? '#16A34A' : '#D97706'} 
                                    />
                                    <Text style={[
                                        iPadStyles.statusText,
                                        { color: challenge.status === 'completed' ? '#16A34A' : '#D97706' }
                                    ]}>
                                        {challenge.status === 'completed' ? t('mentor.status_completed') : t('mentor.status_in_progress')}
                                    </Text>
                                    {challenge.status === 'completed' && (
                                        <View style={iPadStyles.xpBadge}>
                                            <Text style={iPadStyles.xpText}>+{challenge.xp_earned} XP</Text>
                                        </View>
                                    )}
                                </View>

                                {/* Titre du défi */}
                                <Text style={iPadStyles.challengeTitle}>{challenge.title}</Text>

                                {/* Instructions */}
                                <View style={iPadStyles.section}>
                                    <View style={iPadStyles.sectionHeader}>
                                        <Ionicons name="document-text" size={20} color="#4F46E5" />
                                        <Text style={iPadStyles.sectionTitle}>{t('mentor.instructions_for_child')}</Text>
                                    </View>
                                    <Text style={iPadStyles.sectionText}>{challenge.description || t('mentor.no_instructions')}</Text>
                                </View>

                                {/* Leçon Stratégique */}
                                <View style={[iPadStyles.section, { backgroundColor: '#FFFBEB', borderColor: '#FDE68A' }]}>
                                    <View style={iPadStyles.sectionHeader}>
                                        <Ionicons name="bulb" size={20} color="#D97706" />
                                        <Text style={[iPadStyles.sectionTitle, { color: '#D97706' }]}>{t('mentor.strategic_lesson_title')}</Text>
                                    </View>
                                    <Text style={iPadStyles.sectionText}>
                                        {challenge.lecon_strategique || t('mentor.strategic_lesson_subtitle')}
                                    </Text>
                                </View>

                                {/* Conseil de Continuité */}
                                <View style={[iPadStyles.section, { backgroundColor: '#F0FDF4', borderColor: '#BBF7D0' }]}>
                                    <View style={iPadStyles.sectionHeader}>
                                        <Ionicons name="arrow-forward-circle" size={20} color="#16A34A" />
                                        <Text style={[iPadStyles.sectionTitle, { color: '#16A34A' }]}>{t('mentor.continuity_advice_title')}</Text>
                                    </View>
                                    <Text style={iPadStyles.sectionText}>
                                        {challenge.conseil_continuite || t('mentor.continuity_advice_subtitle')}
                                    </Text>
                                </View>

                                {/* Impact Long Terme */}
                                <View style={[iPadStyles.section, { backgroundColor: '#EEF2FF', borderColor: '#E0E7FF' }]}>
                                    <View style={iPadStyles.sectionHeader}>
                                        <Ionicons name="trending-up" size={20} color="#4F46E5" />
                                        <Text style={[iPadStyles.sectionTitle, { color: '#4F46E5' }]}>{t('mentor.long_term_impact_title')}</Text>
                                    </View>
                                    {challenge.impact_long_terme && challenge.impact_long_terme.length > 0 ? (
                                        challenge.impact_long_terme.map((impact, index) => (
                                            <View key={index} style={iPadStyles.impactItem}>
                                                <View style={iPadStyles.impactDot} />
                                                <Text style={iPadStyles.impactText}>{impact}</Text>
                                            </View>
                                        ))
                                    ) : (
                                        <Text style={iPadStyles.sectionText}>{t('mentor.long_term_impact_subtitle')}</Text>
                                    )}
                                </View>
                            </ScrollView>

                            {/* Colonne droite - Réponse */}
                            <ScrollView style={iPadStyles.rightColumn} showsVerticalScrollIndicator={false}>
                                <View style={iPadStyles.responseHeader}>
                                    <Ionicons name="chatbubbles" size={22} color="#0EA5E9" />
                                    <Text style={iPadStyles.responseTitle}>{t('mentor.explorer_response_title')}</Text>
                                </View>
                                <Text style={iPadStyles.responseSubtitle}>
                                    {challenge.status === 'completed' 
                                        ? t('mentor.explorer_response_subtitle_completed')
                                        : t('mentor.explorer_response_subtitle_pending')}
                                </Text>

                                {/* Question 1 */}
                                <View style={iPadStyles.responseBox}>
                                    <View style={iPadStyles.responseLabel}>
                                        <Ionicons name="pencil" size={16} color="#0EA5E9" />
                                        <Text style={iPadStyles.responseLabelText}>{t('mentor.question_what_did')}</Text>
                                    </View>
                                    {challenge.report_what_did ? (
                                        <Text style={iPadStyles.responseText}>{challenge.report_what_did}</Text>
                                    ) : (
                                        <Text style={iPadStyles.emptyResponse}>{t('mentor.awaiting_response')}</Text>
                                    )}
                                </View>

                                {/* Question 2 */}
                                <View style={iPadStyles.responseBox}>
                                    <View style={iPadStyles.responseLabel}>
                                        <Ionicons name="happy" size={16} color="#0EA5E9" />
                                        <Text style={iPadStyles.responseLabelText}>{t('mentor.question_how_went')}</Text>
                                    </View>
                                    {challenge.report_how_went ? (
                                        <Text style={iPadStyles.responseText}>{challenge.report_how_went}</Text>
                                    ) : (
                                        <Text style={iPadStyles.emptyResponse}>{t('mentor.awaiting_response')}</Text>
                                    )}
                                </View>

                                {/* Question 3 */}
                                <View style={iPadStyles.responseBox}>
                                    <View style={iPadStyles.responseLabel}>
                                        <Ionicons name="school" size={16} color="#0EA5E9" />
                                        <Text style={iPadStyles.responseLabelText}>{t('mentor.question_what_learned')}</Text>
                                    </View>
                                    {challenge.report_what_learned ? (
                                        <Text style={iPadStyles.responseText}>{challenge.report_what_learned}</Text>
                                    ) : (
                                        <Text style={iPadStyles.emptyResponse}>{t('mentor.awaiting_response')}</Text>
                                    )}
                                </View>

                                {/* Auto-évaluation */}
                                <View style={iPadStyles.ratingBox}>
                                    <View style={iPadStyles.responseLabel}>
                                        <Ionicons name="star" size={16} color="#F59E0B" />
                                        <Text style={[iPadStyles.responseLabelText, { color: '#D97706' }]}>{t('mentor.question_self_rating')}</Text>
                                    </View>
                                    {challenge.self_rating ? (
                                        <View style={iPadStyles.starsContainer}>
                                            {[1, 2, 3, 4, 5].map((star) => (
                                                <Ionicons 
                                                    key={star}
                                                    name={star <= challenge.self_rating! ? 'star' : 'star-outline'} 
                                                    size={28} 
                                                    color={star <= challenge.self_rating! ? '#F59E0B' : '#E2E8F0'} 
                                                />
                                            ))}
                                        </View>
                                    ) : (
                                        <Text style={iPadStyles.emptyResponse}>{t('mentor.awaiting_rating')}</Text>
                                    )}
                                </View>

                                {/* Feedback du mentor */}
                                {challenge.mentor_comment && (
                                    <View style={iPadStyles.feedbackBox}>
                                        <View style={iPadStyles.responseLabel}>
                                            <Ionicons name="chatbubble-ellipses" size={16} color="#16A34A" />
                                            <Text style={[iPadStyles.responseLabelText, { color: '#16A34A' }]}>{t('mentor.your_feedback_title')}</Text>
                                        </View>
                                        <Text style={iPadStyles.responseText}>{challenge.mentor_comment}</Text>
                                    </View>
                                )}

                                {challenge.status === 'completed' && challenge.completed_at && (
                                    <View style={iPadStyles.completedInfo}>
                                        <Ionicons name="checkmark-done" size={18} color="#16A34A" />
                                        <Text style={iPadStyles.completedText}>
                                            {t('mentor.submitted_on')} {formatDate(challenge.completed_at)}
                                        </Text>
                                    </View>
                                )}
                            </ScrollView>
                        </View>

                        {/* Bouton Retour */}
                        <View style={iPadStyles.footer}>
                            <TouchableOpacity style={iPadStyles.backButton} onPress={onClose}>
                                <Ionicons name="arrow-back" size={20} color="#FFFFFF" />
                                <Text style={iPadStyles.backButtonText}>{t('mentor.back_to_dashboard')}</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        );
    }

    // Version originale (mobile)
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

// Styles iPad Paysage
const iPadStyles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(15, 23, 42, 0.6)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 40,
    },
    modal: {
        backgroundColor: '#FFFFFF',
        borderRadius: 28,
        width: '100%',
        maxWidth: 1100,
        height: '90%',
        shadowColor: '#0F172A',
        shadowOffset: { width: 0, height: 20 },
        shadowOpacity: 0.25,
        shadowRadius: 40,
        elevation: 20,
        overflow: 'hidden',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 32,
        paddingVertical: 24,
        borderBottomWidth: 1,
        borderBottomColor: '#F1F5F9',
        backgroundColor: '#FAFBFC',
    },
    headerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    headerIcon: {
        width: 52,
        height: 52,
        borderRadius: 16,
        backgroundColor: '#EEF2FF',
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 22,
        fontFamily: 'PlusJakartaSans_700Bold',
        color: '#1F2937',
    },
    headerSubtitle: {
        fontSize: 14,
        fontFamily: 'PlusJakartaSans_500Medium',
        color: '#64748B',
        marginTop: 2,
    },
    closeButton: {
        width: 44,
        height: 44,
        borderRadius: 14,
        backgroundColor: '#F1F5F9',
        justifyContent: 'center',
        alignItems: 'center',
    },
    columns: {
        flex: 1,
        flexDirection: 'row',
    },
    leftColumn: {
        flex: 1,
        padding: 28,
        borderRightWidth: 1,
        borderRightColor: '#F1F5F9',
    },
    rightColumn: {
        flex: 1,
        padding: 28,
        backgroundColor: '#F8FAFC',
    },
    statusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'flex-start',
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 14,
        borderWidth: 1,
        gap: 8,
        marginBottom: 20,
    },
    statusText: {
        fontSize: 15,
        fontFamily: 'PlusJakartaSans_600SemiBold',
    },
    xpBadge: {
        backgroundColor: '#16A34A',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 8,
        marginLeft: 4,
    },
    xpText: {
        fontSize: 13,
        fontFamily: 'PlusJakartaSans_700Bold',
        color: '#FFFFFF',
    },
    challengeTitle: {
        fontSize: 26,
        fontFamily: 'PlusJakartaSans_700Bold',
        color: '#1F2937',
        marginBottom: 24,
        lineHeight: 34,
    },
    section: {
        backgroundColor: '#F8FAFC',
        padding: 20,
        borderRadius: 18,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        marginBottom: 16,
    },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        marginBottom: 12,
    },
    sectionTitle: {
        fontSize: 15,
        fontFamily: 'PlusJakartaSans_700Bold',
        color: '#4F46E5',
    },
    sectionText: {
        fontSize: 16,
        fontFamily: 'PlusJakartaSans_500Medium',
        color: '#475569',
        lineHeight: 26,
    },
    impactItem: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 10,
        marginTop: 8,
    },
    impactDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#4F46E5',
        marginTop: 8,
    },
    impactText: {
        flex: 1,
        fontSize: 16,
        fontFamily: 'PlusJakartaSans_500Medium',
        color: '#475569',
        lineHeight: 26,
    },
    responseHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        marginBottom: 6,
    },
    responseTitle: {
        fontSize: 18,
        fontFamily: 'PlusJakartaSans_700Bold',
        color: '#0EA5E9',
    },
    responseSubtitle: {
        fontSize: 14,
        fontFamily: 'PlusJakartaSans_500Medium',
        color: '#64748B',
        marginBottom: 20,
    },
    responseBox: {
        backgroundColor: '#FFFFFF',
        padding: 18,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        marginBottom: 14,
    },
    responseLabel: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 10,
    },
    responseLabelText: {
        fontSize: 14,
        fontFamily: 'PlusJakartaSans_600SemiBold',
        color: '#0EA5E9',
    },
    responseText: {
        fontSize: 16,
        fontFamily: 'PlusJakartaSans_500Medium',
        color: '#1F2937',
        lineHeight: 26,
    },
    emptyResponse: {
        fontSize: 15,
        fontFamily: 'PlusJakartaSans_500Medium',
        color: '#94A3B8',
        fontStyle: 'italic',
    },
    ratingBox: {
        backgroundColor: '#FFFBEB',
        padding: 18,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#FDE68A',
        marginBottom: 14,
    },
    starsContainer: {
        flexDirection: 'row',
        gap: 4,
    },
    feedbackBox: {
        backgroundColor: '#F0FDF4',
        padding: 18,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#BBF7D0',
        marginBottom: 14,
    },
    completedInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        paddingTop: 12,
    },
    completedText: {
        fontSize: 14,
        fontFamily: 'PlusJakartaSans_500Medium',
        color: '#16A34A',
    },
    footer: {
        padding: 24,
        borderTopWidth: 1,
        borderTopColor: '#F1F5F9',
        backgroundColor: '#FAFBFC',
    },
    backButton: {
        backgroundColor: '#4F46E5',
        paddingVertical: 16,
        borderRadius: 14,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
        shadowColor: '#4F46E5',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 4,
    },
    backButtonText: {
        fontSize: 17,
        fontFamily: 'PlusJakartaSans_700Bold',
        color: '#FFFFFF',
    },
});

// Styles mobile (inchangés)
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
