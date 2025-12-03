// screens/DailyChallengeScreenDesktop.tsx - Écran du défi quotidien (DESKTOP)

import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator, Alert, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../hooks/useAuth';
import { getTodayDailyChallenge, generateDailyChallenge, DailyChallenge, getDailyCheckins, addDailyCheckin, getWeekStartDate, DailyCheckinEntry } from '../services/dailyChallengeService';
import { AudioSection } from '../components/AudioSection';
import { WeeklyCheckin } from '../components/WeeklyCheckin';

type DailyChallengeScreenProps = NativeStackScreenProps<any, 'DailyChallenge'>;

interface CollapsibleTextProps {
    text: string;
    maxLines?: number;
}

const CollapsibleText: React.FC<CollapsibleTextProps> = ({ text, maxLines = 2 }) => {
    const [expanded, setExpanded] = useState(false);
    const { t } = useTranslation();
    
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
                    {expanded ? t('global.see_less') : t('global.see_more')}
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
    
    // 📅 État pour les check-ins quotidiens
    const [dailyCheckins, setDailyCheckins] = useState<DailyCheckinEntry[]>([]);
    const [weekStartDate, setWeekStartDate] = useState<Date>(getWeekStartDate());

    useEffect(() => {
        loadChallenge();
    }, [user?.id, i18n.language]);

    const loadChallenge = async () => {
        if (!user?.id) return;
        
        setLoading(true);
        try {
            const userLanguage = i18n.language === 'en' ? 'en' : 'fr';
            
            let todayChallenge = await getTodayDailyChallenge(user.id, userLanguage);
            
            if (!todayChallenge) {
                todayChallenge = await generateDailyChallenge(user.id, userLanguage);
            }
            
            setChallenge(todayChallenge);
            
            // 📅 Charger les check-ins quotidiens
            if (todayChallenge?.id) {
                const checkins = await getDailyCheckins(todayChallenge.id);
                setDailyCheckins(checkins);
                setWeekStartDate(getWeekStartDate());
            }
        } catch (error) {
            console.error('Erreur chargement défi:', error);
            Alert.alert('Erreur', 'Impossible de charger le défi quotidien');
        } finally {
            setLoading(false);
        }
    };
    
    // 📅 Gérer le check-in quotidien
    const handleCheckin = async (note?: string) => {
        if (!challenge?.id) return;
        
        try {
            const result = await addDailyCheckin(challenge.id, note);
            if (result.success) {
                setDailyCheckins(result.checkins);
                console.log('✅ Check-in effectué', note ? `Note: "${note}"` : '');
            }
        } catch (error) {
            console.error('Erreur check-in:', error);
            Alert.alert('Erreur', 'Impossible d\'enregistrer le check-in');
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
                    <Text style={styles.emptyTitle}>Aucun défi aujourd'hui</Text>
                    <Text style={styles.emptyText}>Reviens demain pour un nouveau défi !</Text>
                </View>
            </SafeAreaView>
        );
    }

    const isCompleted = challenge.status === 'completed';
    const isPriority = (challenge as any).isPriority || false;
    const showEpisode = (challenge as any).showEpisode;
    const videoUrl = (challenge as any).videoUrl;
    
    // 🎬 Ouvrir la vidéo YouTube/Vimeo du Défi Show
    const handleOpenVideo = () => {
        if (videoUrl) {
            Linking.openURL(videoUrl);
        }
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.container}>
                    {/* Header avec date */}
                    <View style={styles.header}>
                        <Text style={styles.dateText}>📅 {new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}</Text>
                        <Text style={styles.headerTitle}>{t('daily_challenge.title')}</Text>
                        {isPriority && showEpisode && (
                            <View style={styles.priorityBadge}>
                                <Text style={styles.priorityBadgeText}>🎬 {showEpisode}</Text>
                            </View>
                        )}
                    </View>

                    {/* Card du défi */}
                    <LinearGradient
                        colors={isPriority ? ['#F59E0B', '#EF4444'] : isCompleted ? ['#10B981', '#059669'] : ['#4F46E5', '#7C3AED']}
                        style={styles.challengeCard}
                    >
                        {isPriority && (
                            <Text style={styles.priorityLabel}>⭐ DÉFI LIVE SHOW ⭐</Text>
                        )}
                        <Text style={styles.challengeEmoji}>🎯</Text>
                        <Text style={styles.challengeTitle}>{challenge.title}</Text>
                        
                        {/* 🎬 Bouton vidéo du Défi Show */}
                        {isPriority && videoUrl && (
                            <TouchableOpacity
                                style={styles.videoButton}
                                onPress={handleOpenVideo}
                                activeOpacity={0.8}
                            >
                                <Ionicons name="play-circle" size={20} color="#FFFFFF" />
                                <Text style={styles.videoButtonText}>Voir la vidéo</Text>
                            </TouchableOpacity>
                        )}
                        
                        <View style={styles.xpBadge}>
                            <Text style={styles.xpText}>{challenge.xp_earned || 30} XP</Text>
                        </View>
                    </LinearGradient>

                    {/* 📅 Check-in quotidien pour le défi hebdomadaire */}
                    {!isCompleted && challenge?.id && (
                        <WeeklyCheckin
                            challengeId={challenge.id}
                            checkins={dailyCheckins}
                            onCheckin={handleCheckin}
                            weekStartDate={weekStartDate}
                        />
                    )}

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
                                    playbackRate={i18n.language.startsWith('fr') ? 1.15 : 1.0} // Accélérer de 15% pour le français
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
                            <Text style={styles.completedText}>{t('defi.status_completed')}</Text>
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
    videoButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.25)',
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 25,
        marginBottom: 16,
        gap: 8,
        borderWidth: 2,
        borderColor: 'rgba(255,255,255,0.4)',
    },
    videoButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '700',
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
