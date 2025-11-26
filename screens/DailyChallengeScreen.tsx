// screens/DailyChallengeScreen.tsx - Écran du défi quotidien (MOBILE)

import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator, Alert, Animated, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../hooks/useAuth';
import { getTodayDailyChallenge, generateDailyChallenge, DailyChallenge } from '../services/dailyChallengeService';
import { AudioSection } from '../components/AudioSection';
import { supabase } from '../config/supabase';

type DailyChallengeScreenProps = NativeStackScreenProps<any, 'DailyChallenge'>;

interface CollapsibleTextProps {
    text: string;
    maxLines?: number;
}

const CollapsibleText: React.FC<CollapsibleTextProps> = ({ text, maxLines = 2 }) => {
    const [expanded, setExpanded] = useState(false);
    
    return (
        <>
            <Text 
                style={styles.instructionText}
                numberOfLines={expanded ? undefined : maxLines}
            >
                {text}
            </Text>
            <TouchableOpacity 
                onPress={() => setExpanded(!expanded)}
                style={styles.expandButton}
            >
                <Text style={styles.expandButtonText}>
                    {expanded ? '▲ Voir moins' : '▼ Voir plus'}
                </Text>
            </TouchableOpacity>
        </>
    );
};

// Fonction pour formater impact_long_terme (peut être JSON array ou texte)
const formatImpactLongTerme = (impact: any): string => {
    if (!impact) return '';
    
    // Si c'est déjà un string, le retourner tel quel
    if (typeof impact === 'string') {
        // Vérifier si c'est un JSON stringifié
        if (impact.startsWith('[') || impact.startsWith('{')) {
            try {
                const parsed = JSON.parse(impact);
                if (Array.isArray(parsed)) {
                    return parsed.map(item => `• ${item}`).join('\n');
                }
            } catch (e) {
                return impact;
            }
        }
        return impact;
    }
    
    // Si c'est un array, formater avec des bullets
    if (Array.isArray(impact)) {
        return impact.map(item => `• ${item}`).join('\n');
    }
    
    return '';
};

