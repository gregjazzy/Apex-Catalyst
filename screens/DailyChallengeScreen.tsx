// screens/DailyChallengeScreen.tsx - Écran du défi quotidien (MOBILE)

import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator, Alert, Animated, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { DoubleChevronUp } from '../components/icons/DoubleChevronUp';
import { Spark } from '../components/icons/Spark';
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
    const { width, height } = useWindowDimensions();
    
    // 📱 Détection iPad paysage uniquement (width >= 1024 et paysage)
    const isIPadLandscape = width >= 1024 && width > height;
    
    // 📱 Détection iPad portrait (tablette en mode portrait)
    const isIPadPortrait = width >= 768 && height > width && !isIPadLandscape;
    
    // 📱 Détection iPhone (téléphone uniquement)
    const isIPhone = width < 768 && !isIPadLandscape && !isIPadPortrait;
    
    const [challenge, setChallenge] = useState<DailyChallenge | null>(null);
    const [loading, setLoading] = useState(true);
    
    // 📅 État pour les check-ins quotidiens
    const [dailyCheckins, setDailyCheckins] = useState<DailyCheckinEntry[]>([]);
    const [weekStartDate, setWeekStartDate] = useState<Date>(getWeekStartDate());
    
    // Animation pour le clignotement du défi prioritaire
    const blinkAnim = useRef(new Animated.Value(1)).current;
    const [hasBlinkAnimationPlayed, setHasBlinkAnimationPlayed] = useState(false);

    useEffect(() => {
        loadChallenge();
    }, [user?.id, i18n.language]);
    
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
            
            // 📅 Charger les check-ins quotidiens
            if (todayChallenge?.id) {
                const checkins = await getDailyCheckins(todayChallenge.id);
                setDailyCheckins(checkins);
                setWeekStartDate(getWeekStartDate());
                console.log('📅 [DailyChallenge] Check-ins chargés:', checkins);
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
                console.log('✅ Check-in effectué avec succès', note ? `Note: "${note}"` : '');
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
                    <Text style={styles.emptyTitle}>{t('daily_challenge.no_challenge_title')}</Text>
                    <Text style={styles.emptyText}>{t('daily_challenge.no_challenge_text')}</Text>
                </View>
            </SafeAreaView>
        );
    }

    const isCompleted = challenge.status === 'completed';
    const isPriority = (challenge as any).isPriority || false;
    const showEpisode = (challenge as any).showEpisode;
    const videoUrl = (challenge as any).videoUrl;
    
    // 🎬 Ouvrir la vidéo YouTube du Défi Show
    const handleOpenVideo = () => {
        if (videoUrl) {
            Linking.openURL(videoUrl);
        }
    };

    // ═══════════════════════════════════════════════════════════════
    // 🖥️ VERSION iPAD PAYSAGE - Layout 2 colonnes (couleurs cohérentes)
    // ═══════════════════════════════════════════════════════════════
    if (isIPadLandscape) {
        return (
            <SafeAreaView style={styles.iPadSafeArea}>
                <ScrollView 
                    contentContainerStyle={styles.iPadScrollContent}
                    showsVerticalScrollIndicator={false}
                >
                    {/* Header iPad */}
                    <View style={styles.iPadHeader}>
                        <View>
                            <Text style={styles.iPadDateText}>
                                📅 {new Date().toLocaleDateString(i18n.language === 'en' ? 'en-US' : 'fr-FR', { 
                                    weekday: 'long', day: 'numeric', month: 'long' 
                                })}
                            </Text>
                            <Text style={styles.iPadHeaderTitle}>{t('daily_challenge.title')}</Text>
                            {isPriority && showEpisode && (
                                <View style={styles.iPadPriorityBadge}>
                                    <Text style={styles.iPadPriorityBadgeText}>🎬 {showEpisode}</Text>
                                </View>
                            )}
                        </View>
                        <View style={styles.iPadXpBadge}>
                            <Text style={styles.iPadXpValue}>{challenge.xp_earned || 30}</Text>
                            <Text style={styles.iPadXpLabel}>XP</Text>
                        </View>
                    </View>

                    {/* Layout 2 colonnes */}
                    <View style={styles.iPadColumns}>
                        {/* Colonne gauche : Défi + Checkin + Action */}
                        <View style={styles.iPadLeftColumn}>
                            {/* Conteneur avec fond pour cohérence */}
                            <View style={styles.iPadLeftContainer}>
                                {/* Card du défi - Design Premium avec relief */}
                                <Animated.View style={[
                                    styles.iPadChallengeCard,
                                    { transform: [{ scale: isPriority ? blinkAnim : 1 }] }
                                ]}>
                                    {/* Bordure accent colorée en haut */}
                                    <LinearGradient
                                        colors={
                                            isPriority 
                                                ? ['#F59E0B', '#EF4444']
                                                : isCompleted 
                                                    ? ['#10B981', '#059669'] 
                                                    : ['#4F46E5', '#7C3AED']
                                        }
                                        start={{ x: 0, y: 0 }}
                                        end={{ x: 1, y: 0 }}
                                        style={styles.iPadCardAccent}
                                    />
                                    
                                    {/* Bandeau Priority */}
                                    {isPriority && (
                                        <View style={styles.iPadPriorityBadge}>
                                            <Ionicons name="star" size={14} color="#D97706" />
                                            <Text style={styles.iPadPriorityLabel}>DÉFI LIVE SHOW</Text>
                                        </View>
                                    )}
                                    
                                    {/* 🎬 Bouton vidéo du Défi Show */}
                                    {isPriority && videoUrl && (
                                        <TouchableOpacity
                                            style={styles.iPadVideoButton}
                                            onPress={handleOpenVideo}
                                            activeOpacity={0.8}
                                        >
                                            <Ionicons name="play-circle" size={18} color="#FFFFFF" />
                                            <Text style={styles.iPadVideoButtonText}>Voir la vidéo</Text>
                                        </TouchableOpacity>
                                    )}
                                    
                                    {/* Icône Double Chevron Up */}
                                    <View style={[
                                        styles.iPadChallengeIcon,
                                        isPriority && styles.iPadChallengeIconPriority,
                                        isCompleted && styles.iPadChallengeIconCompleted,
                                    ]}>
                                        <DoubleChevronUp 
                                            size={28} 
                                            color={isPriority ? '#D97706' : isCompleted ? '#059669' : '#4F46E5'}
                                        />
                                    </View>
                                    
                                    {/* Titre du défi */}
                                    <Text style={[
                                        styles.iPadChallengeTitle,
                                        isPriority && styles.iPadChallengeTitlePriority,
                                        isCompleted && styles.iPadChallengeTitleCompleted,
                                    ]}>
                                        {challenge.title}
                                    </Text>
                                    
                                    {/* Badge XP stylé avec icône Spark */}
                                    <View style={[
                                        styles.iPadCardXpBadge,
                                        isPriority && styles.iPadCardXpBadgePriority,
                                        isCompleted && styles.iPadCardXpBadgeCompleted,
                                    ]}>
                                        <Spark size={14} color="#fff" />
                                        <Text style={[
                                            styles.iPadCardXpText,
                                            isPriority && styles.iPadCardXpTextPriority,
                                            isCompleted && styles.iPadCardXpTextCompleted,
                                        ]}>
                                            {challenge.xp_earned || 30} XP
                                        </Text>
                                    </View>
                                </Animated.View>

                                {/* Weekly Checkin - Style iPad intégré */}
                                {!isCompleted && challenge?.id && (
                                    <WeeklyCheckin
                                        challengeId={challenge.id}
                                        checkins={dailyCheckins}
                                        onCheckin={handleCheckin}
                                        weekStartDate={weekStartDate}
                                    />
                                )}

                                {/* Bouton d'action */}
                                {isCompleted ? (
                                    <View style={styles.iPadCompletedBadge}>
                                        <Text style={styles.iPadCompletedText}>✅ {t('daily_challenge.completed_badge')}</Text>
                                    </View>
                                ) : (
                                    <TouchableOpacity
                                        style={styles.iPadStartButton}
                                        onPress={handleStartChallenge}
                                        activeOpacity={0.8}
                                    >
                                        <LinearGradient
                                            colors={['#4F46E5', '#7C3AED']}
                                            style={styles.iPadButtonGradient}
                                        >
                                            <Text style={styles.iPadButtonText}>✨ {t('daily_challenge.start_challenge')}</Text>
                                        </LinearGradient>
                                    </TouchableOpacity>
                                )}
                            </View>
                        </View>

                        {/* Colonne droite : Détails */}
                        <View style={styles.iPadRightColumn}>
                            {/* Instructions */}
                            <View style={styles.iPadInstructionCard}>
                                <View style={styles.iPadDetailHeader}>
                                    <View style={styles.iPadTitleRow}>
                                        <Ionicons name="document-text" size={20} color="#4F46E5" />
                                        <Text style={styles.iPadInstructionTitle}>{t('daily_challenge.instructions')}</Text>
                                    </View>
                                    <AudioSection
                                        metadata={{
                                            templateId: challenge.template_id,
                                            contentType: 'daily_challenge_complete'
                                        }}
                                        textContent={`${challenge.title}. Instructions. ${challenge.description}`}
                                        playbackRate={i18n.language.startsWith('fr') ? 1.15 : 1.0}
                                    />
                                </View>
                                <Text style={styles.iPadDetailText}>{challenge.description}</Text>
                            </View>

                            {/* Objectif */}
                            {challenge.lecon_strategique && (
                                <View style={styles.iPadGoalCard}>
                                    <View style={styles.iPadTitleRow}>
                                        <Ionicons name="trophy" size={20} color="#059669" />
                                        <Text style={styles.iPadGoalTitle}>{t('daily_challenge.goal')}</Text>
                                    </View>
                                    <Text style={styles.iPadDetailText}>{challenge.lecon_strategique}</Text>
                                </View>
                            )}

                            {/* Conseils */}
                            {challenge.conseil_continuite && (
                                <View style={styles.iPadTipsCard}>
                                    <View style={styles.iPadTitleRow}>
                                        <Ionicons name="bulb" size={20} color="#D97706" />
                                        <Text style={styles.iPadTipsTitle}>{t('daily_challenge.tips')}</Text>
                                    </View>
                                    <Text style={styles.iPadTipsText}>• {challenge.conseil_continuite}</Text>
                                </View>
                            )}

                            {/* Impact */}
                            {challenge.impact_long_terme && (
                                <View style={styles.iPadImpactCard}>
                                    <View style={styles.iPadTitleRow}>
                                        <Ionicons name="trending-up" size={20} color="#1E40AF" />
                                        <Text style={styles.iPadImpactTitle}>{t('daily_challenge.long_term_impact')}</Text>
                                    </View>
                                    <Text style={styles.iPadImpactText}>{formatImpactLongTerme(challenge.impact_long_terme)}</Text>
                                </View>
                            )}
                        </View>
                    </View>
                </ScrollView>
            </SafeAreaView>
        );
    }

    // ═══════════════════════════════════════════════════════════════
    // 📱 VERSION iPAD PORTRAIT - Design adapté (cohérent avec paysage)
    // ═══════════════════════════════════════════════════════════════
    if (isIPadPortrait) {
        return (
            <SafeAreaView style={{ flex: 1, backgroundColor: '#F9FAFB' }}>
                <ScrollView 
                    contentContainerStyle={{ 
                        padding: 32,
                        paddingBottom: 60,
                    }}
                    showsVerticalScrollIndicator={false}
                >
                    {/* Header iPad Portrait */}
                    <View style={{ 
                        flexDirection: 'row', 
                        justifyContent: 'space-between', 
                        alignItems: 'flex-start',
                        marginBottom: 28,
                    }}>
                        <View style={{ flex: 1 }}>
                            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                                <Ionicons name="calendar-outline" size={20} color="#6B7280" />
                                <Text style={{ 
                                    fontSize: 16, 
                                    color: '#6B7280',
                                    fontFamily: 'PlusJakartaSans_500Medium',
                                }}>
                                    {new Date().toLocaleDateString(i18n.language === 'en' ? 'en-US' : 'fr-FR', { 
                                        weekday: 'long', day: 'numeric', month: 'long' 
                                    })}
                                </Text>
                            </View>
                            <Text style={{ 
                                fontSize: 32, 
                                fontWeight: '800', 
                                color: '#1F2937',
                                fontFamily: 'PlusJakartaSans_800ExtraBold',
                            }}>
                                {t('daily_challenge.title')}
                            </Text>
                            {isPriority && showEpisode && (
                                <View style={{ 
                                    backgroundColor: '#FEF3C7', 
                                    paddingHorizontal: 14, 
                                    paddingVertical: 6,
                                    borderRadius: 20,
                                    alignSelf: 'flex-start',
                                    marginTop: 10,
                                }}>
                                    <Text style={{ fontSize: 14, color: '#D97706', fontWeight: '600' }}>
                                        🎬 {showEpisode}
                                    </Text>
                                </View>
                            )}
                        </View>
                        <View style={{ 
                            backgroundColor: '#4F46E5', 
                            paddingHorizontal: 18, 
                            paddingVertical: 10,
                            borderRadius: 16,
                            flexDirection: 'row',
                            alignItems: 'center',
                            gap: 6,
                        }}>
                            <Spark size={18} color="#FFFFFF" />
                            <Text style={{ fontSize: 22, fontWeight: '700', color: '#FFFFFF' }}>
                                {challenge.xp_earned || 30}
                            </Text>
                            <Text style={{ fontSize: 14, color: 'rgba(255,255,255,0.8)', fontWeight: '500' }}>XP</Text>
                        </View>
                    </View>

                    {/* Card du défi - Design Premium */}
                    <Animated.View style={[
                        { transform: [{ scale: isPriority ? blinkAnim : 1 }] }
                    ]}>
                        <View style={{
                            backgroundColor: '#FFFFFF',
                            borderRadius: 24,
                            overflow: 'hidden',
                            marginBottom: 24,
                            shadowColor: '#4F46E5',
                            shadowOffset: { width: 0, height: 8 },
                            shadowOpacity: 0.15,
                            shadowRadius: 24,
                            elevation: 8,
                        }}>
                            {/* Bande colorée en haut */}
                            <LinearGradient
                                colors={
                                    isPriority 
                                        ? ['#F59E0B', '#EF4444']
                                        : isCompleted 
                                            ? ['#10B981', '#059669']
                                            : ['#4F46E5', '#7C3AED']
                                }
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 0 }}
                                style={{ height: 6 }}
                            />
                            <View style={{ padding: 28, alignItems: 'center' }}>
                                {isPriority && (
                                    <Text style={{ 
                                        fontSize: 13, 
                                        color: '#F59E0B', 
                                        fontWeight: '700',
                                        letterSpacing: 1,
                                        marginBottom: 12,
                                    }}>
                                        ⭐ DÉFI LIVE SHOW ⭐
                                    </Text>
                                )}
                                
                                {/* 🎬 Bouton vidéo du Défi Show - iPad Portrait */}
                                {isPriority && videoUrl && (
                                    <TouchableOpacity
                                        style={{
                                            flexDirection: 'row',
                                            alignItems: 'center',
                                            backgroundColor: '#DC2626',
                                            paddingHorizontal: 14,
                                            paddingVertical: 8,
                                            borderRadius: 20,
                                            marginBottom: 14,
                                            gap: 6,
                                        }}
                                        onPress={handleOpenVideo}
                                        activeOpacity={0.8}
                                    >
                                        <Ionicons name="play-circle" size={18} color="#FFFFFF" />
                                        <Text style={{ color: '#FFFFFF', fontSize: 13, fontWeight: '600' }}>Voir la vidéo</Text>
                                    </TouchableOpacity>
                                )}
                                
                                <View style={{
                                    width: 72,
                                    height: 72,
                                    borderRadius: 36,
                                    backgroundColor: isPriority ? '#FEF3C7' : isCompleted ? '#D1FAE5' : '#EEF2FF',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    marginBottom: 16,
                                }}>
                                    <DoubleChevronUp 
                                        size={36} 
                                        color={isPriority ? '#F59E0B' : isCompleted ? '#10B981' : '#4F46E5'} 
                                    />
                                </View>
                                <Text style={{ 
                                    fontSize: 22, 
                                    fontWeight: '700', 
                                    color: '#1F2937',
                                    textAlign: 'center',
                                    fontFamily: 'PlusJakartaSans_700Bold',
                                    lineHeight: 30,
                                }}>
                                    {challenge.title}
                                </Text>
                            </View>
                        </View>
                    </Animated.View>

                    {/* Check-in hebdomadaire */}
                    {!isCompleted && challenge?.id && (
                        <View style={{ marginBottom: 24 }}>
                            <WeeklyCheckin
                                challengeId={challenge.id}
                                checkins={dailyCheckins}
                                onCheckin={handleCheckin}
                                weekStartDate={weekStartDate}
                            />
                        </View>
                    )}

                    {/* Instructions */}
                    <View style={{
                        backgroundColor: '#FFFFFF',
                        borderRadius: 20,
                        padding: 24,
                        marginBottom: 16,
                        borderLeftWidth: 4,
                        borderLeftColor: '#4F46E5',
                        shadowColor: '#000',
                        shadowOffset: { width: 0, height: 2 },
                        shadowOpacity: 0.05,
                        shadowRadius: 8,
                        elevation: 2,
                    }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                            <View style={{
                                width: 36,
                                height: 36,
                                borderRadius: 18,
                                backgroundColor: '#EEF2FF',
                                justifyContent: 'center',
                                alignItems: 'center',
                            }}>
                                <Ionicons name="document-text" size={18} color="#4F46E5" />
                            </View>
                            <Text style={{ 
                                fontSize: 18, 
                                fontWeight: '700', 
                                color: '#1F2937',
                                fontFamily: 'PlusJakartaSans_700Bold',
                            }}>
                                {t('daily_challenge.instructions')}
                            </Text>
                            <View style={{ flex: 1 }} />
                            <AudioSection
                                metadata={{
                                    templateId: challenge.template_id,
                                    contentType: 'daily_challenge_complete'
                                }}
                                textContent={`${challenge.title}. Instructions. ${challenge.description}. Goal. ${challenge.lecon_strategique || ''}. Tips. ${challenge.conseil_continuite || ''}`}
                                playbackRate={i18n.language.startsWith('fr') ? 1.15 : 1.0}
                            />
                        </View>
                        <Text style={{ 
                            fontSize: 17, 
                            color: '#374151', 
                            lineHeight: 26,
                            fontFamily: 'PlusJakartaSans_400Regular',
                        }}>
                            {challenge.description}
                        </Text>
                    </View>

                    {/* Objectif */}
                    {challenge.lecon_strategique && (
                        <View style={{
                            backgroundColor: '#FFFFFF',
                            borderRadius: 20,
                            padding: 24,
                            marginBottom: 16,
                            borderLeftWidth: 4,
                            borderLeftColor: '#10B981',
                            shadowColor: '#000',
                            shadowOffset: { width: 0, height: 2 },
                            shadowOpacity: 0.05,
                            shadowRadius: 8,
                            elevation: 2,
                        }}>
                            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                                <View style={{
                                    width: 36,
                                    height: 36,
                                    borderRadius: 18,
                                    backgroundColor: '#D1FAE5',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                }}>
                                    <Ionicons name="flag" size={18} color="#10B981" />
                                </View>
                                <Text style={{ 
                                    fontSize: 18, 
                                    fontWeight: '700', 
                                    color: '#1F2937',
                                    fontFamily: 'PlusJakartaSans_700Bold',
                                }}>
                                    {t('daily_challenge.goal')}
                                </Text>
                            </View>
                            <Text style={{ 
                                fontSize: 17, 
                                color: '#374151', 
                                lineHeight: 26,
                                fontFamily: 'PlusJakartaSans_400Regular',
                            }}>
                                {challenge.lecon_strategique}
                            </Text>
                        </View>
                    )}

                    {/* Conseils */}
                    {challenge.conseil_continuite && (
                        <View style={{
                            backgroundColor: '#FFFFFF',
                            borderRadius: 20,
                            padding: 24,
                            marginBottom: 16,
                            borderLeftWidth: 4,
                            borderLeftColor: '#F59E0B',
                            shadowColor: '#000',
                            shadowOffset: { width: 0, height: 2 },
                            shadowOpacity: 0.05,
                            shadowRadius: 8,
                            elevation: 2,
                        }}>
                            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                                <View style={{
                                    width: 36,
                                    height: 36,
                                    borderRadius: 18,
                                    backgroundColor: '#FEF3C7',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                }}>
                                    <Ionicons name="bulb" size={18} color="#F59E0B" />
                                </View>
                                <Text style={{ 
                                    fontSize: 18, 
                                    fontWeight: '700', 
                                    color: '#1F2937',
                                    fontFamily: 'PlusJakartaSans_700Bold',
                                }}>
                                    {t('daily_challenge.tips')}
                                </Text>
                            </View>
                            <Text style={{ 
                                fontSize: 17, 
                                color: '#374151', 
                                lineHeight: 26,
                                fontFamily: 'PlusJakartaSans_400Regular',
                            }}>
                                • {challenge.conseil_continuite}
                            </Text>
                        </View>
                    )}

                    {/* Impact à long terme */}
                    {challenge.impact_long_terme && (
                        <View style={{
                            backgroundColor: '#FFFFFF',
                            borderRadius: 20,
                            padding: 24,
                            marginBottom: 24,
                            borderLeftWidth: 4,
                            borderLeftColor: '#8B5CF6',
                            shadowColor: '#000',
                            shadowOffset: { width: 0, height: 2 },
                            shadowOpacity: 0.05,
                            shadowRadius: 8,
                            elevation: 2,
                        }}>
                            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                                <View style={{
                                    width: 36,
                                    height: 36,
                                    borderRadius: 18,
                                    backgroundColor: '#EDE9FE',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                }}>
                                    <Ionicons name="star" size={18} color="#8B5CF6" />
                                </View>
                                <Text style={{ 
                                    fontSize: 18, 
                                    fontWeight: '700', 
                                    color: '#1F2937',
                                    fontFamily: 'PlusJakartaSans_700Bold',
                                }}>
                                    {t('daily_challenge.long_term_impact')}
                                </Text>
                            </View>
                            <Text style={{ 
                                fontSize: 17, 
                                color: '#374151', 
                                lineHeight: 26,
                                fontFamily: 'PlusJakartaSans_400Regular',
                            }}>
                                {formatImpactLongTerme(challenge.impact_long_terme)}
                            </Text>
                        </View>
                    )}

                    {/* Bouton d'action */}
                    {isCompleted ? (
                        <View style={{
                            backgroundColor: '#D1FAE5',
                            paddingVertical: 18,
                            borderRadius: 16,
                            alignItems: 'center',
                            flexDirection: 'row',
                            justifyContent: 'center',
                            gap: 10,
                        }}>
                            <Ionicons name="checkmark-circle" size={26} color="#10B981" />
                            <Text style={{ 
                                fontSize: 18, 
                                fontWeight: '700', 
                                color: '#10B981',
                                fontFamily: 'PlusJakartaSans_700Bold',
                            }}>
                                {t('daily_challenge.completed_badge')}
                            </Text>
                        </View>
                    ) : (
                        <TouchableOpacity onPress={handleStartChallenge}>
                            <LinearGradient
                                colors={['#4F46E5', '#7C3AED']}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 0 }}
                                style={{
                                    paddingVertical: 18,
                                    borderRadius: 16,
                                    alignItems: 'center',
                                    flexDirection: 'row',
                                    justifyContent: 'center',
                                    gap: 10,
                                    shadowColor: '#4F46E5',
                                    shadowOffset: { width: 0, height: 4 },
                                    shadowOpacity: 0.3,
                                    shadowRadius: 8,
                                    elevation: 4,
                                }}
                            >
                                <Ionicons name="rocket" size={24} color="#FFFFFF" />
                                <Text style={{ 
                                    fontSize: 18, 
                                    fontWeight: '700', 
                                    color: '#FFFFFF',
                                    fontFamily: 'PlusJakartaSans_700Bold',
                                }}>
                                    {t('daily_challenge.submit_report')}
                                </Text>
                            </LinearGradient>
                        </TouchableOpacity>
                    )}
                </ScrollView>
            </SafeAreaView>
        );
    }

    // ═══════════════════════════════════════════════════════════════
    // 📱 VERSION MOBILE - Design Premium iPhone
    // ═══════════════════════════════════════════════════════════════
    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={[styles.scrollContent, isIPhone && { paddingHorizontal: 18 }]}>
                <View style={styles.container}>
                    {/* Header avec date */}
                    <View style={[styles.header, isIPhone && { marginBottom: 18 }]}>
                        <View style={isIPhone ? { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 6 } : {}}>
                            {isIPhone && <Ionicons name="calendar-outline" size={16} color="#64748B" />}
                            <Text style={[
                                styles.dateText, 
                                isIPhone && { 
                                    fontFamily: 'PlusJakartaSans_500Medium', 
                                    fontSize: 13, 
                                    color: '#64748B',
                                    marginBottom: 0,
                                }
                            ]}>
                                {isIPhone ? '' : '📅 '}{new Date().toLocaleDateString(i18n.language === 'en' ? 'en-US' : 'fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}
                            </Text>
                        </View>
                        <Text style={[
                            styles.headerTitle, 
                            isIPhone && { 
                                fontFamily: 'PlusJakartaSans_800ExtraBold', 
                                fontSize: 26,
                                color: '#1F2937',
                            }
                        ]}>
                            {t('daily_challenge.title')}
                        </Text>
                        {isPriority && showEpisode && (
                            <View style={[styles.priorityBadge, isIPhone && { borderRadius: 10, paddingHorizontal: 10, paddingVertical: 5 }]}>
                                <Text style={[styles.priorityBadgeText, isIPhone && { fontFamily: 'PlusJakartaSans_700Bold', fontSize: 12 }]}>🎬 {showEpisode}</Text>
                            </View>
                        )}
                    </View>

                    {/* Card du défi avec animation si prioritaire */}
                    <Animated.View style={{ transform: [{ scale: isPriority ? blinkAnim : 1 }] }}>
                        <LinearGradient
                            colors={
                                isPriority 
                                    ? ['#F59E0B', '#EF4444']
                                    : isCompleted 
                                        ? ['#10B981', '#059669'] 
                                        : ['#4F46E5', '#6366F1']
                            }
                            style={[
                                styles.challengeCard, 
                                isIPhone && { 
                                    borderRadius: 24, 
                                    padding: 26,
                                    shadowColor: '#4F46E5',
                                    shadowOffset: { width: 0, height: 8 },
                                    shadowOpacity: 0.25,
                                    shadowRadius: 16,
                                    elevation: 8,
                                }
                            ]}
                        >
                            {isPriority && (
                                <Text style={[styles.priorityLabel, isIPhone && { fontFamily: 'PlusJakartaSans_700Bold', fontSize: 11, letterSpacing: 1 }]}>⭐ DÉFI LIVE SHOW ⭐</Text>
                            )}
                            
                            {/* 🎬 Bouton vidéo du Défi Show - Mobile */}
                            {isPriority && videoUrl && (
                                <TouchableOpacity
                                    style={{
                                        flexDirection: 'row',
                                        alignItems: 'center',
                                        backgroundColor: 'rgba(255,255,255,0.25)',
                                        paddingHorizontal: 12,
                                        paddingVertical: 6,
                                        borderRadius: 16,
                                        marginBottom: 12,
                                        gap: 6,
                                        borderWidth: 1,
                                        borderColor: 'rgba(255,255,255,0.4)',
                                    }}
                                    onPress={handleOpenVideo}
                                    activeOpacity={0.8}
                                >
                                    <Ionicons name="play-circle" size={16} color="#FFFFFF" />
                                    <Text style={{ color: '#FFFFFF', fontSize: 12, fontWeight: '600' }}>Voir la vidéo</Text>
                                </TouchableOpacity>
                            )}
                            
                            {isIPhone ? (
                                <View style={{ 
                                    width: 52, 
                                    height: 52, 
                                    borderRadius: 16, 
                                    backgroundColor: 'rgba(255,255,255,0.2)', 
                                    justifyContent: 'center', 
                                    alignItems: 'center',
                                    marginBottom: 14,
                                }}>
                                    <Ionicons name="rocket" size={28} color="#FFFFFF" />
                                </View>
                            ) : (
                                <Text style={styles.challengeEmoji}>🎯</Text>
                            )}
                            <Text style={[
                                styles.challengeTitle, 
                                isIPhone && { 
                                    fontFamily: 'PlusJakartaSans_700Bold', 
                                    fontSize: 20,
                                    lineHeight: 28,
                                }
                            ]}>
                                {challenge.title}
                            </Text>
                            <View style={[
                                styles.xpBadge, 
                                isIPhone && { 
                                    backgroundColor: 'rgba(255,255,255,0.25)', 
                                    borderRadius: 12,
                                    paddingHorizontal: 14,
                                    paddingVertical: 8,
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    gap: 6,
                                }
                            ]}>
                                {isIPhone && <Spark size={14} color="#FFFFFF" />}
                                <Text style={[styles.xpText, isIPhone && { fontFamily: 'PlusJakartaSans_700Bold', fontSize: 15 }]}>
                                    {challenge.xp_earned || 30} XP
                                </Text>
                            </View>
                        </LinearGradient>
                    </Animated.View>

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
                    <View style={[
                        styles.instructionCard, 
                        isIPhone && { 
                            borderRadius: 18, 
                            padding: 18,
                            shadowColor: '#64748B',
                            shadowOffset: { width: 0, height: 3 },
                            shadowOpacity: 0.08,
                            shadowRadius: 10,
                            elevation: 3,
                        }
                    ]}>
                        <View style={styles.instructionHeader}>
                            <View style={isIPhone ? { flexDirection: 'row', alignItems: 'center', gap: 8 } : {}}>
                                {isIPhone && (
                                    <View style={{ width: 32, height: 32, borderRadius: 10, backgroundColor: '#EEF2FF', justifyContent: 'center', alignItems: 'center' }}>
                                        <Ionicons name="document-text" size={16} color="#4F46E5" />
                                    </View>
                                )}
                                <Text style={[
                                    styles.instructionTitle, 
                                    isIPhone && { fontFamily: 'PlusJakartaSans_700Bold', fontSize: 16, color: '#1F2937' }
                                ]}>
                                    {isIPhone ? t('daily_challenge.instructions') : `📝 ${t('daily_challenge.instructions')}`}
                                </Text>
                            </View>
                            <View style={styles.audioButtonContainer}>
                                <AudioSection
                                    metadata={{
                                        templateId: challenge.template_id,
                                        contentType: 'daily_challenge_complete'
                                    }}
                                    textContent={`${challenge.title}. Instructions. ${challenge.description}. Goal. ${challenge.lecon_strategique || ''}. Tips. ${challenge.conseil_continuite || ''}`}
                                    playbackRate={i18n.language.startsWith('fr') ? 1.15 : 1.0}
                                />
                            </View>
                        </View>
                        <CollapsibleText text={challenge.description} maxLines={2} />
                    </View>

                    {/* Objectif (Leçon Stratégique) */}
                    {challenge.lecon_strategique && (
                        <View style={[
                            styles.goalCard, 
                            isIPhone && { 
                                borderRadius: 18, 
                                padding: 18,
                                shadowColor: '#64748B',
                                shadowOffset: { width: 0, height: 3 },
                                shadowOpacity: 0.08,
                                shadowRadius: 10,
                                elevation: 3,
                            }
                        ]}>
                            <View style={isIPhone ? { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 } : {}}>
                                {isIPhone && (
                                    <View style={{ width: 32, height: 32, borderRadius: 10, backgroundColor: '#D1FAE5', justifyContent: 'center', alignItems: 'center' }}>
                                        <Ionicons name="flag" size={16} color="#10B981" />
                                    </View>
                                )}
                                <Text style={[
                                    styles.goalTitle, 
                                    isIPhone && { fontFamily: 'PlusJakartaSans_700Bold', fontSize: 16, color: '#1F2937', marginBottom: 0 }
                                ]}>
                                    {isIPhone ? t('daily_challenge.goal') : `🎯 ${t('daily_challenge.goal')}`}
                                </Text>
                            </View>
                            <CollapsibleText text={challenge.lecon_strategique} maxLines={2} />
                        </View>
                    )}

                    {/* Conseils (Conseil Continuité) */}
                    {challenge.conseil_continuite && (
                        <View style={[
                            styles.tipsCard, 
                            isIPhone && { 
                                borderRadius: 18, 
                                padding: 18,
                                shadowColor: '#64748B',
                                shadowOffset: { width: 0, height: 3 },
                                shadowOpacity: 0.08,
                                shadowRadius: 10,
                                elevation: 3,
                            }
                        ]}>
                            <View style={isIPhone ? { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 } : {}}>
                                {isIPhone && (
                                    <View style={{ width: 32, height: 32, borderRadius: 10, backgroundColor: '#FEF3C7', justifyContent: 'center', alignItems: 'center' }}>
                                        <Ionicons name="bulb" size={16} color="#F59E0B" />
                                    </View>
                                )}
                                <Text style={[
                                    styles.tipsTitle, 
                                    isIPhone && { fontFamily: 'PlusJakartaSans_700Bold', fontSize: 16, color: '#1F2937', marginBottom: 0 }
                                ]}>
                                    {isIPhone ? t('daily_challenge.tips') : `💡 ${t('daily_challenge.tips')}`}
                                </Text>
                            </View>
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
                        <View style={[
                            styles.completedBadge, 
                            isIPhone && { 
                                borderRadius: 16, 
                                paddingVertical: 18,
                                flexDirection: 'row',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: 10,
                            }
                        ]}>
                            {isIPhone && <Ionicons name="checkmark-circle" size={24} color="#10B981" />}
                            <Text style={[
                                styles.completedText, 
                                isIPhone && { fontFamily: 'PlusJakartaSans_700Bold', fontSize: 16 }
                            ]}>
                                {isIPhone ? t('daily_challenge.completed_badge') : `✅ ${t('daily_challenge.completed_badge')}`}
                            </Text>
                        </View>
                    ) : (
                        <TouchableOpacity
                            style={[styles.startButton, isIPhone && { marginTop: 20 }]}
                            onPress={handleStartChallenge}
                            activeOpacity={0.8}
                        >
                            <LinearGradient
                                colors={['#4F46E5', '#6366F1']}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 0 }}
                                style={[
                                    styles.buttonGradient, 
                                    isIPhone && { 
                                        borderRadius: 16, 
                                        paddingVertical: 18,
                                        shadowColor: '#4F46E5',
                                        shadowOffset: { width: 0, height: 6 },
                                        shadowOpacity: 0.3,
                                        shadowRadius: 12,
                                        elevation: 6,
                                    }
                                ]}
                            >
                                {isIPhone && <Ionicons name="rocket" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />}
                                <Text style={[
                                    styles.buttonText, 
                                    isIPhone && { fontFamily: 'PlusJakartaSans_700Bold', fontSize: 17 }
                                ]}>
                                    {isIPhone ? t('daily_challenge.submit_report') : `✨ ${t('daily_challenge.start_challenge')}`}
                                </Text>
                            </LinearGradient>
                        </TouchableOpacity>
                    )}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    // ═══════════════════════════════════════════════════════════════
    // 🖥️ STYLES iPAD PAYSAGE - Layout 2 colonnes (couleurs cohérentes)
    // ═══════════════════════════════════════════════════════════════
    iPadSafeArea: { flex: 1, backgroundColor: '#F9FAFB' },
    iPadScrollContent: { padding: 32, paddingBottom: 50 },
    
    // Header iPad
    iPadHeader: { 
        flexDirection: 'row', 
        justifyContent: 'space-between', 
        alignItems: 'flex-start', 
        marginBottom: 28,
    },
    iPadDateText: { fontSize: 14, fontFamily: 'PlusJakartaSans_500Medium', color: '#6B7280', marginBottom: 6 },
    iPadHeaderTitle: { fontSize: 32, fontFamily: 'PlusJakartaSans_700Bold', color: '#1F2937' },
    iPadPriorityBadge: {
        backgroundColor: '#FEF3C7',
        paddingHorizontal: 14,
        paddingVertical: 6,
        borderRadius: 16,
        marginTop: 10,
        alignSelf: 'flex-start',
        borderWidth: 2,
        borderColor: '#F59E0B',
    },
    iPadPriorityBadgeText: { fontSize: 13, fontWeight: 'bold', color: '#F59E0B' },
    iPadXpBadge: { 
        backgroundColor: '#EEF2FF', 
        borderRadius: 16, 
        paddingHorizontal: 20, 
        paddingVertical: 12, 
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#4F46E5',
    },
    iPadXpValue: { fontSize: 28, fontFamily: 'PlusJakartaSans_700Bold', color: '#4F46E5' },
    iPadXpLabel: { fontSize: 11, fontFamily: 'PlusJakartaSans_600SemiBold', color: '#6366F1', marginTop: 2 },
    
    // Colonnes iPad - alignées en hauteur
    iPadColumns: { flexDirection: 'row', gap: 40, alignItems: 'stretch' },
    iPadLeftColumn: { flex: 4, maxWidth: 380 },
    iPadRightColumn: { flex: 6, justifyContent: 'space-between' },
    
    // Conteneur colonne gauche - même hauteur que droite
    iPadLeftContainer: {
        flex: 1,
        justifyContent: 'space-between',
    },
    
    // Challenge Card iPad - Design avec relief 3D maximal
    iPadChallengeCard: { 
        backgroundColor: '#fff',
        borderRadius: 24, 
        padding: 28,
        paddingTop: 36,
        alignItems: 'center', 
        // Ombre très forte pour effet carte flottante
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 30 },
        shadowOpacity: 0.35,
        shadowRadius: 50,
        elevation: 30,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(0, 0, 0, 0.08)',
    },
    iPadCardAccent: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 6,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
    },
    iPadPriorityBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: '#FEF3C7',
        paddingHorizontal: 14,
        paddingVertical: 6,
        borderRadius: 20,
        marginBottom: 14,
    },
    iPadPriorityLabel: { 
        fontSize: 11, 
        fontWeight: '700', 
        color: '#B45309', 
        letterSpacing: 0.5,
    },
    iPadVideoButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#DC2626',
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 22,
        marginTop: 10,
        marginBottom: 4,
        gap: 8,
        shadowColor: '#DC2626',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 3,
    },
    iPadVideoButtonText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '600',
    },
    iPadChallengeIcon: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: '#EEF2FF',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
    },
    iPadChallengeIconPriority: {
        backgroundColor: '#FEF3C7',
    },
    iPadChallengeIconCompleted: {
        backgroundColor: '#D1FAE5',
    },
    iPadTitleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        marginBottom: 12,
    },
    iPadChallengeTitle: { 
        fontSize: 20, 
        fontFamily: 'PlusJakartaSans_700Bold',
        color: '#1F2937', 
        textAlign: 'center', 
        marginBottom: 18, 
        lineHeight: 28,
        paddingHorizontal: 8,
    },
    iPadChallengeTitlePriority: {
        color: '#B45309',
    },
    iPadChallengeTitleCompleted: {
        color: '#047857',
    },
    iPadCardXpBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: '#4F46E5',
        paddingHorizontal: 18,
        paddingVertical: 10,
        borderRadius: 25,
        shadowColor: '#4F46E5',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
    },
    iPadCardXpBadgePriority: {
        backgroundColor: '#F59E0B',
        shadowColor: '#F59E0B',
    },
    iPadCardXpBadgeCompleted: {
        backgroundColor: '#10B981',
        shadowColor: '#10B981',
    },
    iPadCardXpText: { fontSize: 15, fontFamily: 'PlusJakartaSans_800ExtraBold', color: '#fff', letterSpacing: 0.5 },
    iPadCardXpTextPriority: { color: '#fff' },
    iPadCardXpTextCompleted: { color: '#fff' },
    iPadCheckinWrapper: { 
        marginBottom: 20,
        marginTop: 4,
    },
    
    // Boutons iPad
    iPadStartButton: { 
        borderRadius: 16, 
        overflow: 'hidden',
        shadowColor: '#4F46E5',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    iPadButtonGradient: { 
        padding: 18, 
        alignItems: 'center',
    },
    iPadButtonText: { fontSize: 18, fontFamily: 'PlusJakartaSans_700Bold', color: '#fff', letterSpacing: 0.5 },
    iPadCompletedBadge: { 
        backgroundColor: '#fff', 
        borderRadius: 16, 
        padding: 20, 
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 10,
        shadowColor: '#10B981',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 6,
        elevation: 3,
    },
    iPadCompletedText: { fontSize: 18, fontWeight: '700', color: '#059669' },
    
    // Detail Cards iPad - texte plus grand pour meilleure lisibilité
    iPadInstructionCard: { 
        backgroundColor: '#fff', 
        borderRadius: 16, 
        padding: 22, 
        marginBottom: 18,
        borderLeftWidth: 4,
        borderLeftColor: '#4F46E5',
    },
    iPadDetailHeader: { 
        flexDirection: 'row', 
        alignItems: 'center', 
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    iPadInstructionTitle: { fontSize: 20, fontFamily: 'PlusJakartaSans_600SemiBold', color: '#1F2937' },
    iPadDetailText: { fontSize: 17, fontFamily: 'PlusJakartaSans_400Regular', color: '#4B5563', lineHeight: 28 },
    
    // Goal Card iPad
    iPadGoalCard: { 
        backgroundColor: '#EEF2FF', 
        borderRadius: 16, 
        padding: 22, 
        marginBottom: 18,
    },
    iPadGoalTitle: { fontSize: 20, fontFamily: 'PlusJakartaSans_600SemiBold', color: '#059669' },
    
    // Tips Card iPad
    iPadTipsCard: { 
        backgroundColor: '#FEF3C7', 
        borderRadius: 16, 
        padding: 22, 
        marginBottom: 18,
    },
    iPadTipsTitle: { fontSize: 20, fontFamily: 'PlusJakartaSans_600SemiBold', color: '#D97706' },
    iPadTipsText: { fontSize: 17, fontFamily: 'PlusJakartaSans_400Regular', color: '#78350F', lineHeight: 28 },
    
    // Impact Card iPad
    iPadImpactCard: { 
        backgroundColor: '#DBEAFE', 
        borderRadius: 16, 
        padding: 22, 
        marginBottom: 18,
    },
    iPadImpactTitle: { fontSize: 20, fontFamily: 'PlusJakartaSans_600SemiBold', color: '#1E40AF' },
    iPadImpactText: { fontSize: 17, fontFamily: 'PlusJakartaSans_400Regular', color: '#1E3A8A', lineHeight: 28 },

    // ═══════════════════════════════════════════════════════════════
    // 📱 STYLES MOBILE - Design original
    // ═══════════════════════════════════════════════════════════════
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
