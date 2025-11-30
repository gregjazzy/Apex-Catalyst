import React, { useState, useEffect, useCallback, useRef } from 'react';
import { View, Text, StyleSheet, Platform, Dimensions, ScrollView, TouchableOpacity, ActivityIndicator, Alert, Image, Animated, LayoutAnimation, UIManager, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';
import * as Animatable from 'react-native-animatable';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../hooks/useAuth';
import { useResponsive } from '../hooks/useResponsive';
import { ApexTheme2025 } from '../config/premiumTheme2025';
import { getSpacing, getFontSize, getBorderRadius } from '../config/responsive';
import { fetchModulesWithProgress, Module, calculateBadges, Badge, ExplorerProgressItem, fetchSpeedDrillStats, SpeedDrillStats, calculateAdvancedBadges, EarnedBadge, getUserStreak, UserStreak, updateUserStreak, getExplorerProfile, markBadgeAsDisplayed, MODULE_BLOCKS, ModuleBlock, getUnseenBadgesCount, getUnseenSpeedDrillCount, updateLastSeenTimestamp, isDailyChallengeNew, markDailyChallengeAsSeen } from '../services/dataService';
import { hasCheckedToday } from '../services/dailyChallengeService'; 
import ProgressBar from '../components/ProgressBar';
import BadgeList from '../components/BadgeList';
import XPCounter from '../components/XPCounter';
import StreakDisplay from '../components/StreakDisplay';
import BadgeUnlockModal from '../components/BadgeUnlockModal';
import { useBadgeUnlock } from '../hooks/useBadgeUnlock';
import { getMascotMessageForContext, getMascotMessageForXP } from '../utils/mascotMessages';
import PremiumTheme from '../config/premiumTheme';
import { CollapsibleSidebar } from '../components/CollapsibleSidebar';
import { Check, Rocket, Trophy, Crown, Zap, Target, Flame, Award, Brain } from 'lucide-react-native';
import { supabase } from '../config/supabase';

const { width } = Dimensions.get('window');
const isWeb = Platform.OS === 'web';
const MAX_WIDTH = 900;

// Composant pour le séparateur de bloc thématique (GRIS NEUTRE pour app premium)
const BlockSeparator: React.FC<{
    block: ModuleBlock;
    moduleCount: number;
    completedCount: number;
    t: any;
    isIPadLandscape?: boolean;
    isIPadPortrait?: boolean;
}> = ({ block, moduleCount, completedCount, t, isIPadLandscape = false, isIPadPortrait = false }) => {
    const blockTitle = t(block.titleKey);
    
    // Map des icônes Lucide
    const getIcon = (iconName: string) => {
        const iconMap: Record<string, any> = {
            'Rocket': Rocket,
            'Brain': Brain,
            'Crown': Crown,
            'Target': Target,
            'Zap': Zap,
            'Trophy': Trophy,
        };
        return iconMap[iconName] || Rocket;
    };
    
    const IconComponent = getIcon(block.icon);
    
    // Version iPad Paysage Premium
    if (isIPadLandscape) {
        return (
            <View style={{
                marginTop: 8,
                marginBottom: 20,
                paddingVertical: 16,
                paddingHorizontal: 20,
                backgroundColor: '#FFFFFF',
                borderRadius: 18,
                borderWidth: 1,
                borderColor: '#E2E8F0',
                shadowColor: '#64748B',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.06,
                shadowRadius: 8,
                elevation: 2,
            }}>
                <View style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14, flex: 1 }}>
                        <View style={{
                            width: 48,
                            height: 48,
                            borderRadius: 14,
                            backgroundColor: block.color + '15',
                            borderWidth: 2,
                            borderColor: block.color + '30',
                            justifyContent: 'center',
                            alignItems: 'center',
                        }}>
                            <IconComponent size={24} color={block.color} strokeWidth={2.5} />
                        </View>
                        <Text style={{
                            fontSize: 18,
                            fontFamily: 'PlusJakartaSans_700Bold',
                            color: '#1F2937',
                        }}>{blockTitle}</Text>
                    </View>
                    
                    {/* Badge de progression */}
                    <View style={{
                        backgroundColor: completedCount === moduleCount ? '#F0FDF4' : '#F8FAFC',
                        paddingHorizontal: 14,
                        paddingVertical: 8,
                        borderRadius: 10,
                        borderWidth: 1,
                        borderColor: completedCount === moduleCount ? '#BBF7D0' : '#E2E8F0',
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 6,
                    }}>
                        {completedCount === moduleCount && (
                            <Check size={16} color="#16A34A" strokeWidth={3} />
                        )}
                        <Text style={{
                            fontSize: 15,
                            fontFamily: 'PlusJakartaSans_700Bold',
                            color: completedCount === moduleCount ? '#16A34A' : '#64748B',
                        }}>{completedCount}/{moduleCount}</Text>
                    </View>
                </View>
            </View>
        );
    }
    
    // Version iPad Portrait - design intermédiaire (plus grand que mobile, cohérent avec paysage)
    if (isIPadPortrait) {
        return (
            <View style={{
                marginTop: 8,
                marginBottom: 20,
                paddingVertical: 18,
                paddingHorizontal: 22,
                backgroundColor: '#FFFFFF',
                borderRadius: 18,
                borderWidth: 1,
                borderColor: '#E2E8F0',
                shadowColor: '#64748B',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.06,
                shadowRadius: 8,
                elevation: 2,
            }}>
                <View style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14, flex: 1 }}>
                        <View style={{
                            width: 44,
                            height: 44,
                            borderRadius: 12,
                            backgroundColor: block.color + '15',
                            borderWidth: 2,
                            borderColor: block.color + '30',
                            justifyContent: 'center',
                            alignItems: 'center',
                        }}>
                            <IconComponent size={22} color={block.color} strokeWidth={2.5} />
                        </View>
                        <Text style={{
                            fontSize: 18,
                            fontFamily: 'PlusJakartaSans_700Bold',
                            color: '#1F2937',
                        }}>{blockTitle}</Text>
                    </View>
                    
                    {/* Badge de progression */}
                    <View style={{
                        backgroundColor: completedCount === moduleCount ? '#F0FDF4' : '#F8FAFC',
                        paddingHorizontal: 14,
                        paddingVertical: 8,
                        borderRadius: 10,
                        borderWidth: 1,
                        borderColor: completedCount === moduleCount ? '#BBF7D0' : '#E2E8F0',
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 6,
                    }}>
                        {completedCount === moduleCount && (
                            <Check size={16} color="#16A34A" strokeWidth={3} />
                        )}
                        <Text style={{
                            fontSize: 15,
                            fontFamily: 'PlusJakartaSans_700Bold',
                            color: completedCount === moduleCount ? '#16A34A' : '#64748B',
                        }}>{completedCount}/{moduleCount}</Text>
                    </View>
                </View>
            </View>
        );
    }
    
    // Version originale (mobile - iPhone/Android)
    return (
        <View style={styles.blockSeparator}>
            <View style={styles.separatorContent}>
                <View style={styles.separatorLeft}>
                    <View style={{
                        width: 36,
                        height: 36,
                        borderRadius: 18,
                        backgroundColor: block.color + '15',
                        borderWidth: 2,
                        borderColor: block.color + '40',
                        justifyContent: 'center',
                        alignItems: 'center',
                        marginRight: 12,
                    }}>
                        <IconComponent size={20} color={block.color} strokeWidth={2.5} />
                    </View>
                    <Text style={styles.separatorTitle}>{blockTitle}</Text>
                </View>
                
                {/* Compteur de progression */}
                <View style={styles.separatorRight}>
                    {completedCount === moduleCount ? (
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                            <Check size={16} color={block.color} strokeWidth={3} />
                            <Text style={[styles.separatorCompleted, { color: block.color }]}>{completedCount}/{moduleCount}</Text>
                        </View>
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
    const { width, height } = Dimensions.get('window');
    const isLandscape = width > height;
    
    // Détermination simple du statut (pour l'affichage)
    const isCompleted = module.defis.every(d => d.status === 'completed') && module.isUnlocked;
    const defisCompletedCount = module.defis.filter(d => d.status === 'completed').length;
    const totalDefisCount = module.defis.length;
    
    // Calcul des XP (chaque défi vaut généralement xpValue, par défaut 100)
    const earnedXP = module.defis
        .filter(d => d.status === 'completed')
        .reduce((sum, d) => sum + (d.xpValue || 100), 0);
    const totalXP = module.defis.reduce((sum, d) => sum + (d.xpValue || 100), 0);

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

    // Gradients selon le statut - LÉGÈREMENT PLUS VISIBLE
    const gradientColors = isCompleted 
        ? ['rgba(16, 185, 129, 0.25)', 'rgba(16, 185, 129, 0.2)'] as const // Vert un peu plus visible
        : module.isUnlocked 
        ? ['rgba(59, 130, 246, 0.25)', 'rgba(99, 102, 241, 0.2)'] as const // Bleu un peu plus visible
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
                    isLargeScreen && isLandscape && { height: 280 }, // Hauteur fixe pour iPad horizontal
                    isLargeScreen && !isLandscape && { height: 'auto' }, // Hauteur auto pour iPad vertical
                    { width: '100%' }, // Prend toute la largeur du conteneur Animated.View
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
                            ? 'rgba(16, 185, 129, 0.25)' // Vert un peu plus visible
                            : module.isUnlocked 
                            ? 'rgba(59, 130, 246, 0.25)' // Bleu un peu plus visible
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
                            <Text style={[
                                styles.moduleId,
                                { color: isCompleted ? '#10B981' : module.isUnlocked ? '#3B82F6' : '#9CA3AF' }
                            ]}>MODULE {index + 1}</Text>
                            {/* Badge de statut avec icône */}
                            <View style={styles.statusEmoji}>
                                {isCompleted ? (
                                    <Check size={16} color="#10B981" strokeWidth={3} />
                                ) : !module.isUnlocked ? (
                                    <Text style={{ fontSize: 16 }}>🔒</Text>
                                ) : null}
                            </View>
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
                            marginBottom: 12,
                        }}>
                            <View style={{
                                backgroundColor: isCompleted 
                                    ? '#F0FDF4'
                                    : module.isUnlocked 
                                    ? '#EEF2FF'
                                    : '#F1F5F9',
                                paddingHorizontal: 12,
                                paddingVertical: 6,
                                borderRadius: 8,
                                borderWidth: 1,
                                borderColor: isCompleted 
                                    ? '#BBF7D0'
                                    : module.isUnlocked 
                                    ? '#E0E7FF'
                                    : '#E2E8F0',
                            }}>
                                <Text style={{
                                    fontSize: 12,
                                    fontFamily: 'PlusJakartaSans_700Bold',
                                    color: isCompleted 
                                        ? '#16A34A'
                                        : module.isUnlocked 
                                        ? '#4F46E5'
                                        : '#94A3B8',
                                    letterSpacing: 0.8,
                                    textTransform: 'uppercase',
                                }}>
                                    MODULE {index + 1}
                                </Text>
                            </View>
                            <View>
                                {isCompleted ? (
                                    <View style={{
                                        width: 28,
                                        height: 28,
                                        borderRadius: 14,
                                        backgroundColor: '#F0FDF4',
                                        borderWidth: 2,
                                        borderColor: '#16A34A',
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                    }}>
                                        <Check size={16} color="#16A34A" strokeWidth={3} />
                                    </View>
                                ) : !module.isUnlocked ? (
                                    <View style={{
                                        width: 28,
                                        height: 28,
                                        borderRadius: 14,
                                        backgroundColor: '#F1F5F9',
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                    }}>
                                        <Text style={{ fontSize: 14 }}>🔒</Text>
                                    </View>
                                ) : null}
                            </View>
                        </View>
                    )}
                    
                    <Text style={[
                        styles.cardTitle,
                        isLargeScreen && { 
                            fontSize: 20, // Augmenté de 18 à 20
                            marginBottom: 10, 
                            fontWeight: '700',
                            color: ApexTheme2025.colors.gray900,
                            lineHeight: 26, // Augmenté de 24 à 26
                        }
                    ]}>{module.title}</Text>
                    
                    {/* Description optimisée pour iPad : plus aérée */}
                    {isLargeScreen ? (
                        <Text style={{
                            fontSize: 16, // Augmenté de 15 à 16
                            color: ApexTheme2025.colors.gray600,
                            lineHeight: 23, // Augmenté de 21 à 23
                            marginBottom: 14,
                        }} numberOfLines={3}>
                            {module.description}
                        </Text>
                    ) : (
                        <Text style={styles.cardDescription} numberOfLines={2}>{module.description}</Text>
                    )}
                    
                    <ProgressBar progress={module.completionRate} />
                    
                    {/* Footer */}
                    <View style={[
                        styles.moduleFooter,
                        isLargeScreen && { marginTop: 14, paddingTop: 14 }
                    ]}>
                        <Text style={[
                            styles.footerText,
                            isLargeScreen && { fontSize: 14, fontWeight: '500' } // Augmenté de 12 à 14
                        ]}>
                            {t('defi.completed_count', { completed: defisCompletedCount, total: totalDefisCount })}
                            <Text style={{ color: '#9CA3AF' }}> • </Text>
                            <Text style={{ color: '#F59E0B', fontWeight: '600' }}>
                                {earnedXP}/{totalXP} XP
                        </Text>
                        </Text>
                        {module.isUnlocked && !isCompleted ? (
                            isLargeScreen ? (
                                // Version Premium iPad : Bouton sans bordure (plus propre)
                                <View style={{
                                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                                    borderRadius: 10,
                                    paddingVertical: 10,
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: 6,
                                    marginTop: 12,
                                    width: '100%',
                                }}>
                                    <Text style={{
                                        fontSize: 16, // Augmenté de 14 à 16
                                        fontWeight: '700',
                                        color: '#3B82F6',
                                        letterSpacing: 0.3,
                                    }}>
                                        {t('dashboard.continue_button')}
                                    </Text>
                                    <Text style={{
                                        fontSize: 15,
                                        fontWeight: '700',
                                        color: '#3B82F6',
                                    }}>→</Text>
                                </View>
                            ) : (
                                // Version mobile : simple texte
                                <Text style={styles.ctaText}>{t('dashboard.continue_button')} →</Text>
                            )
                        ) : (
                            // Espace équivalent pour les modules complétés (pour égaliser les hauteurs sur iPad)
                            isLargeScreen && <View style={{ height: 52 }} />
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
    
    // 📱 iPad Portrait : tablette en mode portrait (optimisations spécifiques)
    const { width: screenWidth, height: screenHeight } = Dimensions.get('window');
    const isIPadPortrait = (isTablet || screenWidth >= 768) && screenHeight > screenWidth;
    
    // 📱 iPhone : téléphone uniquement (styles premium sans toucher iPad)
    const isIPhone = isPhone && !isTablet && !isDesktop && screenWidth < 768;
    const [modules, setModules] = useState<Module[]>([]);
    const [badges, setBadges] = useState<EarnedBadge[]>([]);
    const [speedDrillStats, setSpeedDrillStats] = useState<SpeedDrillStats | null>(null);
    const [streak, setStreak] = useState<UserStreak | null>(null);
    const [isSoloExplorer, setIsSoloExplorer] = useState(false);
    const [explorerAgeLevel, setExplorerAgeLevel] = useState<'explorer' | 'challenger' | 'leader'>('explorer');
    const [showSpeedDrillDetails, setShowSpeedDrillDetails] = useState(false);
    const [loading, setLoading] = useState(true);
    const [showMascot, setShowMascot] = useState(false);
    const [mascotAnimation, setMascotAnimation] = useState<'fadeInDown' | 'fadeOutUp'>('fadeInDown');
    const [showSoloBanner, setShowSoloBanner] = useState(true); // NOUVEAU: contrôle du banner solo
    const [soloBannerCompact, setSoloBannerCompact] = useState(false); // NOUVEAU: mode compact (dans hall of fame)
    
    // Activer LayoutAnimation sur Android
    if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
        UIManager.setLayoutAnimationEnabledExperimental(true);
    }
    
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
    const [participateInLiveShow, setParticipateInLiveShow] = useState(true); // ✨ NOUVEAU : Toggle Live Show
    const [loadingLiveShow, setLoadingLiveShow] = useState(true); // ✨ NOUVEAU
    const [hasParentPriorityChallenge, setHasParentPriorityChallenge] = useState(false); // ✨ NOUVEAU : Défi parent prioritaire
    const [isDailyChallengeNewState, setIsDailyChallengeNew] = useState(false); // ✨ NOUVEAU : Défi jamais vu ?
    const [hasCheckedTodayState, setHasCheckedTodayState] = useState(true); // 📅 Check-in quotidien effectué ?
    
    // NOUVEAU : Sidebar repliable avec détection d'orientation
    const [dimensions, setDimensions] = useState(Dimensions.get('window'));
    const isPortrait = dimensions.height > dimensions.width;
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(isPortrait); // Replié en portrait par défaut
    const sidebarWidth = useRef(new Animated.Value(isPortrait ? 70 : 240)).current;
    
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
    
    // Écouter les changements d'orientation pour adapter le sidebar
    useEffect(() => {
        const subscription = Dimensions.addEventListener('change', ({ window }) => {
            setDimensions(window);
            const newIsPortrait = window.height > window.width;
            // En paysage, déployer automatiquement
            if (!newIsPortrait && isSidebarCollapsed) {
                setIsSidebarCollapsed(false);
            }
        });
        
        return () => subscription?.remove();
    }, [isSidebarCollapsed]);
    
    // Animation du sidebar - optimisée
    useEffect(() => {
        Animated.timing(sidebarWidth, {
            toValue: isSidebarCollapsed ? 70 : 240,
            duration: 180, // Réduit pour moins de lag perçu
            useNativeDriver: false,
        }).start();
    }, [isSidebarCollapsed, sidebarWidth]);

    const loadModules = useCallback(async () => {
        setLoading(true);
        try {
            const userId = user?.id || 'sim_explorer'; 
            
            // NOUVEAU : Charger le profil pour vérifier si solo et récupérer le niveau d'âge
            if (user?.id) {
                const profile = await getExplorerProfile(user.id);
                if (profile) {
                    setIsSoloExplorer(profile.is_solo === true);
                    setUserPin(profile.pin_code || '');
                    setExplorerAgeLevel(profile.age_level || 'explorer');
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
                
                // ✨ NOUVEAU : Vérifier si le défi est nouveau (sans le charger)
                const isNew = await isDailyChallengeNew(user.id);
                setIsDailyChallengeNew(isNew);
                
                // 📅 NOUVEAU : Vérifier si l'explorateur a coché son défi aujourd'hui
                const checkedToday = await hasCheckedToday(user.id);
                setHasCheckedTodayState(checkedToday);
            }
            
        } catch (error) {
            console.error("Erreur de chargement des modules:", error);
            Alert.alert(t('dashboard.load_error') || "Erreur", "Problème de chargement des données.");
        } finally {
            setLoading(false);
        }
    }, [user?.id, t, triggerBadgeUnlock]); 

    // ✨ NOUVEAU : Charger la préférence Live Show
    const loadLiveShowPreference = useCallback(async () => {
        if (!user?.id) {
            setLoadingLiveShow(false);
            return;
        }

        try {
            // Vérifier d'abord s'il y a un défi parent prioritaire
            const { data: parentPriorityData } = await supabase
                .from('daily_challenges')
                .select('id')
                .eq('explorer_id', user.id)
                .eq('is_parent_priority', true)
                .eq('status', 'pending')
                .maybeSingle();
            
            setHasParentPriorityChallenge(!!parentPriorityData);
            
            // Charger les préférences Live Show (explorateur ET mentor)
            const { data, error } = await supabase
                .from('explorers')
                .select('explorer_wants_live_show, mentor_allows_live_show')
                .eq('explorer_uuid', user.id)
                .single();

            if (!error && data) {
                setParticipateInLiveShow(data.explorer_wants_live_show ?? true);
                setMentorAllowsLiveShow(data.mentor_allows_live_show ?? true);
            }
        } catch (error) {
            console.error('❌ Erreur chargement préférence Live Show:', error);
        } finally {
            setLoadingLiveShow(false);
        }
    }, [user?.id]);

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
        } catch (error) {
            console.error('❌ Erreur:', error);
        }
    };

    useEffect(() => {
        if (user) {
            loadModules();
            loadLiveShowPreference(); // ✨ NOUVEAU : Charger la préférence
        }
    }, [user, loadModules, loadLiveShowPreference]);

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
                            <CollapsibleSidebar
                                isCollapsed={isSidebarCollapsed}
                                onToggle={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
                                sidebarWidth={sidebarWidth}
                                userName={userName}
                                totalXP={totalXP}
                                streak={streak}
                                unseenBadgesCount={unseenBadgesCount}
                                unseenSpeedDrillCount={unseenSpeedDrillCount}
                                onNavigateToSpeedDrills={handleGoToSpeedDrills}
                                onNavigateToDailyChallenge={async () => {
                                    // Marquer le défi comme vu
                                    if (user?.id) {
                                        await markDailyChallengeAsSeen(user.id);
                                        setIsDailyChallengeNew(false);
                                    }
                                    navigation.navigate('DailyChallenge' as never);
                                }}
                                onNavigateToLeaderboard={() => navigation.navigate('HallOfFame' as never)}
                                onNavigateToBadges={async () => {
                                            if (user?.id) {
                                                await updateLastSeenTimestamp(user.id, 'badges');
                                                setUnseenBadgesCount(0);
                                            }
                                    navigation.navigate('Badges' as never);
                                }}
                                onNavigateToSettings={() => navigation.navigate('ExplorerSettings' as never)}
                                onLogout={logout}
                            />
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
                                backgroundColor: isIPhone ? 'rgba(255, 255, 255, 0.98)' : 'rgba(255, 255, 255, 0.95)',
                                borderRadius: isIPhone ? 14 : getBorderRadius(isLargeScreen ? 20 : 16, deviceType),
                                padding: isIPhone ? 10 : getSpacing(isLargeScreen ? 16 : (isPhone ? 12 : 10), deviceType),
                                marginBottom: isIPhone ? 10 : getSpacing(isLargeScreen ? 20 : (isPhone ? 16 : 12), deviceType),
                                ...(isIPhone ? {
                                    shadowColor: '#64748B',
                                    shadowOffset: { width: 0, height: 2 },
                                    shadowOpacity: 0.06,
                                    shadowRadius: 8,
                                    elevation: 3,
                                } : ApexTheme2025.shadows.md),
                            }}>
                                {/* Row unique: Avatar + Stats + Actions */}
                                <View style={{
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    gap: isIPhone ? 6 : (isLargeScreen ? 16 : 8),
                                }}>
                                    {/* Avatar + Name (compact) */}
                                    <View style={{ flexDirection: 'row', alignItems: 'center', flex: isLargeScreen ? 0 : 0 }}>
                                        <Image 
                                            source={require('../assets/explorer-mascot.png')}
                                            style={{
                                                width: isIPhone ? 36 : getFontSize(isLargeScreen ? 60 : (isPhone ? 44 : 40), deviceType),
                                                height: isIPhone ? 36 : getFontSize(isLargeScreen ? 60 : (isPhone ? 44 : 40), deviceType),
                                                resizeMode: 'contain',
                                                marginRight: isIPhone ? 8 : (isLargeScreen ? 12 : 8),
                                            }}
                                        />
                                        <View>
                                            <Text style={{
                                                fontSize: isIPhone ? 10 : getFontSize(isLargeScreen ? 14 : (isPhone ? 10 : 9), deviceType),
                                                fontFamily: isIPhone ? 'PlusJakartaSans_500Medium' : undefined,
                                                color: isIPhone ? '#64748B' : ApexTheme2025.colors.gray500,
                                            }}>
                                                {t('dashboard.greeting')}
                                            </Text>
                                            <Text style={{
                                                fontSize: isIPhone ? 14 : getFontSize(isLargeScreen ? 20 : (isPhone ? 14 : 13), deviceType),
                                                fontFamily: isIPhone ? 'PlusJakartaSans_700Bold' : undefined,
                                                fontWeight: isIPhone ? undefined : '700',
                                                color: isIPhone ? '#1F2937' : ApexTheme2025.colors.gray900,
                                            }} numberOfLines={1}>
                                                {userName}
                                            </Text>
                                        </View>
                                    </View>

                                    {/* Stats compactes */}
                                    <View style={{ flexDirection: 'row', gap: isIPhone ? 5 : (isLargeScreen ? 12 : 6), flex: 1, justifyContent: 'center' }}>
                                        {/* XP */}
                                        <View style={{
                                            backgroundColor: isIPhone ? '#EEF2FF' : (ApexTheme2025.colors.primary + '20'),
                                            borderRadius: isIPhone ? 10 : getBorderRadius(isLargeScreen ? 14 : 10, deviceType),
                                            paddingHorizontal: isIPhone ? 8 : (isLargeScreen ? 14 : 8),
                                            paddingVertical: isIPhone ? 3 : (isLargeScreen ? 8 : 4),
                                            alignItems: 'center',
                                        }}>
                                            <Text style={{
                                                fontSize: isIPhone ? 14 : getFontSize(isLargeScreen ? 26 : (isPhone ? 16 : 14), deviceType),
                                                fontFamily: isIPhone ? 'PlusJakartaSans_800ExtraBold' : undefined,
                                                fontWeight: isIPhone ? undefined : '800',
                                                color: isIPhone ? '#4F46E5' : ApexTheme2025.colors.primary,
                                            }}>
                                                {totalXP}
                                            </Text>
                                            <Text style={{
                                                fontSize: isIPhone ? 8 : getFontSize(isLargeScreen ? 13 : 9, deviceType),
                                                fontFamily: isIPhone ? 'PlusJakartaSans_600SemiBold' : undefined,
                                                color: isIPhone ? '#64748B' : ApexTheme2025.colors.gray600,
                                                fontWeight: isIPhone ? undefined : '600',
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
                                                backgroundColor: isIPhone ? '#ECFDF5' : 'rgba(16, 185, 129, 0.05)',
                                                borderRadius: isIPhone ? 10 : getBorderRadius(isLargeScreen ? 14 : 10, deviceType),
                                                borderWidth: isIPhone ? 1 : 2,
                                                borderColor: isIPhone ? '#D1FAE5' : 'rgba(16, 185, 129, 0.15)',
                                                paddingHorizontal: isIPhone ? 6 : (isLargeScreen ? 14 : 8),
                                                paddingVertical: isIPhone ? 3 : (isLargeScreen ? 8 : 4),
                                                alignItems: 'center',
                                                position: 'relative',
                                                shadowColor: '#10B981',
                                                shadowOffset: { width: 0, height: isIPhone ? 1 : 2 },
                                                shadowOpacity: isIPhone ? 0.08 : 0.12,
                                                shadowRadius: isIPhone ? 2 : 3,
                                                elevation: isIPhone ? 1 : 2,
                                            }}
                                        >
                                            <Trophy size={isIPhone ? 16 : (isLargeScreen ? 24 : (isPhone ? 18 : 16))} color="#10B981" strokeWidth={2.5} />
                                    {unseenBadgesCount > 0 && (
                                                <View style={{
                                                    position: 'absolute',
                                                    top: -2,
                                                    right: -2,
                                                    backgroundColor: '#3B82F6', // Bleu indigo cohérent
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
                                                fontSize: getFontSize(isLargeScreen ? 26 : (isPhone ? 16 : 14), deviceType), // Augmenté de 22 à 26
                                                fontWeight: '800',
                                                color: ApexTheme2025.colors.accent,
                                            }}>
                                                    {streak.currentStreak}
                                                </Text>
                                            <Flame size={18} color={ApexTheme2025.colors.accent} strokeWidth={2.5} fill={ApexTheme2025.colors.accent} style={{ marginLeft: 4 }} />
                                        </View>
                                    )}
                            </View>
                            
                                    {/* Actions (paramètres + déco) */}
                                    <View style={{ flexDirection: 'row', gap: isLargeScreen ? 8 : 4 }}>
                                        {/* Bouton Paramètres */}
                                        <TouchableOpacity 
                                            onPress={() => navigation.navigate('ExplorerSettings' as never)}
                                            style={{
                                                width: isLargeScreen ? 42 : 32,
                                                height: isLargeScreen ? 42 : 32,
                                                borderRadius: isLargeScreen ? 21 : 16,
                                                backgroundColor: ApexTheme2025.colors.gray100,
                                                justifyContent: 'center',
                                                alignItems: 'center',
                                            }}
                                        >
                                            <Text style={{ fontSize: isLargeScreen ? 18 : 14 }}>⚙️</Text>
                                        </TouchableOpacity>
                                        {/* Bouton Déconnexion */}
                                        <TouchableOpacity 
                                            onPress={logout}
                                            style={{
                                                width: isIPhone ? 28 : (isLargeScreen ? 42 : 32),
                                                height: isIPhone ? 28 : (isLargeScreen ? 42 : 32),
                                                borderRadius: isIPhone ? 14 : (isLargeScreen ? 21 : 16),
                                                backgroundColor: isIPhone ? '#F3F4F6' : ApexTheme2025.colors.gray100,
                                                justifyContent: 'center',
                                                alignItems: 'center',
                                            }}
                                        >
                                            <View style={{
                                                width: isIPhone ? 5 : (isLargeScreen ? 8 : 6),
                                                height: isIPhone ? 5 : (isLargeScreen ? 8 : 6),
                                                borderRadius: isIPhone ? 2.5 : (isLargeScreen ? 4 : 3),
                                                backgroundColor: isIPhone ? '#374151' : ApexTheme2025.colors.gray700,
                                            }} />
                                        </TouchableOpacity>
                            </View>
                        </View>
                            </View>
                                
                            {/* MINI BANNIÈRE HALL OF FAME (avec bouton inviter si solo + compact) */}
                            <View style={{
                                backgroundColor: isIPhone ? '#FFFBEB' : 'rgba(255, 215, 0, 0.15)',
                                borderRadius: isIPhone ? 12 : getBorderRadius(isLargeScreen ? 16 : 12, deviceType),
                                padding: isIPhone ? 8 : getSpacing(isLargeScreen ? 14 : (isPhone ? 10 : 8), deviceType),
                                marginBottom: isIPhone ? 10 : getSpacing(isLargeScreen ? 20 : (isPhone ? 16 : 12), deviceType),
                                borderWidth: 1,
                                borderColor: isIPhone ? '#FDE68A' : 'rgba(255, 215, 0, 0.3)',
                                flexDirection: 'row',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                            }}>
                                <TouchableOpacity
                                    onPress={() => navigation.navigate('HallOfFame' as never)}
                                    activeOpacity={0.8}
                                    style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: isIPhone ? 8 : (isLargeScreen ? 12 : 8) }}
                                >
                                    <View style={{
                                        width: isIPhone ? 34 : (isLargeScreen ? 48 : 40),
                                        height: isIPhone ? 34 : (isLargeScreen ? 48 : 40),
                                        borderRadius: isIPhone ? 17 : (isLargeScreen ? 24 : 20),
                                        backgroundColor: isIPhone ? '#FEF3C7' : 'rgba(255, 215, 0, 0.25)',
                                        borderWidth: isIPhone ? 1 : 2,
                                        borderColor: isIPhone ? '#FCD34D' : 'rgba(255, 215, 0, 0.4)',
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                        shadowColor: '#FFD700',
                                        shadowOffset: { width: 0, height: isIPhone ? 1 : 2 },
                                        shadowOpacity: isIPhone ? 0.1 : 0.15,
                                        shadowRadius: isIPhone ? 2 : 4,
                                        elevation: isIPhone ? 1 : 2,
                                    }}>
                                        <Crown size={isIPhone ? 18 : (isLargeScreen ? 28 : 22)} color="#F59E0B" strokeWidth={2} />
                                    </View>
                                    <View style={{ flex: 1 }}>
                                        <Text style={{
                                            fontSize: isIPhone ? 11 : getFontSize(isLargeScreen ? 18 : (isPhone ? 13 : 12), deviceType),
                                            fontFamily: isIPhone ? 'PlusJakartaSans_700Bold' : undefined,
                                            fontWeight: isIPhone ? undefined : '700',
                                            color: isIPhone ? '#1F2937' : ApexTheme2025.colors.gray900,
                                        }}>
                                            {t('dashboard.hall_of_fame')}
                                        </Text>
                                        <Text style={{
                                            fontSize: isIPhone ? 10 : getFontSize(isLargeScreen ? 15 : (isPhone ? 11 : 10), deviceType),
                                            fontFamily: isIPhone ? 'PlusJakartaSans_400Regular' : undefined,
                                            color: isIPhone ? '#6B7280' : ApexTheme2025.colors.gray600,
                                        }}>
                                            {totalXP} XP • {t('dashboard.see_leaderboard')}
                                        </Text>
                                    </View>
                                    <Text style={{ fontSize: isIPhone ? 16 : (isLargeScreen ? 24 : 18), color: isIPhone ? '#9CA3AF' : ApexTheme2025.colors.gray400 }}>›</Text>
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
                                            fontSize: getFontSize(isLargeScreen ? 15 : 11, deviceType), // Augmenté de 13 à 15
                                            fontWeight: '700',
                                            color: ApexTheme2025.colors.primary, // Bleu vif pour le texte
                                        }}>
                                                {t('dashboard.invite_button')}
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
                                        fontSize: 16, // Augmenté de 14 à 16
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
                    
                    {/* TITRE PRINCIPAL - IPAD (paysage ET portrait) */}
                    {isLargeScreen && (
                        <View style={{
                            marginBottom: isIPadPortrait ? 24 : 28,
                            paddingBottom: isIPadPortrait ? 16 : 20,
                            borderBottomWidth: 1,
                            borderBottomColor: ApexTheme2025.colors.gray200,
                        }}>
                            <Text style={{
                                fontSize: isIPadPortrait ? 30 : 36,
                                fontWeight: '800',
                                color: ApexTheme2025.colors.gray900,
                                marginBottom: 6,
                                letterSpacing: -0.5,
                                fontFamily: 'PlusJakartaSans_800ExtraBold',
                            }}>
                                {t('mentor.dashboard')}
                            </Text>
                            <Text style={{
                                fontSize: isIPadPortrait ? 15 : 17,
                                color: ApexTheme2025.colors.gray600,
                                fontWeight: '500',
                                letterSpacing: 0.2,
                                fontFamily: 'PlusJakartaSans_500Medium',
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

                    {/* SECTION ACTIVITÉS QUOTIDIENNES - TOUTES PLATEFORMES */}
                    <Animatable.View animation="fadeIn" delay={300} style={{ marginBottom: isLargeScreen ? 12 : 24 }}>
                        {/* Titre de section */}
                        <Text style={{
                            fontSize: isIPadPortrait ? 22 : 18,
                            fontWeight: isIPhone ? undefined : '700',
                            color: isIPhone ? '#1F2937' : ApexTheme2025.colors.gray900,
                            marginBottom: isIPhone ? 10 : (isLargeScreen ? 12 : 16),
                            paddingHorizontal: isIPhone ? 2 : 4,
                            fontFamily: isIPhone ? 'PlusJakartaSans_700Bold' : (isIPadPortrait ? 'PlusJakartaSans_700Bold' : undefined),
                        }}>
                            {t('dashboard.daily_activities')}
                                </Text>
                        
                        {/* Cartes côte à côte sur iPad (paysage ET portrait) et iPhone, empilées sur mobile */}
                        <View style={{
                            flexDirection: isIPhone ? 'row' : (isLargeScreen ? 'row' : 'column'),
                            gap: isIPhone ? 10 : (isIPadPortrait ? 16 : 12),
                        }}>
                            {/* Speed Challenges */}
                        <TouchableOpacity
                            style={{
                                    flex: isIPhone ? 1 : (isLargeScreen ? 1 : undefined),
                                backgroundColor: '#FFFFFF',
                                borderRadius: isIPhone ? 14 : (isIPadPortrait ? 20 : 16),
                                    paddingVertical: isIPhone ? 14 : (isIPadPortrait ? 24 : 24),
                                    paddingHorizontal: isIPhone ? 12 : (isIPadPortrait ? 20 : 20),
                                flexDirection: isIPhone ? 'column' : 'row',
                                alignItems: 'center',
                                    gap: isIPhone ? 10 : (isIPadPortrait ? 16 : 16),
                                    minHeight: isIPhone ? 90 : (isIPadPortrait ? 100 : 100),
                                    shadowColor: isIPhone ? '#64748B' : '#000',
                                shadowOffset: { width: 0, height: isIPhone ? 1 : 2 },
                                    shadowOpacity: isIPhone ? 0.06 : 0.08,
                                shadowRadius: isIPhone ? 4 : 8,
                                elevation: isIPhone ? 2 : 3,
                            }}
                                onPress={handleGoToSpeedDrills}
                                activeOpacity={0.7}
                        >
                                {/* Icône */}
                            <View style={{
                                    width: isIPhone ? 44 : (isIPadPortrait ? 52 : 56),
                                    height: isIPhone ? 44 : (isIPadPortrait ? 52 : 56),
                                    borderRadius: isIPhone ? 22 : (isIPadPortrait ? 26 : 28),
                                    backgroundColor: isIPhone ? '#FEF3C7' : 'rgba(245, 158, 11, 0.25)',
                                    borderWidth: isIPhone ? 1 : 2,
                                    borderColor: isIPhone ? '#FCD34D' : 'rgba(245, 158, 11, 0.4)',
                                justifyContent: 'center',
                                alignItems: 'center',
                                    shadowColor: '#F59E0B',
                                    shadowOffset: { width: 0, height: isIPhone ? 1 : 3 },
                                    shadowOpacity: isIPhone ? 0.1 : 0.2,
                                    shadowRadius: isIPhone ? 2 : 5,
                                    elevation: isIPhone ? 1 : 3,
                            }}>
                                    <Zap size={isIPhone ? 22 : 28} color="#F59E0B" strokeWidth={2.5} />
                            </View>
                                
                                {/* Contenu */}
                                <View style={{ flex: isIPhone ? undefined : 1, alignItems: isIPhone ? 'center' : undefined }}>
                                <Text style={{
                                        fontSize: isIPhone ? 13 : 19,
                                    fontWeight: isIPhone ? undefined : '700',
                                    fontFamily: isIPhone ? 'PlusJakartaSans_700Bold' : undefined,
                                    color: isIPhone ? '#1F2937' : ApexTheme2025.colors.gray900,
                                        marginBottom: isIPhone ? 2 : 5,
                                        textAlign: isIPhone ? 'center' : undefined,
                                }}>
                                        {t('speed_drills.title')}
                                </Text>
                                {!isIPhone && (
                                <Text style={{
                                        fontSize: 16,
                                    color: ApexTheme2025.colors.gray600,
                                }}>
                                        {t('speed_drills.train')}
                                </Text>
                                )}
                            </View>
                                
                                {/* Badge notification + Flèche */}
                                {!isIPhone && (
                                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                                    <Text style={{ fontSize: 18, color: ApexTheme2025.colors.gray400 }}>›</Text>
                                </View>
                                )}
                            </TouchableOpacity>

                            {/* Défi Quotidien */}
                            <TouchableOpacity 
                                style={{
                                    flex: isIPhone ? 1 : (isLargeScreen ? 1 : undefined),
                                    backgroundColor: '#FFFFFF',
                                    borderRadius: isIPhone ? 14 : (isIPadPortrait ? 20 : 16),
                                    paddingVertical: isIPhone ? 14 : (isIPadPortrait ? 24 : 24),
                                    paddingHorizontal: isIPhone ? 12 : (isIPadPortrait ? 20 : 20),
                                    flexDirection: isIPhone ? 'column' : 'row',
                                    alignItems: 'center',
                                    gap: isIPhone ? 10 : (isIPadPortrait ? 16 : 16),
                                    minHeight: isIPhone ? 90 : (isIPadPortrait ? 100 : 100),
                                    shadowColor: isIPhone ? '#64748B' : '#000',
                                shadowOffset: { width: 0, height: isIPhone ? 1 : 2 },
                                    shadowOpacity: isIPhone ? 0.06 : 0.08,
                                    shadowRadius: isIPhone ? 4 : 8,
                                    elevation: isIPhone ? 2 : 3,
                                }}
                                onPress={async () => {
                                    // Marquer le défi comme vu
                                    if (user?.id) {
                                        await markDailyChallengeAsSeen(user.id);
                                        setIsDailyChallengeNew(false);
                                    }
                                    navigation.navigate('DailyChallenge');
                                }}
                                activeOpacity={0.7}
                            >
                                {/* Icône */}
                                <View style={{
                                    width: isIPhone ? 44 : (isIPadPortrait ? 52 : 56),
                                    height: isIPhone ? 44 : (isIPadPortrait ? 52 : 56),
                                    borderRadius: isIPhone ? 22 : (isIPadPortrait ? 26 : 28),
                                    backgroundColor: isIPhone ? '#EEF2FF' : 'rgba(59, 130, 246, 0.05)',
                                    borderWidth: isIPhone ? 1 : 2,
                                    borderColor: isIPhone ? '#C7D2FE' : 'rgba(59, 130, 246, 0.15)',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    shadowColor: '#3B82F6',
                                    shadowOffset: { width: 0, height: isIPhone ? 1 : 3 },
                                    shadowOpacity: isIPhone ? 0.1 : 0.2,
                                    shadowRadius: isIPhone ? 2 : 5,
                                    elevation: isIPhone ? 1 : 3,
                                }}>
                                    <Target size={isIPhone ? 22 : 28} color="#3B82F6" strokeWidth={2.5} />
                                </View>
                                
                                {/* Contenu */}
                                <View style={{ flex: isIPhone ? undefined : 1, alignItems: isIPhone ? 'center' : undefined }}>
                                    {/* Label Violet: Weekly ou Daily + Rappel check-in */}
                                    {!isIPhone && (
                                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 5 }}>
                                        <Text
                                            style={{
                                                fontSize: isIPadPortrait ? 18 : 16,
                                                color: ApexTheme2025.colors.primary,
                                                fontWeight: '600',
                                                fontFamily: isIPadPortrait ? 'PlusJakartaSans_600SemiBold' : undefined,
                                            }}
                                        >
                                            {participateInLiveShow ? t('daily_challenge.weekly_label') : t('daily_challenge.daily_label')}
                                        </Text>
                                        
                                        {/* 📅 Rappel si pas coché aujourd'hui */}
                                        {!hasCheckedTodayState && (
                                            <View style={{
                                                backgroundColor: '#FEF3C7',
                                                paddingHorizontal: 8,
                                                paddingVertical: 3,
                                                borderRadius: 10,
                                                borderWidth: 1,
                                                borderColor: '#F59E0B',
                                            }}>
                                                <Text style={{ fontSize: 11, fontWeight: '700', color: '#D97706' }}>
                                                    ⏰ {t('weekly_checkin.reminder_title')}
                                                </Text>
                                            </View>
                                        )}
                                    </View>
                                    )}
                                    
                                    <Text style={{
                                        fontSize: isIPhone ? 13 : (isIPadPortrait ? 21 : 19),
                                        fontWeight: isIPhone ? undefined : '700',
                                        fontFamily: isIPhone ? 'PlusJakartaSans_700Bold' : (isIPadPortrait ? 'PlusJakartaSans_700Bold' : undefined),
                                        color: isIPhone ? '#1F2937' : ApexTheme2025.colors.gray900,
                                        marginBottom: 0,
                                        textAlign: isIPhone ? 'center' : undefined,
                                    }}>
                                        {participateInLiveShow ? t('daily_challenge.show_title') : t('daily_challenge.weekly_title')}
                                    </Text>
                                    
                                    {/* ✨ NOUVEAU : Toggle Défi Show sous le texte */}
                                    {!isIPhone && (
                                    <View style={{
                                        flexDirection: 'row',
                                        alignItems: 'center',
                                        flexWrap: 'wrap', // Permet le retour à la ligne si trop large
                                        marginTop: 10,
                                        paddingTop: 8,
                                        borderTopWidth: 1,
                                        borderTopColor: 'rgba(156, 163, 175, 0.15)',
                                        opacity: (hasParentPriorityChallenge || !isSoloExplorer) ? 0.4 : 1,
                                    }}>
                                        <Text style={{
                                            fontSize: 14, // Augmenté de 12 à 14
                                            color: (hasParentPriorityChallenge || !isSoloExplorer) ? ApexTheme2025.colors.gray400 : ApexTheme2025.colors.gray600,
                                            marginRight: 8,
                                            fontWeight: '600',
                                        }}>
                                            {t('daily_challenge.show_toggle')}
                                        </Text>
                                        <Switch
                                            value={participateInLiveShow}
                                            onValueChange={handleToggleLiveShow}
                                            disabled={loadingLiveShow || hasParentPriorityChallenge || !isSoloExplorer}
                                            trackColor={{ false: '#D1D5DB', true: '#A78BFA' }}
                                            thumbColor={participateInLiveShow ? '#7C3AED' : '#F3F4F6'}
                                            ios_backgroundColor="#D1D5DB"
                                            style={{ transform: [{ scaleX: 0.8 }, { scaleY: 0.8 }] }} // Augmenté de 0.7 à 0.8
                                        />
                                        
                                        {/* 🔥 NOUVEAU : Décompte si Défi Show activé et < 3 jours */}
                                        {(() => {
                                            const today = new Date();
                                            const dayOfWeek = today.getDay(); // 0 = Dimanche
                                            const daysUntilSunday = dayOfWeek === 0 ? 0 : (7 - dayOfWeek);
                                            
                                            if (participateInLiveShow && !hasParentPriorityChallenge && daysUntilSunday <= 3) {
                                                return (
                                                    <Text style={{
                                                        fontSize: 13, // Augmenté de 11 à 13
                                                        color: daysUntilSunday === 0 ? '#EF4444' : '#F59E0B',
                                                        fontWeight: '700',
                                                        marginLeft: 8, // Augmenté de 6 à 8
                                                    }}>
                                                        {daysUntilSunday === 0 ? `🔴 ${t('global.today')}` : `🔥 ${daysUntilSunday}${t('global.days_short')}`}
                                                    </Text>
                                                );
                                            }
                                            return null;
                                        })()}
                                    </View>
                                    )}
                                </View>
                                
                                {/* Flèche */}
                                {!isIPhone && (
                                <Text style={{ fontSize: 18, color: ApexTheme2025.colors.gray400 }}>›</Text>
                                )}
                        </TouchableOpacity>
                        </View>
                    </Animatable.View>

                    {/* BADGE RAPPEL DÉFI QUOTIDIEN - IPAD SEULEMENT */}

                    {/* Section Modules - Simple et claire */}
                    <View style={{ 
                        marginTop: isLargeScreen ? 12 : 16,
                        marginBottom: isLargeScreen ? 28 : 16,
                    }}>
                        <Text style={{ 
                            fontSize: isLargeScreen ? 28 : 18, 
                            fontWeight: '800', 
                            color: ApexTheme2025.colors.gray900,
                            marginBottom: isLargeScreen ? 10 : 8,
                            letterSpacing: isLargeScreen ? -0.4 : 0,
                        }}>
                            <Text style={{
                                fontSize: isLargeScreen ? 20 : getFontSize(15, deviceType),
                                fontWeight: '700',
                                color: '#000000',
                            }}>
                                {t('global.continue')}
                            </Text>
                        </Text>
                        <Text style={{ 
                            fontSize: isLargeScreen ? 19 : 13, // Augmenté de 17 à 19
                            color: isLargeScreen ? ApexTheme2025.colors.gray700 : ApexTheme2025.colors.gray600,
                            fontWeight: isLargeScreen ? '600' : '500',
                            letterSpacing: 0.2,
                        }}>
                                {modules.filter(m => m.completionRate === 1).length} {modules.filter(m => m.completionRate === 1).length > 1 ? t('dashboard.completed_plural') : t('dashboard.completed')} • {modules.filter(m => m.isUnlocked && m.completionRate < 1).length} {t('dashboard.in_progress')}
                            </Text>
                    </View>
                    
                    {/* Affichage des modules par blocs thématiques avec SÉPARATEURS VISUELS */}
                    {/* Filtrer les blocs selon le niveau d'âge de l'explorateur */}
                    {MODULE_BLOCKS.filter(block => block.ageLevel === 'all' || block.ageLevel === explorerAgeLevel).map((block, blockIndex) => {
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
                                    isIPadLandscape={isLargeScreen && !isPortrait}
                                    isIPadPortrait={isIPadPortrait}
                                />
                                
                                {/* Tous les modules du bloc (toujours visibles) */}
                                <View style={styles.moduleGrid}>
                                    {blockModules.map((module, localIndex) => {
                                        const moduleGlobalIndex = globalIndex + localIndex;
                                        
                                        // Interpoler la largeur des cartes pour animation fluide
                                        // Adaptation selon l'orientation
                                        const animatedCardWidth = isLargeScreen 
                                            ? sidebarWidth.interpolate({
                                                inputRange: [70, 240],
                                                outputRange: isPortrait 
                                                    ? [
                                                        dimensions.width - 60 - 70,  // Portrait + sidebar replié : 1 colonne (pleine largeur)
                                                        dimensions.width - 60 - 240   // Portrait + sidebar déployé : 1 colonne (pleine largeur)
                                                    ]
                                                    : [
                                                        (dimensions.width - 60 - 70 - 12) / 2,  // Landscape + sidebar replié : 2 colonnes avec gap
                                                        (dimensions.width - 60 - 240 - 12) / 2   // Landscape + sidebar déployé : 2 colonnes avec gap
                                                    ],
                                                extrapolate: 'clamp'
                                            })
                                            : dimensions.width - 40; // Mobile : pleine largeur moins padding
                                        
                                        return (
                                            <Animated.View
                                                key={module.id} 
                                                style={{ 
                                                    width: animatedCardWidth,
                                                    marginBottom: isLargeScreen ? 12 : 8,
                                                    marginRight: isLargeScreen && !isPortrait && localIndex % 2 === 0 ? 12 : 0, // Gap entre colonnes en landscape
                                                }}
                                                shouldRasterizeIOS={true}
                                                renderToHardwareTextureAndroid={true}
                                            >
                                                <ModuleItem 
                                                module={module} 
                                                navigation={navigation} 
                                                t={t}
                                                index={moduleGlobalIndex}
                                                isLargeScreen={isLargeScreen}
                                            />
                                            </Animated.View>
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
        paddingTop: isWeb ? 40 : 20,
        paddingBottom: isWeb ? 40 : 20,
        alignItems: 'center',
    },
    container: {
        width: isWeb ? Math.min(width * 0.95, 1400) : '100%',
        alignSelf: 'center',
        padding: 0,
        marginTop: 0,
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
        alignItems: (isWeb || width >= 768) ? 'flex-start' : 'flex-start', // Alignement en haut
        marginBottom: PremiumTheme.spacing.xl,
        // Pas de gap pour éviter les recalculs - géré par marginRight sur les items
    },
    moduleCard: {
        // La largeur est maintenant contrôlée par Animated.View (voir ModuleItem)
        // Pas de largeur statique ici pour éviter les conflits d'animation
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
        color: '#3B82F6',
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