const DailyChallengeScreen: React.FC<DailyChallengeScreenProps> = ({ navigation }) => {
    const { t, i18n } = useTranslation();
    const { user } = useAuth();
    const [challenge, setChallenge] = useState<DailyChallenge | null>(null);
    const [loading, setLoading] = useState(true);
    const [participateInLiveShow, setParticipateInLiveShow] = useState(true); // ✨ NOUVEAU
    const [loadingLiveShow, setLoadingLiveShow] = useState(true); // ✨ NOUVEAU
    
    // Animation pour le clignotement du défi prioritaire
    const blinkAnim = useRef(new Animated.Value(1)).current;
    const [hasBlinkAnimationPlayed, setHasBlinkAnimationPlayed] = useState(false);

    useEffect(() => {
        loadChallenge();
        loadLiveShowPreference(); // ✨ NOUVEAU
    }, [user?.id, i18n.language]);
    
    // ✨ NOUVEAU : Charger la préférence Live Show
    const loadLiveShowPreference = async () => {
        if (!user?.id) {
            setLoadingLiveShow(false);
            return;
        }

        try {
            const { data, error } = await supabase
                .from('explorers')
                .select('participate_in_live_show')
                .eq('explorer_uuid', user.id)
                .single();

            if (!error && data) {
                setParticipateInLiveShow(data.participate_in_live_show ?? true);
            }
        } catch (error) {
            console.error('❌ Erreur chargement préférence Live Show:', error);
        } finally {
            setLoadingLiveShow(false);
        }
    };

    // ✨ NOUVEAU : Toggle Live Show
    const handleToggleLiveShow = async (value: boolean) => {
        if (!user?.id) return;

        try {
            const { error } = await supabase
                .from('explorers')
                .update({ participate_in_live_show: value })
                .eq('explorer_uuid', user.id);

            if (error) {
                console.error('❌ Erreur sauvegarde Live Show:', error);
                Alert.alert(
                    t('global.error') || 'Erreur',
                    t('settings.save_error') || 'Impossible de sauvegarder'
                );
                return;
            }

            setParticipateInLiveShow(value);
            
            // Recharger le défi car il peut changer
            await loadChallenge();
        } catch (error) {
            console.error('❌ Erreur:', error);
        }
    };
    
    // Animation de clignotement pour les défis prioritaires
    useEffect(() => {
        if (challenge && (challenge as any).isPriority && (challenge as any).shouldBlink && !hasBlinkAnimationPlayed) {
            const duration = ((challenge as any).blinkDurationSeconds || 4) * 1000;
            
            // Animation de clignotement
            Animated.sequence([
                Animated.timing(blinkAnim, { toValue: 1.1, duration: 300, useNativeDriver: true }),
                Animated.timing(blinkAnim, { toValue: 1, duration: 300, useNativeDriver: true }),
                Animated.timing(blinkAnim, { toValue: 1.1, duration: 300, useNativeDriver: true }),
                Animated.timing(blinkAnim, { toValue: 1, duration: 300, useNativeDriver: true }),
                Animated.timing(blinkAnim, { toValue: 1.1, duration: 300, useNativeDriver: true }),
                Animated.timing(blinkAnim, { toValue: 1, duration: 300, useNativeDriver: true }),
            ]).start();
            
            setHasBlinkAnimationPlayed(true);
        }
    }, [challenge, hasBlinkAnimationPlayed]);

    const loadChallenge = async () => {
        if (!user?.id) return;
        
        setLoading(true);
        try {
            const userLanguage = i18n.language === 'en' ? 'en' : 'fr';
            
            let todayChallenge = await getTodayDailyChallenge(user.id, userLanguage);
            
            if (!todayChallenge) {
                todayChallenge = await generateDailyChallenge(user.id, userLanguage);
            }
            
            console.log('🎯 [DailyChallenge] Challenge chargé:', {
                id: todayChallenge?.id,
                title: todayChallenge?.title,
                hasLeconStrategique: !!todayChallenge?.lecon_strategique,
                hasConseilContinuite: !!todayChallenge?.conseil_continuite,
                leconStrategique: todayChallenge?.lecon_strategique?.substring(0, 50),
                conseilContinuite: todayChallenge?.conseil_continuite?.substring(0, 50)
            });
            
            setChallenge(todayChallenge);
        } catch (error) {
            console.error('Erreur chargement défi:', error);
            Alert.alert('Erreur', 'Impossible de charger le défi quotidien');
        } finally {
            setLoading(false);
        }
    };

    const handleStartChallenge = () => {
        if (challenge) {
            navigation.navigate('DailyReport', { challengeId: challenge.id });
        }
    };

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#4F46E5" />
            </View>
        );
    }

    if (!challenge) {
        return (
            <SafeAreaView style={styles.safeArea}>
                <View style={styles.emptyContainer}>
                    <Text style={styles.emptyEmoji}>🎯</Text>
                    <Text style={styles.emptyTitle}>{t('daily_challenge.no_challenge_title')}</Text>
                    <Text style={styles.emptyText}>{t('daily_challenge.no_challenge_text')}</Text>
                </View>
            </SafeAreaView>
        );
    }

    const isCompleted = challenge.status === 'completed';
    const isPriority = (challenge as any).isPriority || false;
    const showEpisode = (challenge as any).showEpisode;

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.container}>
                    {/* Header avec date */}
                    <View style={styles.header}>
                        <Text style={styles.dateText}>📅 {new Date().toLocaleDateString(i18n.language === 'en' ? 'en-US' : 'fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}</Text>
                        <Text style={styles.headerTitle}>{t('daily_challenge.title')}</Text>
                        {isPriority && showEpisode && (
                            <View style={styles.priorityBadge}>
                                <Text style={styles.priorityBadgeText}>🎬 {showEpisode}</Text>
                            </View>
                        )}
                    </View>

                    {/* ✨ NOUVEAU : Toggle Live Show */}
                    <View style={styles.liveShowToggleCard}>
                        <View style={styles.liveShowToggleRow}>
                            <View style={styles.liveShowToggleContent}>
                                <Text style={styles.liveShowToggleIcon}>🎬</Text>
                                <View style={styles.liveShowToggleTexts}>
                                    <Text style={styles.liveShowToggleTitle}>
                                        {t('settings.live_show_title') || 'Live Show'}
                                    </Text>
                                    <Text style={styles.liveShowToggleSubtitle}>
                                        {participateInLiveShow 
                                            ? (t('settings.live_show_active') || 'Tu reçois les défis Live Show')
                                            : (t('settings.live_show_inactive') || 'Défis Live Show désactivés')}
                                    </Text>
                                </View>
                            </View>
                            <Switch
                                value={participateInLiveShow}
                                onValueChange={handleToggleLiveShow}
                                disabled={loadingLiveShow}
                                trackColor={{ false: '#D1D5DB', true: '#A78BFA' }}
                                thumbColor={participateInLiveShow ? '#7C3AED' : '#F3F4F6'}
                                ios_backgroundColor="#D1D5DB"
                            />
                        </View>
                    </View>

                    {/* Card du défi avec animation si prioritaire */}
                    <Animated.View style={{ transform: [{ scale: isPriority ? blinkAnim : 1 }] }}>
                        <LinearGradient
                            colors={
                                isPriority 
                                    ? ['#F59E0B', '#EF4444'] // Couleurs spéciales pour défi prioritaire
                                    : isCompleted 
                                        ? ['#10B981', '#059669'] 
                                        : ['#4F46E5', '#7C3AED']
                            }
                            style={styles.challengeCard}
                        >
                            {isPriority && (
                                <Text style={styles.priorityLabel}>⭐ DÉFI LIVE SHOW ⭐</Text>
                            )}
                            <Text style={styles.challengeEmoji}>🎯</Text>
                            <Text style={styles.challengeTitle}>{challenge.title}</Text>
                            <View style={styles.xpBadge}>
                                <Text style={styles.xpText}>{challenge.xp_earned || 30} XP</Text>
                            </View>
                        </LinearGradient>
                    </Animated.View>

                    {/* Instructions */}
                    <View style={styles.instructionCard}>
                        <View style={styles.instructionHeader}>
                            <Text style={styles.instructionTitle}>📝 {t('daily_challenge.instructions')}</Text>
                            <View style={styles.audioButtonContainer}>
                                <AudioSection
                                    metadata={{
                                        templateId: challenge.template_id,
                                        contentType: 'daily_challenge_complete'
                                    }}
                                    textContent={`${challenge.title}. Instructions. ${challenge.description}. Goal. ${challenge.lecon_strategique || ''}. Tips. ${challenge.conseil_continuite || ''}`}
                                />
                            </View>
                        </View>
                        <CollapsibleText text={challenge.description} maxLines={2} />
                    </View>

                    {/* Objectif (Leçon Stratégique) */}
                    {challenge.lecon_strategique && (
                        <View style={styles.goalCard}>
                            <Text style={styles.goalTitle}>🎯 {t('daily_challenge.goal')}</Text>
                            <CollapsibleText text={challenge.lecon_strategique} maxLines={2} />
                        </View>
                    )}

                    {/* Conseils (Conseil Continuité) */}
                    {challenge.conseil_continuite && (
                        <View style={styles.tipsCard}>
                            <Text style={styles.tipsTitle}>💡 {t('daily_challenge.tips')}</Text>
                            <CollapsibleText text={`• ${challenge.conseil_continuite}`} maxLines={2} />
                        </View>
                    )}

                    {/* Impact à long terme */}
                    {challenge.impact_long_terme && (
                        <View style={styles.impactCard}>
                            <Text style={styles.impactTitle}>🌟 {t('daily_challenge.long_term_impact')}</Text>
                            <CollapsibleText text={formatImpactLongTerme(challenge.impact_long_terme)} maxLines={2} />
                        </View>
                    )}

                    {/* Bouton d'action */}
                    {isCompleted ? (
                        <View style={styles.completedBadge}>
                            <Text style={styles.completedText}>✅ {t('daily_challenge.completed_badge')}</Text>
                        </View>
                    ) : (
                        <TouchableOpacity
                            style={styles.startButton}
                            onPress={handleStartChallenge}
                            activeOpacity={0.8}
                        >
                            <LinearGradient
                                colors={['#4F46E5', '#7C3AED']}
                                style={styles.buttonGradient}
                            >
                                <Text style={styles.buttonText}>✨ {t('daily_challenge.start_challenge')}</Text>
                            </LinearGradient>
                        </TouchableOpacity>
                    )}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: '#F9FAFB' },
    loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    scrollContent: { padding: 20, paddingBottom: 40 },
    container: { flex: 1 },
    header: { marginBottom: 24 },
    dateText: { fontSize: 14, color: '#6B7280', marginBottom: 8 },
    headerTitle: { fontSize: 28, fontWeight: 'bold', color: '#1F2937' },
    priorityBadge: {
        backgroundColor: '#FEF3C7',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        marginTop: 12,
        alignSelf: 'flex-start',
        borderWidth: 2,
        borderColor: '#F59E0B',
    },
    priorityBadgeText: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#F59E0B',
    },
    // ✨ NOUVEAU : Styles pour le toggle Live Show
    liveShowToggleCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 16,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    liveShowToggleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    liveShowToggleContent: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
        marginRight: 12,
    },
    liveShowToggleIcon: {
        fontSize: 24,
        marginRight: 12,
    },
    liveShowToggleTexts: {
        flex: 1,
    },
    liveShowToggleTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#1F2937',
        marginBottom: 4,
    },
    liveShowToggleSubtitle: {
        fontSize: 13,
        color: '#6B7280',
    },
    audioButtonContainer: {
        marginLeft: 8,
    },
    challengeCard: {
        borderRadius: 20,
        padding: 32,
        alignItems: 'center',
        marginBottom: 20,
    },
    priorityLabel: {
        fontSize: 16,
        fontWeight: '900',
        color: '#fff',
        marginBottom: 12,
        letterSpacing: 1,
        textShadowColor: 'rgba(0,0,0,0.3)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 4,
    },
    challengeEmoji: { fontSize: 64, marginBottom: 16 },
    challengeTitle: { fontSize: 24, fontWeight: 'bold', color: '#fff', textAlign: 'center', marginBottom: 16 },
    xpBadge: {
        backgroundColor: 'rgba(255,255,255,0.3)',
        paddingHorizontal: 20,
        paddingVertical: 8,
        borderRadius: 20,
    },
    xpText: { fontSize: 16, fontWeight: 'bold', color: '#fff' },
    instructionCard: {
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 20,
        marginBottom: 16,
        borderLeftWidth: 4,
        borderLeftColor: '#4F46E5',
    },
    instructionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    instructionTitle: { fontSize: 18, fontWeight: '600', color: '#1F2937' },
    instructionText: { fontSize: 16, color: '#4B5563', lineHeight: 24 },
    expandButton: { 
        marginTop: 8,
        alignSelf: 'flex-start'
    },
    expandButtonText: { 
        fontSize: 14, 
        color: '#4F46E5', 
        fontWeight: '600' 
    },
    goalCard: {
        backgroundColor: '#EEF2FF',
        borderRadius: 16,
        padding: 20,
        marginBottom: 16,
    },
    goalTitle: { fontSize: 18, fontWeight: '600', color: '#4F46E5', marginBottom: 12 },
    goalText: { fontSize: 16, color: '#4B5563', lineHeight: 24 },
    tipsCard: {
        backgroundColor: '#FEF3C7',
        borderRadius: 16,
        padding: 20,
        marginBottom: 16,
    },
    tipsTitle: { fontSize: 18, fontWeight: '600', color: '#92400E', marginBottom: 12 },
    tipText: { fontSize: 15, color: '#78350F', lineHeight: 22, marginBottom: 8 },
    impactCard: {
        backgroundColor: '#DBEAFE',
        borderRadius: 16,
        padding: 20,
        marginBottom: 24,
    },
    impactTitle: { fontSize: 18, fontWeight: '600', color: '#1E40AF', marginBottom: 12 },
    startButton: {
        borderRadius: 16,
        overflow: 'hidden',
        marginTop: 8,
    },
    buttonGradient: {
        padding: 18,
        alignItems: 'center',
    },
    buttonText: { fontSize: 18, fontWeight: 'bold', color: '#fff' },
    completedBadge: {
        backgroundColor: '#D1FAE5',
        borderRadius: 16,
        padding: 20,
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#10B981',
    },
    completedText: { fontSize: 18, fontWeight: 'bold', color: '#065F46' },
    emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 40 },
    emptyEmoji: { fontSize: 80, marginBottom: 20 },
    emptyTitle: { fontSize: 24, fontWeight: 'bold', color: '#1F2937', marginBottom: 12 },
    emptyText: { fontSize: 16, color: '#6B7280', textAlign: 'center' },
});

export default DailyChallengeScreen;
