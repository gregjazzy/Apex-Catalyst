import React, { useState, useEffect, useCallback, useRef } from 'react';
import { View, Text, StyleSheet, Platform, Dimensions, ScrollView, TouchableOpacity, ActivityIndicator, Alert, Image, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';
import * as Animatable from 'react-native-animatable';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../hooks/useAuth';
import { useResponsive } from '../hooks/useResponsive';
import { ApexTheme2025 } from '../config/premiumTheme2025';
import { getSpacing, getFontSize, getBorderRadius } from '../config/responsive';
import { fetchModulesWithProgress, Module, calculateBadges, Badge, ExplorerProgressItem, fetchSpeedDrillStats, SpeedDrillStats, calculateAdvancedBadges, EarnedBadge, getUserStreak, UserStreak, updateUserStreak, getExplorerProfile, markBadgeAsDisplayed, MODULE_BLOCKS, ModuleBlock, getUnseenBadgesCount, getUnseenSpeedDrillCount, updateLastSeenTimestamp } from '../services/dataService'; 
import ProgressBar from '../components/ProgressBar';
import BadgeList from '../components/BadgeList';
import XPCounter from '../components/XPCounter';
import StreakDisplay from '../components/StreakDisplay';
import BadgeUnlockModal from '../components/BadgeUnlockModal';
import { useBadgeUnlock } from '../hooks/useBadgeUnlock';
import { getMascotMessageForContext, getMascotMessageForXP } from '../utils/mascotMessages';
import PremiumTheme from '../config/premiumTheme';

const { width } = Dimensions.get('window');
const isWeb = Platform.OS === 'web';
const MAX_WIDTH = 900;

// Composant pour le séparateur de bloc thématique (GRIS NEUTRE pour app premium)
const BlockSeparator: React.FC<{
    block: ModuleBlock;
    moduleCount: number;
    completedCount: number;
    t: any;
}> = ({ block, moduleCount, completedCount, t }) => {
    const blockTitle = t(block.titleKey);
    
    return (
        <View style={styles.blockSeparator}>
            <View style={styles.separatorContent}>
                <View style={styles.separatorLeft}>
                    <Text style={styles.separatorIcon}>{block.icon}</Text>
                    <Text style={styles.separatorTitle}>{blockTitle}</Text>
                    {block.isFree && (
                        <Text style={styles.freeText}>• Gratuit</Text>
                    )}
                </View>
                
                {/* Compteur de progression */}
                <View style={styles.separatorRight}>
                    {completedCount === moduleCount ? (
                        <Text style={styles.separatorCompleted}>✓ {completedCount}/{moduleCount}</Text>
                    ) : (
                        <Text style={styles.separatorCount}>{completedCount}/{moduleCount}</Text>
                    )}
                </View>
            </View>
        </View>
    );
};

// Composant de l'item de module PREMIUM avec gradient
const ModuleItem: React.FC<{ 
    module: Module; 
    navigation: any; 
    t: any; 
    index: number;
    isLargeScreen?: boolean;
}> = ({ module, navigation, t, index, isLargeScreen = false }) => {
    const [hovered, setHovered] = useState(false);
    
    // Détermination simple du statut (pour l'affichage)
    const isCompleted = module.defis.every(d => d.status === 'completed') && module.isUnlocked;
    const defisCompletedCount = module.defis.filter(d => d.status === 'completed').length;
    const totalDefisCount = module.defis.length;

    const handlePress = () => {
        if (module.isUnlocked) {
            // Ne plus marquer needsRefresh ici - attendre qu'un défi soit complété
            navigation.navigate('DefiList', {
                moduleId: module.id,
                moduleTitle: module.title,
                defis: module.defis,
            });
        } else {
            Alert.alert(t('dashboard.status_locked') || "Verrouillé", `Ce module n'est pas encore débloqué.`);
        }
    };

    // Gradients selon le statut - BLEU INDIGO SOBRE pour app premium
    const gradientColors = isCompleted 
        ? ['#10B981', '#059669'] as const // Vert succès
        : module.isUnlocked 
        ? ['#4F46E5', '#7C3AED'] as const // Bleu indigo élégant (comme avant)
        : ['#F3F4F6', '#E5E7EB'] as const; // Gris neutre

    return (
        <Animatable.View 
            animation="fadeInUp" 
            delay={index * 100}
            duration={600}
            useNativeDriver
        >
            <TouchableOpacity 
                style={[
                    styles.moduleCard, 
                    !module.isUnlocked && styles.lockedCard,
                    isWeb && hovered && module.isUnlocked && styles.moduleCardHovered,
                ]} 
                onPress={handlePress} 
                disabled={!module.isUnlocked}
                activeOpacity={0.7}
            >
                {/* Bande de couleur supérieure (remplace le gradient header pour iPad) */}
                {isLargeScreen ? (
                    <View style={{
                        height: 6,
                        backgroundColor: isCompleted 
                            ? '#10B981' // Vert succès
                            : module.isUnlocked 
                            ? '#4F46E5' // Bleu indigo
                            : '#E5E7EB', // Gris neutre
                        borderTopLeftRadius: PremiumTheme.borderRadius.large,
                        borderTopRightRadius: PremiumTheme.borderRadius.large,
                    }} />
                ) : (
                    <LinearGradient
                        colors={gradientColors}
                        start={PremiumTheme.gradients.primary.start}
                        end={PremiumTheme.gradients.primary.end}
                        style={styles.gradientHeader}
                    >
                        <View style={styles.cardHeader}>
                            {/* Numéro dynamique basé sur MODULE_DISPLAY_ORDER (voir ⚠️_ARCHITECTURE_MODULES_CRITIQUE_⚠️.md) */}
                            <Text style={styles.moduleId}>MODULE {index + 1}</Text>
                            {/* Badge de statut simplifié - juste un emoji discret */}
                            <Text style={styles.statusEmoji}>
                                {isCompleted ? '✅' : module.isUnlocked ? '' : '🔒'}
                            </Text>
                        </View>
                    </LinearGradient>
                )}
                
                <View style={[
                    styles.cardContent,
                    isLargeScreen && { paddingTop: 18, paddingHorizontal: 18, paddingBottom: 18 }
                ]}>
                    {/* Header minimaliste pour iPad */}
                    {isLargeScreen && (
                        <View style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginBottom: 8,
                        }}>
                            <Text style={{
                                fontSize: 12,
                                fontWeight: '700',
                                color: isCompleted 
                                    ? '#10B981'
                                    : module.isUnlocked 
                                    ? '#4F46E5'
                                    : '#9CA3AF',
                                letterSpacing: 0.8,
                                textTransform: 'uppercase',
                            }}>
                                MODULE {index + 1}
                            </Text>
                            <Text style={{ fontSize: 18 }}>
                                {isCompleted ? '✅' : module.isUnlocked ? '' : '🔒'}
                            </Text>
                        </View>
                    )}
                    
                    <Text style={[
                        styles.cardTitle,
                        isLargeScreen && { 
                            fontSize: 18, 
                            marginBottom: 10, 
                            fontWeight: '700',
                            color: ApexTheme2025.colors.gray900,
                            lineHeight: 24,
                        }
                    ]}>{module.title}</Text>
                    
                    {/* Description optimisée pour iPad : plus aérée */}
                    {isLargeScreen ? (
                        <Text style={{
                            fontSize: 13,
                            color: ApexTheme2025.colors.gray600,
                            lineHeight: 19,
                            marginBottom: 14,
                        }} numberOfLines={3}>
                            {module.description}
                        </Text>
                    ) : (
                        <Text style={styles.cardDescription} numberOfLines={2}>{module.description}</Text>
                    )}
                    
                    <ProgressBar progress={module.completionRate} />
                    
                    <View style={[
                        styles.moduleFooter,
                        isLargeScreen && { marginTop: 14, paddingTop: 14 }
                    ]}>
                        <Text style={[
                            styles.footerText,
                            isLargeScreen && { fontSize: 12, fontWeight: '500' }
                        ]}>
                            {t('defi.completed_count', { completed: defisCompletedCount, total: totalDefisCount })}
                        </Text>
                        {module.isUnlocked && !isCompleted && (
                            isLargeScreen ? (
                                // Version Premium iPad : Bouton pill coloré pleine largeur
                                <View style={{
                                    backgroundColor: ApexTheme2025.colors.primary,
                                    borderRadius: 10,
                                    paddingVertical: 10,
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: 6,
                                    marginTop: 12,
                                    width: '100%',
                                    shadowColor: ApexTheme2025.colors.primary,
                                    shadowOffset: { width: 0, height: 2 },
                                    shadowOpacity: 0.25,
                                    shadowRadius: 4,
                                    elevation: 3,
                                }}>
                                    <Text style={{
                                        fontSize: 14,
                                        fontWeight: '700',
                                        color: '#FFFFFF',
                                        letterSpacing: 0.3,
                                    }}>
                                        {t('dashboard.continue_button')}
                                    </Text>
                                    <Text style={{
                                        fontSize: 15,
                                        fontWeight: '700',
                                        color: '#FFFFFF',
                                    }}>→</Text>
                                </View>
                            ) : (
                                // Version mobile : simple texte
                                <Text style={styles.ctaText}>{t('dashboard.continue_button')} →</Text>
                            )
                        )}
                    </View>
                </View>
            </TouchableOpacity>
        </Animatable.View>
    );
};

const ExplorerDashboardScreen: React.FC<NativeStackScreenProps<any, 'Explorer'>> = ({ navigation }) => {
    const { user, logout } = useAuth();
    const { t, i18n } = useTranslation();
    const { deviceType, isPhone, isTablet, isDesktop } = useResponsive();
    const isLargeScreen = isTablet || isDesktop;
    const [modules, setModules] = useState<Module[]>([]);
    const [badges, setBadges] = useState<EarnedBadge[]>([]);
    const [speedDrillStats, setSpeedDrillStats] = useState<SpeedDrillStats | null>(null);
    const [streak, setStreak] = useState<UserStreak | null>(null);
    const [isSoloExplorer, setIsSoloExplorer] = useState(false);
    const [showSpeedDrillDetails, setShowSpeedDrillDetails] = useState(false);
    const [loading, setLoading] = useState(true);
    const [showMascot, setShowMascot] = useState(false);
    const [mascotAnimation, setMascotAnimation] = useState<'fadeInDown' | 'fadeOutUp'>('fadeInDown');
    const [showSoloBanner, setShowSoloBanner] = useState(true); // NOUVEAU: contrôle du banner solo
    const [soloBannerCompact, setSoloBannerCompact] = useState(false); // NOUVEAU: mode compact (dans hall of fame)
    
    // NOUVEAU : Valeurs animées pour le morphing fluide du banner solo
    const soloBannerWidth = useRef(new Animated.Value(1)).current; // 1 = 100%, 0 = 0%
    const soloBannerHeight = useRef(new Animated.Value(80)).current; // Hauteur en pixels
    const soloBannerOpacity = useRef(new Animated.Value(1)).current;
    const soloBannerTranslateX = useRef(new Animated.Value(0)).current; // Position X (glissement)
    const compactButtonOpacity = useRef(new Animated.Value(0)).current; // Opacité du bouton compact
    const compactButtonScale = useRef(new Animated.Value(0.8)).current; // Scale du bouton compact
    
    // NOUVEAU : Compteurs d'éléments non vus
    const [unseenBadgesCount, setUnseenBadgesCount] = useState(0);
    const [unseenSpeedDrillCount, setUnseenSpeedDrillCount] = useState(0);
    const [userPin, setUserPin] = useState<string>(''); // PIN pour inviter un mentor
    
    // Calculer le meilleur temps Speed Drill
    const bestSpeedTime = speedDrillStats?.bestTime || null;
    
    // Hook pour la détection automatique des badges
    const { unlockedBadge, triggerBadgeUnlock, closeBadgeModal } = useBadgeUnlock();

    // Fonction pour fermer la modal ET marquer le badge comme affiché
    const handleBadgeModalClose = useCallback(async () => {
        if (unlockedBadge && user?.id) {
            await markBadgeAsDisplayed(user.id, unlockedBadge.id);
        }
        closeBadgeModal();
    }, [unlockedBadge, user?.id, closeBadgeModal]);

    const loadModules = useCallback(async () => {
        setLoading(true);
        try {
            const userId = user?.id || 'sim_explorer'; 
            
            // NOUVEAU : Charger le profil pour vérifier si solo
            if (user?.id) {
                const profile = await getExplorerProfile(user.id);
                if (profile) {
                    setIsSoloExplorer(profile.is_solo === true);
                    setUserPin(profile.pin_code || ''); // Récupérer le PIN
                }
            }
            
            const fetchedModules = await fetchModulesWithProgress(userId);
            setModules(fetchedModules);
            
            // Calculer la progression
            const allProgress: ExplorerProgressItem[] = fetchedModules.flatMap(module => 
                module.defis
                    .filter(defi => defi.status === 'completed')
                    .map(defi => ({
                        id: Math.random(),
                        moduleId: module.id,
                        defiId: defi.id,
                        status: 'completed' as 'completed' | 'submitted',
                        xpEarned: defi.xpValue,
                        completedAt: new Date().toISOString(),
                    } as ExplorerProgressItem))
            );
            
            // DEBUG: Afficher la progression pour M12
            const m12Progress = allProgress.filter(p => p.moduleId === 'm12');
            console.log('🔍 Progression M12:', m12Progress);
            console.log('🔍 DefiIds trouvés:', m12Progress.map(p => p.defiId));
            
            // NOUVEAU : Charger les stats Speed Drill
            let speedSessions = undefined;
            if (user?.id) {
                const stats = await fetchSpeedDrillStats(user.id);
                setSpeedDrillStats(stats);
                // Passer undefined car calculateAdvancedBadges gèrera sans sessions
            }
            
            // NOUVEAU : Calculer les badges sophistiqués avec détection auto
            console.log('🎯 Calcul des badges avec', allProgress.length, 'défis complétés');
            const { badges: allBadges, newlyUnlocked } = await calculateAdvancedBadges(
                userId,
                allProgress,
                speedSessions
            );
            setBadges(allBadges);
            
            console.log('🏆 Badges calculés:', allBadges.filter(b => b.earned).length, '/', allBadges.length);
            console.log('🎉 Nouveaux badges à afficher:', newlyUnlocked.length);
            if (newlyUnlocked.length > 0) {
                console.log('🎁 Détail nouveaux badges:', newlyUnlocked.map(b => b.id));
            }
            
            // Si nouveaux badges, les afficher
            if (newlyUnlocked.length > 0) {
                console.log('✨ Déclenchement de triggerBadgeUnlock...');
                triggerBadgeUnlock(newlyUnlocked);
            } else {
                console.log('⚠️ Aucun nouveau badge à afficher');
            }
            
            // NOUVEAU : Mettre à jour et récupérer le streak
            const updatedStreak = await updateUserStreak(userId);
            setStreak(updatedStreak);
            
            // NOUVEAU : Charger les compteurs d'éléments non vus
            if (user?.id) {
                const unseenBadges = await getUnseenBadgesCount(user.id);
                const unseenSpeedDrill = await getUnseenSpeedDrillCount(user.id);
                setUnseenBadgesCount(unseenBadges);
                setUnseenSpeedDrillCount(unseenSpeedDrill);
            }
            
        } catch (error) {
            console.error("Erreur de chargement des modules:", error);
            Alert.alert(t('dashboard.load_error') || "Erreur", "Problème de chargement des données.");
        } finally {
            setLoading(false);
        }
    }, [user?.id, t, triggerBadgeUnlock]); 

    useEffect(() => {
        if (user) {
            loadModules();
        }
    }, [user, loadModules]);

    // Recharger les modules quand la langue change
    useEffect(() => {
        if (user) {
            loadModules();
        }
    }, [i18n.language]);

    // OPTIMISÉ: Recharger seulement si explicitement demandé via paramètre de navigation
    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            // Ne recharger que si explicitement demandé via params (nouveau badge débloqué)
            const route = navigation.getState().routes.find((r: any) => r.name === 'Explorer');
            const shouldReloadFromParams = route?.params?.shouldReload;
            
            if (shouldReloadFromParams && user && !loading) {
                loadModules();
                // Nettoyer les paramètres
                navigation.setParams({ shouldReload: undefined });
            }
        });

        return unsubscribe;
    }, [navigation, user, loading, loadModules]); 
    
    // NOUVEAU: Afficher la mascotte + solo banner temporairement au chargement
    useEffect(() => {
        if (!loading && modules.length > 0) {
            setShowMascot(true);
            setShowSoloBanner(true);
            setSoloBannerCompact(false);
            setMascotAnimation('fadeInDown');
            
            // Reset des valeurs animées
            soloBannerWidth.setValue(1);
            soloBannerHeight.setValue(80);
            soloBannerOpacity.setValue(0); // Start invisible
            soloBannerTranslateX.setValue(0);
            compactButtonOpacity.setValue(0);
            compactButtonScale.setValue(0.8);
            
            // Animer l'apparition du banner (fade in rapide)
            Animated.timing(soloBannerOpacity, {
                toValue: 1,
                duration: 400,
                useNativeDriver: false,
            }).start();
            
            // Commencer le fade out de la mascotte après 2,5 secondes
            const fadeOutTimer = setTimeout(() => {
                setMascotAnimation('fadeOutUp');
            }, 2500);
            
            // Masquer la mascotte après 3 secondes
            const hideMascotTimer = setTimeout(() => {
                setShowMascot(false);
            }, 3000);
            
            // 🎨 NOUVEAU : Animation de morphing fluide du solo banner (si solo)
            if (isSoloExplorer) {
                const morphTimer = setTimeout(() => {
                    // Animation parallèle de tous les paramètres pour un morphing fluide
                    // TOUT en useNativeDriver: false pour éviter les conflits
                    Animated.parallel([
                        // Réduire la largeur progressivement
                        Animated.timing(soloBannerWidth, {
                            toValue: 0, // Complètement réduit
                            duration: 600,
                            useNativeDriver: false,
                        }),
                        // Réduire la hauteur
                        Animated.timing(soloBannerHeight, {
                            toValue: 0, // Complètement réduit
                            duration: 600,
                            useNativeDriver: false,
                        }),
                        // Fade out progressif
                        Animated.timing(soloBannerOpacity, {
                            toValue: 0,
                            duration: 500,
                            useNativeDriver: false,
                        }),
                        // Glisser vers la droite
                        Animated.timing(soloBannerTranslateX, {
                            toValue: 100, // Glisse de 100px vers la droite
                            duration: 600,
                            useNativeDriver: false,
                        }),
                    ]).start(() => {
                        // Callback après animation du banner : activer le mode compact
                        setShowSoloBanner(false);
                        setSoloBannerCompact(true);
                        
                        // Animer l'apparition du bouton compact (scale + fade in)
                        Animated.parallel([
                            Animated.timing(compactButtonOpacity, {
                                toValue: 1,
                                duration: 400,
                                useNativeDriver: false,
                            }),
                            Animated.spring(compactButtonScale, {
                                toValue: 1,
                                tension: 100,
                                friction: 8,
                                useNativeDriver: false,
                            }),
                        ]).start();
                    });
                }, 2500); // Commence après 2,5 secondes
            
            return () => {
                clearTimeout(fadeOutTimer);
                    clearTimeout(hideMascotTimer);
                    clearTimeout(morphTimer);
                };
            } else {
                return () => {
                    clearTimeout(fadeOutTimer);
                    clearTimeout(hideMascotTimer);
                };
            }
        }
    }, [loading, modules.length, isSoloExplorer]); 

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#3B82F6" />
                <Text style={styles.loadingText}>{t('global.loading')}</Text>
            </View>
        );
    }
    
    const userName = user?.user_metadata?.name || 'Explorateur'; 
    const totalXP = modules.reduce((acc, module) => acc + module.totalXP, 0);
    
    // Message de la mascotte basé sur le contexte
    const mascotMessage = getMascotMessageForXP(totalXP);

    // Navigation vers Speed Drills
    const handleGoToSpeedDrills = () => {
        navigation.navigate('SpeedDrill');
    };

    return (
        <View style={{ flex: 1, backgroundColor: ApexTheme2025.colors.background }}>
            <LinearGradient
                colors={ApexTheme2025.gradients.sky}
                start={ApexTheme2025.gradients.start}
                end={ApexTheme2025.gradients.end}
                style={{ flex: 1 }}
            >
                <SafeAreaView style={styles.safeArea} edges={['top']}>
                    {/* Layout Split pour iPad : Sidebar + Content */}
                    <View style={{ flex: 1, flexDirection: isLargeScreen ? 'row' : 'column' }}>
                        {/* SIDEBAR NAVIGATION - UNIQUEMENT IPAD */}
                        {isLargeScreen && (
                            <View style={{
                                width: 240,
                                backgroundColor: 'rgba(255, 255, 255, 0.98)',
                                borderRightWidth: 1,
                                borderRightColor: ApexTheme2025.colors.gray200,
                                paddingVertical: 20,
                                paddingHorizontal: 16,
                                ...ApexTheme2025.shadows.md,
                            }}>
                                {/* Header Sidebar avec Avatar */}
                                <View style={{
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    marginBottom: 32,
                                    paddingBottom: 20,
                                    borderBottomWidth: 1,
                                    borderBottomColor: ApexTheme2025.colors.gray200,
                                }}>
                                    <Image 
                                        source={require('../assets/explorer-mascot.png')}
                                        style={{
                                            width: 50,
                                            height: 50,
                                            resizeMode: 'contain',
                                            marginRight: 12,
                                        }}
                                    />
                                    <View style={{ flex: 1 }}>
                                        <Text style={{
                                            fontSize: 12,
                                            color: ApexTheme2025.colors.gray500,
                                            marginBottom: 2,
                                        }}>
                                            {t('dashboard.greeting')}
                                        </Text>
                                        <Text style={{
                                            fontSize: 16,
                                            fontWeight: '700',
                                            color: ApexTheme2025.colors.gray900,
                                        }} numberOfLines={1}>
                                            {userName}
                                        </Text>
                                    </View>
                                </View>

                                {/* Stats compactes en colonne */}
                                <View style={{ marginBottom: 32, gap: 12 }}>
                                    {/* XP */}
                                    <View style={{
                                        backgroundColor: ApexTheme2025.colors.primary + '15',
                                        borderRadius: 12,
                                        padding: 12,
                                        flexDirection: 'row',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                    }}>
                                        <Text style={{
                                            fontSize: 13,
                                            fontWeight: '600',
                                            color: ApexTheme2025.colors.gray700,
                                        }}>XP Total</Text>
                                        <Text style={{
                                            fontSize: 20,
                                            fontWeight: '800',
                                            color: ApexTheme2025.colors.primary,
                                        }}>
                                            {totalXP}
                                        </Text>
                                    </View>

                                    {/* Streak */}
                                    {streak && streak.currentStreak > 0 && (
                                        <View style={{
                                            backgroundColor: ApexTheme2025.colors.accent + '15',
                                            borderRadius: 12,
                                            padding: 12,
                                            flexDirection: 'row',
                                            alignItems: 'center',
                                            justifyContent: 'space-between',
                                        }}>
                                            <Text style={{
                                                fontSize: 13,
                                                fontWeight: '600',
                                                color: ApexTheme2025.colors.gray700,
                                            }}>Série</Text>
                                            <Text style={{
                                                fontSize: 20,
                                                fontWeight: '800',
                                                color: ApexTheme2025.colors.accent,
                                            }}>
                                                {streak.currentStreak}🔥
                                            </Text>
                                        </View>
                                    )}
                                </View>

                                {/* Menu Items */}
                                <View style={{ flex: 1, gap: 8 }}>
                                    {/* Tableau de Bord - Active */}
                                    <View style={{
                                        backgroundColor: ApexTheme2025.colors.primary + '15',
                                        borderRadius: 12,
                                        padding: 14,
                                        borderLeftWidth: 4,
                                        borderLeftColor: ApexTheme2025.colors.primary,
                                    }}>
                                        <Text style={{
                                            fontSize: 16,
                                            fontWeight: '700',
                                            color: ApexTheme2025.colors.primary,
                                        }}>
                                            {t('mentor.dashboard')}
                                        </Text>
                                    </View>

                                    {/* SECTION DÉFIS QUOTIDIENS */}
                                    <View style={{
                                        marginTop: 8,
                                        marginBottom: 4,
                                        backgroundColor: 'rgba(0, 0, 0, 0.02)',
                                        borderRadius: 12,
                                        padding: 12,
                                    }}>
                                        <Text style={{
                                            fontSize: 12,
                                            fontWeight: '700',
                                            color: ApexTheme2025.colors.gray500,
                                            textTransform: 'uppercase',
                                            letterSpacing: 0.5,
                                            marginBottom: 12,
                                            paddingHorizontal: 4,
                                        }}>
                                            Activités Quotidiennes
                                        </Text>

                                        {/* Speed Challenges */}
                                        <TouchableOpacity
                                            onPress={handleGoToSpeedDrills}
                                            style={{
                                                borderRadius: 10,
                                                overflow: 'hidden',
                                                marginBottom: 8,
                                                backgroundColor: '#FFFFFF',
                                            }}
                                        >
                                            <View style={{
                                                padding: 12,
                                                flexDirection: 'row',
                                                alignItems: 'center',
                                                gap: 10,
                                            }}>
                                                <View style={{
                                                    width: 36,
                                                    height: 36,
                                                    borderRadius: 18,
                                                    backgroundColor: 'rgba(245, 158, 11, 0.15)',
                                                    justifyContent: 'center',
                                                    alignItems: 'center',
                                                }}>
                                                    <Text style={{ fontSize: 18 }}>⚡</Text>
                                                </View>
                                                <Text style={{
                                                    fontSize: 15,
                                                    fontWeight: '600',
                                                    color: ApexTheme2025.colors.gray800,
                                                    flex: 1,
                                                }}>
                                                    Speed Challenges
                                                </Text>
                                                <Text style={{ fontSize: 16, color: ApexTheme2025.colors.gray400 }}>›</Text>
                                            </View>
                                        </TouchableOpacity>

                                        {/* Défi Quotidien */}
                                        <TouchableOpacity
                                            onPress={() => navigation.navigate('DailyChallenge')}
                                            style={{
                                                borderRadius: 10,
                                                overflow: 'hidden',
                                                backgroundColor: '#FFFFFF',
                                            }}
                                        >
                                            <View style={{
                                                padding: 12,
                                                flexDirection: 'row',
                                                alignItems: 'center',
                                                gap: 10,
                                            }}>
                                                <View style={{
                                                    width: 36,
                                                    height: 36,
                                                    borderRadius: 18,
                                                    backgroundColor: 'rgba(239, 68, 68, 0.15)',
                                                    justifyContent: 'center',
                                                    alignItems: 'center',
                                                }}>
                                                    <Text style={{ fontSize: 18 }}>🎯</Text>
                                                </View>
                                                <View style={{ flex: 1 }}>
                                                    <Text style={{
                                                        fontSize: 15,
                                                        fontWeight: '600',
                                                        color: ApexTheme2025.colors.gray800,
                                                    }}>
                                                        {t('daily_challenge.title')}
                                                    </Text>
                                                    <Text style={{
                                                        fontSize: 11,
                                                        color: ApexTheme2025.colors.gray600,
                                                        marginTop: 2,
                                                        fontWeight: '500',
                                                    }}>
                                                        {t('daily_challenge.new_challenge')}
                                                    </Text>
                                                </View>
                                                <Text style={{ fontSize: 16, color: ApexTheme2025.colors.gray400 }}>›</Text>
                                            </View>
                                        </TouchableOpacity>
                                    </View>

                                    {/* SÉPARATEUR */}
                                    <View style={{
                                        height: 1,
                                        backgroundColor: ApexTheme2025.colors.gray200,
                                        marginVertical: 12,
                                    }} />

                                    {/* Hall of Fame */}
                                    <TouchableOpacity
                                        onPress={() => navigation.navigate('HallOfFame' as never)}
                                        style={{
                                            backgroundColor: 'rgba(255, 215, 0, 0.1)',
                                            borderRadius: 12,
                                            padding: 14,
                                            flexDirection: 'row',
                                            alignItems: 'center',
                                            justifyContent: 'space-between',
                                        }}
                                    >
                                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                                            <Text style={{ fontSize: 20 }}>👑</Text>
                                            <Text style={{
                                                fontSize: 15,
                                                fontWeight: '600',
                                                color: ApexTheme2025.colors.gray800,
                                            }}>
                                                Hall of Fame
                                            </Text>
                                        </View>
                                        <Text style={{ fontSize: 16, color: ApexTheme2025.colors.gray400 }}>›</Text>
                                    </TouchableOpacity>

                                    {/* Badges */}
                                    <TouchableOpacity
                                        onPress={async () => {
                                            if (user?.id) {
                                                await updateLastSeenTimestamp(user.id, 'badges');
                                                setUnseenBadgesCount(0);
                                            }
                                            navigation.navigate('Badges' as never);
                                        }}
                                        style={{
                                            backgroundColor: ApexTheme2025.colors.warning + '10',
                                            borderRadius: 12,
                                            padding: 14,
                                            flexDirection: 'row',
                                            alignItems: 'center',
                                            justifyContent: 'space-between',
                                            position: 'relative',
                                        }}
                                    >
                                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                                            <Text style={{ fontSize: 20 }}>⭐</Text>
                                            <Text style={{
                                                fontSize: 15,
                                                fontWeight: '600',
                                                color: ApexTheme2025.colors.gray800,
                                            }}>
                                                {t('badges.my_badges') || 'Mes Badges'}
                                            </Text>
                                        </View>
                                        {unseenBadgesCount > 0 && (
                                            <View style={{
                                                backgroundColor: ApexTheme2025.colors.accent,
                                                borderRadius: 10,
                                                minWidth: 20,
                                                height: 20,
                                                justifyContent: 'center',
                                                alignItems: 'center',
                                                paddingHorizontal: 6,
                                            }}>
                                                <Text style={{
                                                    fontSize: 11,
                                                    fontWeight: '700',
                                                    color: '#FFFFFF',
                                                }}>
                                                    {unseenBadgesCount}
                                                </Text>
                                            </View>
                                        )}
                                    </TouchableOpacity>
                                </View>

                                {/* Bouton Déconnexion en bas */}
                                <TouchableOpacity
                                    onPress={logout}
                                    style={{
                                        backgroundColor: ApexTheme2025.colors.gray100,
                                        borderRadius: 12,
                                        padding: 14,
                                        flexDirection: 'row',
                                        alignItems: 'center',
                                        gap: 10,
                                        marginTop: 16,
                                    }}
                                >
                                    <View style={{
                                        width: 6,
                                        height: 6,
                                        borderRadius: 3,
                                        backgroundColor: ApexTheme2025.colors.gray700,
                                    }} />
                                    <Text style={{
                                        fontSize: 15,
                                        fontWeight: '600',
                                        color: ApexTheme2025.colors.gray700,
                                    }}>
                                        {t('global.logout')}
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        )}

                        {/* CONTENU PRINCIPAL */}
                        <View style={{ flex: 1 }}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.container}>
                            {/* HEADER MOBILE UNIQUEMENT (caché sur iPad) */}
                            {!isLargeScreen && (
                                <>
                            {/* NOUVEAU HEADER PREMIUM 2025 - COMPACT */}
                            <View style={{
                                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                                borderRadius: getBorderRadius(isLargeScreen ? 20 : 16, deviceType),
                                padding: getSpacing(isLargeScreen ? 16 : (isPhone ? 12 : 10), deviceType),
                                marginBottom: getSpacing(isLargeScreen ? 20 : (isPhone ? 16 : 12), deviceType),
                                ...ApexTheme2025.shadows.md,
                            }}>
                                {/* Row unique: Avatar + Stats + Actions */}
                                <View style={{
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    gap: isLargeScreen ? 16 : 8,
                                }}>
                                    {/* Avatar + Name (compact) */}
                                    <View style={{ flexDirection: 'row', alignItems: 'center', flex: isLargeScreen ? 0 : 0 }}>
                                        <Image 
                                            source={require('../assets/explorer-mascot.png')}
                                            style={{
                                                width: getFontSize(isLargeScreen ? 60 : (isPhone ? 44 : 40), deviceType),
                                                height: getFontSize(isLargeScreen ? 60 : (isPhone ? 44 : 40), deviceType),
                                                resizeMode: 'contain',
                                                marginRight: isLargeScreen ? 12 : 8,
                                            }}
                                        />
                                        <View>
                                            <Text style={{
                                                fontSize: getFontSize(isLargeScreen ? 12 : (isPhone ? 10 : 9), deviceType),
                                                color: ApexTheme2025.colors.gray500,
                                            }}>
                                                {t('dashboard.greeting')}
                                            </Text>
                                            <Text style={{
                                                fontSize: getFontSize(isLargeScreen ? 18 : (isPhone ? 14 : 13), deviceType),
                                                fontWeight: '700',
                                                color: ApexTheme2025.colors.gray900,
                                            }} numberOfLines={1}>
                                                {userName}
                                            </Text>
                                        </View>
                                    </View>

                                    {/* Stats compactes */}
                                    <View style={{ flexDirection: 'row', gap: isLargeScreen ? 12 : 6, flex: 1, justifyContent: 'center' }}>
                                        {/* XP */}
                                        <View style={{
                                            backgroundColor: ApexTheme2025.colors.primary + '20',
                                            borderRadius: getBorderRadius(isLargeScreen ? 14 : 10, deviceType),
                                            paddingHorizontal: isLargeScreen ? 14 : 8,
                                            paddingVertical: isLargeScreen ? 8 : 4,
                                            alignItems: 'center',
                                        }}>
                                            <Text style={{
                                                fontSize: getFontSize(isLargeScreen ? 22 : (isPhone ? 16 : 14), deviceType),
                                                fontWeight: '800',
                                                color: ApexTheme2025.colors.primary,
                                            }}>
                                                {totalXP}
                                            </Text>
                                            <Text style={{
                                                fontSize: getFontSize(isLargeScreen ? 11 : 9, deviceType),
                                                color: ApexTheme2025.colors.gray600,
                                                fontWeight: '600',
                                            }}>
                                                XP
                                            </Text>
                                        </View>

                                        {/* Badges */}
                                <TouchableOpacity 
                                    onPress={async () => {
                                        if (user?.id) {
                                            await updateLastSeenTimestamp(user.id, 'badges');
                                            setUnseenBadgesCount(0);
                                        }
                                        navigation.navigate('Badges' as never);
                                    }}
                                            style={{
                                                backgroundColor: ApexTheme2025.colors.warning + '15',
                                                borderRadius: getBorderRadius(isLargeScreen ? 14 : 10, deviceType),
                                                paddingHorizontal: isLargeScreen ? 14 : 8,
                                                paddingVertical: isLargeScreen ? 8 : 4,
                                                alignItems: 'center',
                                                position: 'relative',
                                            }}
                                        >
                                            <Text style={{ fontSize: getFontSize(isLargeScreen ? 24 : (isPhone ? 18 : 16), deviceType) }}>
                                                🏆
                                            </Text>
                                    {unseenBadgesCount > 0 && (
                                                <View style={{
                                                    position: 'absolute',
                                                    top: -2,
                                                    right: -2,
                                                    backgroundColor: ApexTheme2025.colors.accent,
                                                    borderRadius: isLargeScreen ? 10 : 8,
                                                    minWidth: isLargeScreen ? 18 : 14,
                                                    height: isLargeScreen ? 18 : 14,
                                                    justifyContent: 'center',
                                                    alignItems: 'center',
                                                    paddingHorizontal: 3,
                                                }}>
                                                    <Text style={{
                                                        fontSize: isLargeScreen ? 10 : 8,
                                                        fontWeight: '700',
                                                        color: '#FFFFFF',
                                                    }}>
                                                        {unseenBadgesCount}
                                                    </Text>
                                        </View>
                                    )}
                                </TouchableOpacity>
                                
                                        {/* Streak */}
                                        {streak && streak.currentStreak > 0 && (
                                            <View style={{
                                                backgroundColor: ApexTheme2025.colors.accent + '15',
                                                borderRadius: getBorderRadius(isLargeScreen ? 14 : 10, deviceType),
                                                paddingHorizontal: isLargeScreen ? 14 : 8,
                                                paddingVertical: isLargeScreen ? 8 : 4,
                                                alignItems: 'center',
                                            }}>
                                                <Text style={{
                                                    fontSize: getFontSize(isLargeScreen ? 22 : (isPhone ? 16 : 14), deviceType),
                                                    fontWeight: '800',
                                                    color: ApexTheme2025.colors.accent,
                                                }}>
                                                    {streak.currentStreak}🔥
                                                </Text>
                                        </View>
                                    )}
                            </View>
                            
                                    {/* Actions (déco seulement) */}
                                    <View style={{ flexDirection: 'row', gap: isLargeScreen ? 8 : 4 }}>
                                <TouchableOpacity 
                                            onPress={logout}
                                            style={{
                                                width: isLargeScreen ? 42 : 32,
                                                height: isLargeScreen ? 42 : 32,
                                                borderRadius: isLargeScreen ? 21 : 16,
                                                backgroundColor: ApexTheme2025.colors.gray100,
                                                justifyContent: 'center',
                                                alignItems: 'center',
                                            }}
                                        >
                                            <View style={{
                                                width: isLargeScreen ? 8 : 6,
                                                height: isLargeScreen ? 8 : 6,
                                                borderRadius: isLargeScreen ? 4 : 3,
                                                backgroundColor: ApexTheme2025.colors.gray700,
                                            }} />
                                </TouchableOpacity>
                            </View>
                        </View>
                            </View>
                                
                            {/* MINI BANNIÈRE HALL OF FAME (avec bouton inviter si solo + compact) */}
                            <View style={{
                                backgroundColor: 'rgba(255, 215, 0, 0.15)',
                                borderRadius: getBorderRadius(isLargeScreen ? 16 : 12, deviceType),
                                padding: getSpacing(isLargeScreen ? 14 : (isPhone ? 10 : 8), deviceType),
                                marginBottom: getSpacing(isLargeScreen ? 20 : (isPhone ? 16 : 12), deviceType),
                                borderWidth: 1,
                                borderColor: 'rgba(255, 215, 0, 0.3)',
                                flexDirection: 'row',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                            }}>
                                <TouchableOpacity
                                    onPress={() => navigation.navigate('HallOfFame' as never)}
                                    activeOpacity={0.8}
                                    style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: isLargeScreen ? 12 : 8 }}
                                >
                                    <Text style={{ fontSize: isLargeScreen ? 32 : (isPhone ? 24 : 20) }}>👑</Text>
                                    <View style={{ flex: 1 }}>
                                        <Text style={{
                                            fontSize: getFontSize(isLargeScreen ? 16 : (isPhone ? 13 : 12), deviceType),
                                            fontWeight: '700',
                                            color: ApexTheme2025.colors.gray900,
                                        }}>
                                            Hall of Fame
                                        </Text>
                                        <Text style={{
                                            fontSize: getFontSize(isLargeScreen ? 13 : (isPhone ? 11 : 10), deviceType),
                                            color: ApexTheme2025.colors.gray600,
                                        }}>
                                            {totalXP} XP • Voir le classement
                                        </Text>
                                    </View>
                                    <Text style={{ fontSize: isLargeScreen ? 24 : 18, color: ApexTheme2025.colors.gray400 }}>›</Text>
                                </TouchableOpacity>
                                
                                {/* Bouton Inviter (mode compact) - apparaît avec spring animation */}
                                {isSoloExplorer && soloBannerCompact && (
                                    <Animated.View 
                                        style={{
                                            opacity: compactButtonOpacity,
                                            transform: [{ scale: compactButtonScale }],
                                        }}
                                    >
                                        <TouchableOpacity
                                            onPress={() => Alert.alert(
                                                t('dashboard.invite_mentor_title'),
                                                t('dashboard.invite_mentor_message', { username: userName, pin: userPin }),
                                                [{ text: "OK" }]
                                            )}
                                            style={{
                                                backgroundColor: ApexTheme2025.colors.primary + '15', // Bleu pastel transparent
                                                borderRadius: getBorderRadius(isLargeScreen ? 14 : 10, deviceType),
                                                paddingHorizontal: isLargeScreen ? 14 : 10,
                                                paddingVertical: isLargeScreen ? 8 : 5,
                                                marginLeft: isLargeScreen ? 12 : 8,
                                            }}
                                        >
                                            <Text style={{
                                                fontSize: getFontSize(isLargeScreen ? 13 : 11, deviceType),
                                                fontWeight: '700',
                                                color: ApexTheme2025.colors.primary, // Bleu vif pour le texte
                                            }}>
                                                🤝 Inviter
                                            </Text>
                                        </TouchableOpacity>
                                    </Animated.View>
                                )}
                    </View>
                    </>
                            )}
                    
                    {/* Mascotte temporaire qui apparaît/disparaît - NOTRE MASCOTTE EXPLORER */}
                    {showMascot && (
                        <Animatable.View 
                            animation={mascotAnimation}
                            duration={500}
                            style={styles.mascotTemporary}
                        >
                            <View style={{
                                backgroundColor: 'white',
                                borderRadius: 20,
                                padding: 16,
                                ...PremiumTheme.shadows.small,
                                maxWidth: 280,
                            }}>
                                <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
                                    <Image 
                                        source={require('../assets/explorer-mascot.png')}
                                        style={{ 
                                            width: 50, 
                                            height: 50,
                                            marginRight: 12,
                                        }}
                                        resizeMode="contain"
                                    />
                                    <Text style={{ 
                                        fontSize: 14, 
                                        fontWeight: '600',
                                        color: ApexTheme2025.colors.gray900,
                                        flex: 1,
                                    }}>
                                        {mascotMessage.message}
                                    </Text>
                                </View>
                            </View>
                        </Animatable.View>
                    )}
                    
                    {/* TITRE PRINCIPAL - UNIQUEMENT IPAD */}
                    {isLargeScreen && (
                        <View style={{
                            marginBottom: 28,
                            paddingBottom: 20,
                            borderBottomWidth: 1,
                            borderBottomColor: ApexTheme2025.colors.gray200,
                        }}>
                            <Text style={{
                                fontSize: 36,
                                fontWeight: '800',
                                color: ApexTheme2025.colors.gray900,
                                marginBottom: 6,
                                letterSpacing: -0.5,
                            }}>
                                {t('mentor.dashboard')}
                            </Text>
                            <Text style={{
                                fontSize: 17,
                                color: ApexTheme2025.colors.gray600,
                                fontWeight: '500',
                                letterSpacing: 0.2,
                            }}>
                                {t('dashboard.welcome_message') || 'Bienvenue dans ton espace d\'apprentissage'}
                            </Text>
                        </View>
                    )}
                    
                    {/* Banner "Inviter un mentor" pour explorateurs solo - Morphing fluide */}
                    {isSoloExplorer && showSoloBanner && (
                        <Animated.View 
                            style={[
                                styles.inviteMentorBanner,
                                {
                                    width: soloBannerWidth.interpolate({
                                        inputRange: [0, 1],
                                        outputRange: ['0%', '100%'],
                                    }),
                                    height: soloBannerHeight,
                                    opacity: soloBannerOpacity,
                                    transform: [{ translateX: soloBannerTranslateX }],
                                    overflow: 'hidden', // Important pour le morphing
                                },
                            ]}
                        >
                            <View style={styles.inviteBannerContent}>
                                <View style={styles.inviteBannerLeft}>
                                    <Text style={styles.inviteBannerEmoji}>🤝</Text>
                                    <View>
                                        <Text style={styles.inviteBannerTitle}>{t('dashboard.solo_mode_title')}</Text>
                                        <Text style={styles.inviteBannerSubtitle}>{t('dashboard.solo_mode_subtitle')}</Text>
                                    </View>
                                </View>
                                <TouchableOpacity 
                                    style={styles.inviteButton}
                                    onPress={() => Alert.alert(
                                        t('dashboard.invite_mentor_title'),
                                        t('dashboard.invite_mentor_message', { username: userName, pin: userPin }),
                                        [{ text: "OK" }]
                                    )}
                                >
                                    <Text style={styles.inviteButtonText}>{t('dashboard.learn_more')}</Text>
                                </TouchableOpacity>
                            </View>
                        </Animated.View>
                    )}

                    {/* SECTION SPEED DRILLS ET DAILY CHALLENGE - MOBILE SEULEMENT */}
                    {!isLargeScreen && (
                    <Animatable.View animation="fadeIn" delay={300} style={styles.challengesContainer}>
                        {/* Speed Drill */}
                        <TouchableOpacity 
                            style={styles.challengeButton} 
                            onPress={handleGoToSpeedDrills}
                            activeOpacity={0.9}
                        >
                            <LinearGradient
                                colors={PremiumTheme.gradients.speedDrill.colors}
                                start={PremiumTheme.gradients.speedDrill.start}
                                end={PremiumTheme.gradients.speedDrill.end}
                                style={styles.challengeGradient}
                            >
                                <Text style={styles.challengeButtonText}>Speed Challenges</Text>
                            </LinearGradient>
                        </TouchableOpacity>

                        {/* Daily Challenge */}
                        <TouchableOpacity 
                            style={styles.challengeButton} 
                            onPress={() => navigation.navigate('DailyChallenge')}
                            activeOpacity={0.9}
                        >
                            <LinearGradient
                                colors={['#F59E0B', '#EF4444']}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 1 }}
                                style={styles.challengeGradient}
                            >
                                <Text style={styles.challengeButtonText}>{t('daily_challenge.title')}</Text>
                                <Text style={styles.challengeStats}>
                                    {t('daily_challenge.new_challenge')}
                                </Text>
                            </LinearGradient>
                        </TouchableOpacity>
                    </Animatable.View>
                    )}

                    {/* BADGE RAPPEL DÉFI QUOTIDIEN - IPAD SEULEMENT */}
                    {isLargeScreen && (
                        <TouchableOpacity
                            onPress={() => navigation.navigate('DailyChallenge')}
                            activeOpacity={0.8}
                            style={{
                                backgroundColor: '#FFFFFF',
                                borderRadius: 16,
                                padding: 18,
                                marginBottom: 24,
                                flexDirection: 'row',
                                alignItems: 'center',
                                gap: 14,
                                borderWidth: 1,
                                borderColor: 'rgba(239, 68, 68, 0.2)',
                                shadowColor: '#EF4444',
                                shadowOffset: { width: 0, height: 2 },
                                shadowOpacity: 0.12,
                                shadowRadius: 8,
                                elevation: 3,
                            }}
                        >
                            <View style={{
                                width: 52,
                                height: 52,
                                borderRadius: 26,
                                backgroundColor: 'rgba(239, 68, 68, 0.12)',
                                justifyContent: 'center',
                                alignItems: 'center',
                            }}>
                                <Text style={{ fontSize: 28 }}>🎯</Text>
                            </View>
                            <View style={{ flex: 1 }}>
                                <Text style={{
                                    fontSize: 17,
                                    fontWeight: '700',
                                    color: ApexTheme2025.colors.gray900,
                                    marginBottom: 3,
                                    letterSpacing: -0.2,
                                }}>
                                    {t('daily_challenge.title')} disponible !
                                </Text>
                                <Text style={{
                                    fontSize: 14,
                                    color: ApexTheme2025.colors.gray600,
                                    fontWeight: '500',
                                    letterSpacing: 0.1,
                                }}>
                                    Ton défi quotidien t'attend 🚀
                                </Text>
                            </View>
                            <View style={{
                                backgroundColor: '#EF4444',
                                borderRadius: 12,
                                paddingHorizontal: 18,
                                paddingVertical: 10,
                                shadowColor: '#EF4444',
                                shadowOffset: { width: 0, height: 2 },
                                shadowOpacity: 0.3,
                                shadowRadius: 4,
                                elevation: 2,
                            }}>
                                <Text style={{
                                    fontSize: 14,
                                    fontWeight: '700',
                                    color: '#FFFFFF',
                                    letterSpacing: 0.3,
                                }}>
                                    Jouer
                                </Text>
                            </View>
                        </TouchableOpacity>
                    )}

                    {/* Section Modules - Simple et claire */}
                    <View style={{ 
                        marginTop: isLargeScreen ? 28 : 16,
                        marginBottom: isLargeScreen ? 28 : 16,
                    }}>
                        <Text style={{ 
                            fontSize: isLargeScreen ? 28 : 18, 
                            fontWeight: '800', 
                            color: ApexTheme2025.colors.gray900,
                            marginBottom: isLargeScreen ? 10 : 8,
                            letterSpacing: isLargeScreen ? -0.4 : 0,
                        }}>
                            🚀 {t('global.continue')}
                        </Text>
                        <Text style={{ 
                            fontSize: isLargeScreen ? 17 : 13, 
                            color: isLargeScreen ? ApexTheme2025.colors.gray700 : ApexTheme2025.colors.gray600,
                            fontWeight: isLargeScreen ? '600' : '500',
                            letterSpacing: 0.2,
                        }}>
                                {modules.filter(m => m.completionRate === 1).length} {modules.filter(m => m.completionRate === 1).length > 1 ? t('dashboard.completed_plural') : t('dashboard.completed')} • {modules.filter(m => m.isUnlocked && m.completionRate < 1).length} {t('dashboard.in_progress')}
                            </Text>
                    </View>
                    
                    {/* Affichage des modules par blocs thématiques avec SÉPARATEURS VISUELS */}
                    {MODULE_BLOCKS.map((block, blockIndex) => {
                        // Filtrer les modules de ce bloc
                        const blockModules = modules.filter(m => block.moduleIds.includes(m.id));
                        if (blockModules.length === 0) return null;
                        
                        // Compter les modules complétés
                        const completedInBlock = blockModules.filter(m => 
                            m.defis.every(d => d.status === 'completed')
                        ).length;
                        
                        // Index global pour l'animation
                        let globalIndex = 0;
                        for (let i = 0; i < blockIndex; i++) {
                            globalIndex += modules.filter(m => MODULE_BLOCKS[i].moduleIds.includes(m.id)).length;
                        }
                        
                        return (
                            <View key={block.id} style={styles.blockSection}>
                                {/* Séparateur visuel du bloc */}
                                <BlockSeparator 
                                    block={block} 
                                    moduleCount={blockModules.length}
                                    completedCount={completedInBlock}
                                    t={t}
                                />
                                
                                {/* Tous les modules du bloc (toujours visibles) */}
                                <View style={styles.moduleGrid}>
                                    {blockModules.map((module, localIndex) => {
                                        const moduleGlobalIndex = globalIndex + localIndex;
                                        return (
                                            <ModuleItem 
                                                key={module.id} 
                                                module={module} 
                                                navigation={navigation} 
                                                t={t}
                                                index={moduleGlobalIndex}
                                                isLargeScreen={isLargeScreen}
                                            />
                                        );
                                    })}
                                </View>
                            </View>
                        );
                    })}

                    {/* INTÉGRATION DES BADGES (EN BAS) */}
                    <BadgeList badges={badges} />
                </View>
            </ScrollView>
            
            {/* NOUVEAU: Modal de Badge Débloqué */}
            {unlockedBadge && (
                <BadgeUnlockModal
                    visible={!!unlockedBadge}
                    badge={unlockedBadge}
                    onClose={handleBadgeModalClose}
                />
            )}
                        </View>
                    </View>
        </SafeAreaView>
        </LinearGradient>
        </View>
    );
};

// Fonction helper pour les emojis d'opération
const getOperationEmoji = (operation: string): string => {
    const emojiMap: Record<string, string> = {
        'Multiplication': '✖️',
        'Division': '➗',
        'Addition': '➕',
        'Subtraction': '➖',
    };
    return emojiMap[operation] || '🔢';
};

// Styles principaux PREMIUM (Desktop-First)
const styles = StyleSheet.create({
    safeArea: { 
        flex: 1, 
        backgroundColor: '#F9FAFB',
    },
    loadingContainer: { 
        flex: 1, 
        justifyContent: 'center', 
        alignItems: 'center', 
        backgroundColor: '#F9FAFB',
    },
    loadingText: { 
        marginTop: 10, 
        fontSize: PremiumTheme.typography.fontSize.base, 
        color: PremiumTheme.colors.gray,
    },
    scrollContent: {
        paddingHorizontal: (width >= 768) ? 30 : (isWeb ? 40 : 20), // Padding réduit sur iPad
        paddingTop: isWeb ? 40 : 8,
        paddingBottom: isWeb ? 40 : 20,
        alignItems: 'center',
    },
    container: {
        width: (width >= 768) ? '100%' : (isWeb ? Math.min(width * 0.9, 1400) : '100%'), // Pleine largeur sur iPad
        padding: 0,
        marginTop: -8,
    },
    // Header CUSTOM complet
    customHeader: {
        backgroundColor: '#fff',
        paddingTop: PremiumTheme.spacing.md,
        paddingBottom: PremiumTheme.spacing.md,
        paddingHorizontal: PremiumTheme.spacing.sm,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(0,0,0,0.05)',
        gap: PremiumTheme.spacing.sm,
        marginBottom: PremiumTheme.spacing.lg,
    },
    headerTop: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        minHeight: 36,
    },
    headerBottom: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    headerBottomRight: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    headerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        flex: 1,
        flexShrink: 1,
        overflow: 'hidden',
    },
    headerTopRight: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    headerSeparator: {
        fontSize: PremiumTheme.typography.fontSize.sm,
        color: PremiumTheme.colors.gray,
        opacity: 0.5,
    },
    headerIconButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: 'rgba(0, 0, 0, 0.05)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    headerIcon: {
        fontSize: 18,
    },
    inlineStreak: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFA500',
        paddingHorizontal: PremiumTheme.spacing.sm,
        paddingVertical: 4,
        borderRadius: PremiumTheme.borderRadius.medium,
        gap: 4,
    },
    streakEmoji: {
        fontSize: 14,
    },
    streakText: {
        fontSize: PremiumTheme.typography.fontSize.xs,
        fontWeight: PremiumTheme.typography.fontWeight.bold,
        color: PremiumTheme.colors.white,
    },
    mascotTemporary: {
        marginTop: PremiumTheme.spacing.xs,
        marginBottom: PremiumTheme.spacing.sm,
    },
    // Banner Inviter un Mentor (Mode Solo)
    inviteMentorBanner: {
        marginTop: PremiumTheme.spacing.sm,
        marginBottom: PremiumTheme.spacing.lg,
    },
    // OPTION HYBRIDE : Mini boutons circulaires dans le header
    miniCircularButtons: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    miniCircularButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: 'rgba(0, 0, 0, 0.05)',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
    },
    miniCircularIcon: {
        fontSize: 18,
    },
    miniCircularBadge: {
        position: 'absolute',
        top: -3,
        right: -3,
        backgroundColor: '#EF4444',
        borderRadius: 8,
        minWidth: 16,
        height: 16,
        paddingHorizontal: 3,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1.5,
        borderColor: '#fff',
    },
    miniCircularBadgeText: {
        color: '#fff',
        fontSize: 9,
        fontWeight: PremiumTheme.typography.fontWeight.bold,
    },
    inviteBannerContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#EBF5FF',
        borderLeftWidth: 4,
        borderLeftColor: '#3B82F6',
        borderRadius: PremiumTheme.borderRadius.medium,
        padding: PremiumTheme.spacing.md,
        ...(isWeb 
            ? { boxShadow: '0 2px 4px rgba(0, 0, 0, 0.05)' }
            : {
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.05,
                shadowRadius: 4,
                elevation: 2,
            }
        ),
    },
    inviteBannerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: PremiumTheme.spacing.sm,
        flex: 1,
    },
    inviteBannerEmoji: {
        fontSize: 28,
    },
    inviteBannerTitle: {
        fontSize: PremiumTheme.typography.fontSize.sm,
        fontWeight: PremiumTheme.typography.fontWeight.bold,
        color: '#1E40AF',
        marginBottom: 2,
    },
    inviteBannerSubtitle: {
        fontSize: PremiumTheme.typography.fontSize.xs,
        color: '#3B82F6',
    },
    inviteButton: {
        backgroundColor: '#3B82F6',
        paddingHorizontal: PremiumTheme.spacing.md,
        paddingVertical: PremiumTheme.spacing.sm,
        borderRadius: PremiumTheme.borderRadius.medium,
    },
    inviteButtonText: {
        fontSize: PremiumTheme.typography.fontSize.xs,
        fontWeight: PremiumTheme.typography.fontWeight.bold,
        color: PremiumTheme.colors.white,
    },
    greetingText: {
        fontSize: PremiumTheme.typography.fontSize.base,
        fontWeight: PremiumTheme.typography.fontWeight.semibold,
        color: PremiumTheme.colors.gray,
    },
    xpBadge: {
        flexDirection: 'row',
        alignItems: 'baseline',
        backgroundColor: PremiumTheme.colors.lightGray,
        paddingHorizontal: PremiumTheme.spacing.sm,
        paddingVertical: 4,
        borderRadius: PremiumTheme.borderRadius.medium,
        borderWidth: 1,
        borderColor: 'rgba(0, 0, 0, 0.06)',
    },
    xpValue: {
        fontSize: PremiumTheme.typography.fontSize.base,
        fontWeight: PremiumTheme.typography.fontWeight.bold,
        color: PremiumTheme.colors.orange,
        marginRight: 4,
    },
    xpLabel: {
        fontSize: PremiumTheme.typography.fontSize.xs,
        color: PremiumTheme.colors.gray,
        fontWeight: PremiumTheme.typography.fontWeight.medium,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: PremiumTheme.spacing.lg,
    },
    sectionTitle: {
        fontSize: isWeb ? PremiumTheme.typography.fontSize.xxl : PremiumTheme.typography.fontSize.xl,
        fontWeight: PremiumTheme.typography.fontWeight.bold,
        color: PremiumTheme.colors.darkGray,
    },
    sectionSubtitle: {
        fontSize: PremiumTheme.typography.fontSize.xs,
        color: PremiumTheme.colors.gray,
        marginTop: 2,
    },
    modulesCountSmall: {
        fontSize: PremiumTheme.typography.fontSize.sm,
        fontWeight: PremiumTheme.typography.fontWeight.semibold,
        color: PremiumTheme.colors.gray,
    },
    
    // Styles pour les blocs thématiques
    blockSection: {
        marginBottom: 0, // Aucun espace - séparateur collé au dernier module
    },
    
    // Séparateur de bloc (fond coloré + bordure top)
    blockSeparator: {
        marginTop: 0,
        marginBottom: (width >= 768) ? PremiumTheme.spacing.lg : PremiumTheme.spacing.md,
        marginHorizontal: (isWeb || width >= 768) ? -PremiumTheme.spacing.xl : (isWeb ? -PremiumTheme.spacing.lg : -PremiumTheme.spacing.md),
        paddingHorizontal: (isWeb || width >= 768) ? PremiumTheme.spacing.xl : (isWeb ? PremiumTheme.spacing.lg : PremiumTheme.spacing.md),
        paddingVertical: (width >= 768) ? 10 : 6, // Un peu plus épais sur iPad
        borderRadius: 0, // Supprimé pour coller parfaitement
        borderTopWidth: (width >= 768) ? 3 : 2, // Bordure plus épaisse sur iPad
        backgroundColor: '#D1D5DB', // Gris bien marqué
        borderTopColor: '#9CA3AF', // Gris plus foncé pour contraste
    },
    separatorContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    separatorLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: PremiumTheme.spacing.sm,
        flex: 1,
    },
    separatorIcon: {
        fontSize: (width >= 768) ? 32 : (isWeb ? 26 : 24),
    },
    separatorTitle: {
        fontSize: (width >= 768) ? PremiumTheme.typography.fontSize.xl : (isWeb ? PremiumTheme.typography.fontSize.lg : PremiumTheme.typography.fontSize.md),
        fontWeight: PremiumTheme.typography.fontWeight.bold,
        color: PremiumTheme.colors.darkGray,
    },
    freeText: {
        fontSize: PremiumTheme.typography.fontSize.xs,
        fontWeight: PremiumTheme.typography.fontWeight.medium,
        color: '#10B981',
        marginLeft: PremiumTheme.spacing.xs,
    },
    separatorRight: {
        marginLeft: PremiumTheme.spacing.sm,
    },
    separatorCount: {
        fontSize: PremiumTheme.typography.fontSize.sm,
        fontWeight: PremiumTheme.typography.fontWeight.semibold,
        color: PremiumTheme.colors.gray,
    },
    separatorCompleted: {
        fontSize: PremiumTheme.typography.fontSize.sm,
        fontWeight: PremiumTheme.typography.fontWeight.semibold,
        color: '#10B981',
    },
    
    // Anciens styles (nettoyage)
    blockHeader: {
        backgroundColor: '#FFFFFF',
        borderRadius: PremiumTheme.borderRadius.large,
        padding: isWeb ? PremiumTheme.spacing.lg : PremiumTheme.spacing.md,
        ...(isWeb 
            ? { boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)' }
            : {
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.1,
                shadowRadius: 12,
                elevation: 4,
            }
        ),
    },
    blockTitleRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    blockTitleLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    blockTitleContent: {
        flex: 1,
    },
    blockIcon: {
        fontSize: isWeb ? 40 : 36,
        marginRight: PremiumTheme.spacing.md,
    },
    blockTitleWithBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: PremiumTheme.spacing.sm,
        marginBottom: 4,
    },
    blockTitle: {
        fontSize: isWeb ? PremiumTheme.typography.fontSize.xxl : PremiumTheme.typography.fontSize.xl,
        fontWeight: PremiumTheme.typography.fontWeight.bold,
        color: PremiumTheme.colors.darkGray,
    },
    freeBadge: {
        backgroundColor: '#10B981',
        paddingHorizontal: PremiumTheme.spacing.sm,
        paddingVertical: 4,
        borderRadius: PremiumTheme.borderRadius.small,
    },
    freeBadgeText: {
        fontSize: PremiumTheme.typography.fontSize.xs,
        fontWeight: PremiumTheme.typography.fontWeight.bold,
        color: PremiumTheme.colors.white,
        letterSpacing: 0.5,
    },
    blockModuleCount: {
        fontSize: PremiumTheme.typography.fontSize.xs,
        color: PremiumTheme.colors.gray,
    },
    blockRightSection: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: PremiumTheme.spacing.sm,
    },
    blockCompletedBadge: {
        fontSize: 32,
        fontWeight: PremiumTheme.typography.fontWeight.bold,
        color: '#10B981',
    },
    progressBadge: {
        backgroundColor: PremiumTheme.colors.lightGray,
        paddingHorizontal: PremiumTheme.spacing.md,
        paddingVertical: PremiumTheme.spacing.xs,
        borderRadius: PremiumTheme.borderRadius.medium,
    },
    progressBadgeText: {
        fontSize: PremiumTheme.typography.fontSize.sm,
        fontWeight: PremiumTheme.typography.fontWeight.semibold,
        color: PremiumTheme.colors.primary,
    },
    expandIcon: {
        fontSize: PremiumTheme.typography.fontSize.lg,
        color: PremiumTheme.colors.gray,
        marginLeft: PremiumTheme.spacing.xs,
    },
    blockDescription: {
        fontSize: isWeb ? PremiumTheme.typography.fontSize.sm : PremiumTheme.typography.fontSize.xs,
        color: PremiumTheme.colors.gray,
        lineHeight: isWeb ? 22 : 20,
        marginTop: PremiumTheme.spacing.xs,
    },
    blockDescriptionExpanded: {
        fontSize: isWeb ? PremiumTheme.typography.fontSize.sm : PremiumTheme.typography.fontSize.xs,
        color: PremiumTheme.colors.gray,
        lineHeight: isWeb ? 20 : 18,
        marginBottom: PremiumTheme.spacing.md,
        paddingHorizontal: PremiumTheme.spacing.md,
        fontStyle: 'italic',
    },
    expandedContent: {
        marginTop: PremiumTheme.spacing.md,
        paddingTop: PremiumTheme.spacing.md,
        borderTopWidth: 1,
        borderTopColor: '#E5E7EB',
    },
    
    moduleGrid: {
        flexDirection: (isWeb || width >= 768) ? 'row' : 'column',
        flexWrap: 'wrap',
        justifyContent: 'flex-start',
        marginBottom: PremiumTheme.spacing.xl,
        gap: (isWeb || width >= 768) ? 12 : PremiumTheme.spacing.sm,
    },
    moduleCard: {
        width: (isWeb && width >= 1024) 
            ? (1400 - 80) / 3.2
            : (width >= 768 
                ? ((width - 60 - 240 - 12) / 2) // iPad : (largeur totale - padding - sidebar - gap) / 2
                : '100%'
            ),
        backgroundColor: PremiumTheme.colors.white,
        borderRadius: (width >= 768) ? PremiumTheme.borderRadius.large : PremiumTheme.borderRadius.xlarge,
        marginBottom: (width >= 768) ? PremiumTheme.spacing.md : PremiumTheme.spacing.xs,
        borderWidth: (width >= 768) ? 0 : 1,
        borderColor: 'rgba(0, 0, 0, 0.12)',
        // Ombres PREMIUM : douces et subtiles sur iPad
        ...((width >= 768)
            ? {
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 3 },
                shadowOpacity: 0.1,
                shadowRadius: 12,
                elevation: 4,
            }
            : (isWeb 
                ? { boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)' }
                : {
                    shadowColor: '#000',
                    shadowOffset: { width: 0, height: 4 },
                    shadowOpacity: 0.25,
                    shadowRadius: 12,
                    elevation: 8,
                }
            )
        ),
    },
    moduleCardHovered: {
        transform: [{ scale: 1.02 }],
        ...(isWeb 
            ? { boxShadow: '0 12px 24px rgba(0, 0, 0, 0.2)' }
            : {
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 12 },
                shadowOpacity: 0.2,
                shadowRadius: 24,
                elevation: 12,
            }
        ),
    },
    lockedCard: {
        opacity: 0.6,
    },
    gradientHeader: {
        padding: PremiumTheme.spacing.md,
        paddingVertical: PremiumTheme.spacing.lg,
        borderTopLeftRadius: (width >= 768) ? PremiumTheme.borderRadius.large : PremiumTheme.borderRadius.xlarge,
        borderTopRightRadius: (width >= 768) ? PremiumTheme.borderRadius.large : PremiumTheme.borderRadius.xlarge,
        overflow: 'hidden', // Clip les coins du gradient
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    moduleId: {
        fontSize: PremiumTheme.typography.fontSize.lg,
        fontWeight: PremiumTheme.typography.fontWeight.extrabold,
        color: PremiumTheme.colors.white,
    },
    statusEmoji: {
        fontSize: PremiumTheme.typography.fontSize.xl,
    },
    cardContent: {
        padding: PremiumTheme.spacing.md,
    },
    cardTitle: {
        fontSize: PremiumTheme.typography.fontSize.lg,
        fontWeight: PremiumTheme.typography.fontWeight.bold,
        color: PremiumTheme.colors.darkGray,
        marginBottom: PremiumTheme.spacing.xs,
    },
    cardDescription: {
        fontSize: PremiumTheme.typography.fontSize.sm,
        color: PremiumTheme.colors.gray,
        marginBottom: PremiumTheme.spacing.sm,
        lineHeight: 18,
    },
    moduleFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderTopWidth: (width >= 768) ? 0 : 1, // Pas de bordure sur iPad
        borderTopColor: PremiumTheme.colors.lightGray,
        paddingTop: (width >= 768) ? 0 : PremiumTheme.spacing.sm,
        marginTop: PremiumTheme.spacing.sm,
        flexWrap: 'wrap',
    },
    footerText: {
        fontSize: PremiumTheme.typography.fontSize.xs,
        color: PremiumTheme.colors.gray,
    },
    ctaText: {
        fontSize: PremiumTheme.typography.fontSize.xs,
        color: PremiumTheme.colors.primary,
        fontWeight: PremiumTheme.typography.fontWeight.semibold,
    },
    challengesContainer: {
        marginBottom: PremiumTheme.spacing.lg,
        flexDirection: 'row',
        gap: (width >= 768) ? PremiumTheme.spacing.lg : PremiumTheme.spacing.md,
        justifyContent: 'space-between',
    },
    challengeButton: {
        flex: 1,
        minWidth: 0,
        maxWidth: '48%',
        borderRadius: (width >= 768) ? PremiumTheme.borderRadius.xlarge : PremiumTheme.borderRadius.large,
        overflow: 'hidden',
        // Ombres cross-platform
        ...(isWeb 
            ? { boxShadow: '0 4px 12px rgba(0, 0, 0, 0.12)' }
            : {
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.12,
                shadowRadius: 12,
                elevation: 6,
            }
        ),
    },
    challengeGradient: {
        paddingVertical: (width >= 768) ? PremiumTheme.spacing.xl + 8 : PremiumTheme.spacing.lg,
        paddingHorizontal: (width >= 768) ? PremiumTheme.spacing.lg : PremiumTheme.spacing.md,
        alignItems: 'center',
        justifyContent: 'center',
        height: (width >= 768) ? 120 : 100,
    },
    challengeIcon: {
        fontSize: 32,
        marginBottom: 4,
        textAlign: 'center',
    },
    challengeButtonText: {
        fontSize: isWeb ? PremiumTheme.typography.fontSize.lg : PremiumTheme.typography.fontSize.md,
        fontWeight: PremiumTheme.typography.fontWeight.bold,
        color: PremiumTheme.colors.white,
        textAlign: 'center',
    },
    challengeStats: {
        fontSize: isWeb ? PremiumTheme.typography.fontSize.sm : PremiumTheme.typography.fontSize.xs,
        fontWeight: PremiumTheme.typography.fontWeight.medium,
        color: PremiumTheme.colors.white,
        marginTop: PremiumTheme.spacing.xs,
        opacity: 0.95,
    },
    toggleDetailsButton: {
        backgroundColor: '#FEF3C7',
        paddingVertical: 10,
        paddingHorizontal: 15,
        borderRadius: 8,
        alignItems: 'center',
        marginBottom: 10,
    },
    toggleDetailsText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#F59E0B',
    },
    speedDrillDetailsContainer: {
        backgroundColor: '#FFFBEB',
        padding: 15,
        borderRadius: 8,
        borderLeftWidth: 4,
        borderLeftColor: '#F59E0B',
    },
    detailsHeader: {
        fontSize: 14,
        fontWeight: '700',
        color: '#92400E',
        marginBottom: 10,
    },
    detailRow: {
        marginBottom: 8,
        paddingLeft: 10,
        borderLeftWidth: 2,
        borderLeftColor: '#FCD34D',
    },
    detailLabel: {
        fontSize: 13,
        color: '#78350F',
        fontWeight: '600',
        marginBottom: 2,
    },
    detailValue: {
        fontSize: 12,
        color: '#92400E',
    }
});

export default ExplorerDashboardScreen;
