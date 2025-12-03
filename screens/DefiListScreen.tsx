// /screens/DefiListScreen.tsx

import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, Platform, Dimensions, TouchableOpacity, FlatList, Image, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';
import * as Animatable from 'react-native-animatable';
import { useTranslation } from 'react-i18next';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { Defi, fetchModulesWithProgress } from '../services/dataService';
import { useAuth } from '../hooks/useAuth';
import { useResponsive } from '../hooks/useResponsive';
import PremiumTheme from '../config/premiumTheme';
import { ApexTheme2025 } from '../config/premiumTheme2025';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width } = Dimensions.get('window');

// Images des avatars explorer
const EXPLORER_AVATARS = {
  male: require('../assets/explorateur-removebg-preview.png'),
  female: require('../assets/Exploratrice-removebg-preview.png'),
};
const isWeb = Platform.OS === 'web';
const MAX_WIDTH = 900;

// Typage mis à jour pour les props de navigation
type DefiListRouteParams = {
    moduleId: string;
    moduleTitle: string;
    defis: Defi[]; // Le tableau des défis est passé ici
};
type DefiListScreenProps = NativeStackScreenProps<any, 'DefiList'> & {
    route: { params: DefiListRouteParams };
};

const DefiListScreen: React.FC<DefiListScreenProps> = ({ navigation, route }) => {
    const { t } = useTranslation();
    const { user } = useAuth();
    const { isTablet, isDesktop } = useResponsive();
    const isLargeScreen = isTablet || isDesktop;
    const { moduleId, moduleTitle, defis: initialDefis } = route.params;
    const [defis, setDefis] = useState<Defi[]>(initialDefis || []);
    const [explorerGender, setExplorerGender] = useState<'male' | 'female'>('male');
    
    // Charger le genre de l'avatar
    React.useEffect(() => {
        AsyncStorage.getItem('@explorer_gender').then((gender) => {
            if (gender === 'male' || gender === 'female') {
                setExplorerGender(gender);
            }
        });
    }, []);
    
    // Détection iPad paysage et portrait
    const { width: screenWidth, height: screenHeight } = useWindowDimensions();
    const isIPadLandscape = screenWidth >= 1024 && screenWidth > screenHeight && Platform.OS !== 'web';
    const isIPadPortrait = screenWidth >= 768 && screenHeight > screenWidth && !isIPadLandscape && Platform.OS !== 'web';
    const isIPhone = Platform.OS === 'ios' && screenWidth < 768 && !isIPadLandscape && !isIPadPortrait;

    // Met à jour le titre de la navigation (laissé pour la compatibilité mobile)
    React.useLayoutEffect(() => {
        navigation.setOptions({
            headerTitle: moduleTitle,
            headerShown: !isWeb, // Montre l'en-tête natif sur mobile
        });
    }, [navigation, moduleTitle]);

    // Fonction pour recharger les défis depuis Supabase
    const loadDefis = useCallback(async () => {
        if (!user?.id) return;
        
        try {
            const modules = await fetchModulesWithProgress(user.id);
            const currentModule = modules.find(m => m.id === moduleId);
            if (currentModule) {
                setDefis(currentModule.defis);
            }
        } catch (error) {
            console.error('Erreur lors du rechargement des défis:', error);
        }
    }, [user?.id, moduleId]);

    // Recharger UNIQUEMENT quand un défi a été complété (signalé via params)
    useFocusEffect(
        useCallback(() => {
            // Vérifier dans les route params si un défi a été complété
            const params = route.params as any;
            if (params?.defiCompleted) {
                loadDefis();
                // Nettoyer le param
                navigation.setParams({ defiCompleted: undefined } as any);
            }
        }, [loadDefis, navigation, route.params])
    );

    const handleDefiPress = (defiId: string, defiTitle: string) => {
        // Ne PAS marquer refresh ici - on attendra le retour pour vérifier
        // si le défi a réellement été complété
        
        // Navigue vers l'écran du défi
        navigation.navigate('Defi', { moduleId: moduleId, defiId: defiId, defiTitle: defiTitle });
    };

    const renderDefiItem = ({ item, index }: { item: Defi; index: number }) => {
        const isCompleted = item.status === 'completed';
        const isLocked = item.status === 'locked';
        
        const statusText = t(`defi.${item.status}`); 
        
        // Couleurs selon le statut pour iPhone
        const statusColor = isCompleted ? '#10B981' : isLocked ? '#94A3B8' : '#4F46E5';
        const badgeTextColor = isCompleted ? '#10B981' : isLocked ? '#94A3B8' : '#4F46E5';
        const badgeBgColor = isCompleted ? '#D1FAE5' : isLocked ? '#F1F5F9' : '#EEF2FF';
        
        return (
            <Animatable.View
                animation="fadeInUp"
                delay={index * 50}
                duration={400}
                style={isLargeScreen ? { width: '49%' } : undefined}
            >
                <TouchableOpacity 
                    style={[
                        styles.defiItem, 
                        isLocked && styles.lockedItem,
                        isIPhone && {
                            backgroundColor: '#FFFFFF',
                            borderRadius: 16,
                            padding: 14,
                            marginBottom: 10,
                            shadowColor: '#64748B',
                            shadowOffset: { width: 0, height: 2 },
                            shadowOpacity: 0.06,
                            shadowRadius: 8,
                            elevation: 2,
                        }
                    ]}
                    onPress={() => handleDefiPress(item.id, item.title)}
                    disabled={isLocked}
                    activeOpacity={0.7}
                >
                    {/* Badge avec couleur unie pour iPhone */}
                    {isIPhone ? (
                        <View style={{
                            width: 44,
                            height: 44,
                            borderRadius: 12,
                            backgroundColor: badgeBgColor,
                            justifyContent: 'center',
                            alignItems: 'center',
                        }}>
                            <Text style={{ 
                                fontSize: 14, 
                                fontFamily: 'PlusJakartaSans_700Bold', 
                                color: badgeTextColor 
                            }}>
                                {item.id.toUpperCase().replace('DEFI', 'D')}
                            </Text>
                        </View>
                    ) : (
                        <LinearGradient
                            colors={isCompleted 
                                ? ['rgba(16, 185, 129, 0.25)', 'rgba(16, 185, 129, 0.2)'] as const
                                : isLocked
                                ? ['#9CA3AF', '#6B7280'] as const
                                : ['rgba(59, 130, 246, 0.25)', 'rgba(99, 102, 241, 0.2)'] as const}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={styles.defiBadge}
                        >
                            <Text style={[styles.defiID, { color: badgeTextColor }]}>{item.id.toUpperCase().replace('DEFI', 'D')}</Text>
                        </LinearGradient>
                    )}
                    
                    <View style={styles.defiContent}>
                        <Text style={[
                            styles.defiTitle, 
                            isIPhone && { 
                                fontFamily: 'PlusJakartaSans_600SemiBold', 
                                fontSize: 14, 
                                color: '#1F2937',
                                marginBottom: 4,
                            }
                        ]}>
                            {item.title}
                        </Text>
                        <View style={styles.metaRow}>
                            <View style={[
                                styles.statusBadge, 
                                { backgroundColor: `${statusColor}15` },
                                isIPhone && { borderRadius: 8, paddingHorizontal: 8, paddingVertical: 3 }
                            ]}>
                                <Text style={[
                                    styles.statusText, 
                                    { color: statusColor },
                                    isIPhone && { fontFamily: 'PlusJakartaSans_500Medium', fontSize: 11 }
                                ]}>
                                    {statusText}
                                </Text>
                            </View>
                            {!isLocked && (
                                <Text style={[
                                    styles.xpText,
                                    isIPhone && { fontFamily: 'PlusJakartaSans_500Medium', fontSize: 11, color: '#64748B' }
                                ]}>
                                    {isCompleted ? item.xpValue : 0}/{item.xpValue} XP
                                </Text>
                            )}
                        </View>
                    </View>
                    
                    {!isLocked && (
                        isIPhone ? (
                            <Ionicons name="chevron-forward" size={18} color="#94A3B8" />
                        ) : (
                            <Text style={styles.arrowIcon}>→</Text>
                        )
                    )}
                </TouchableOpacity>
            </Animatable.View>
        );
    };

    const completedCount = defis.filter(d => d.status === 'completed').length;
    const totalCount = defis.length;
    const progressPercent = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;
    const totalXP = completedCount * 100;

    // ============ RENDU iPad (PAYSAGE + PORTRAIT) ============
    const isIPad = isIPadLandscape || isIPadPortrait;
    if (isIPad) {
        const renderIPadDefiItem = ({ item, index }: { item: Defi; index: number }) => {
            const isCompleted = item.status === 'completed';
            const isLocked = item.status === 'locked';
            const statusText = t(`defi.${item.status}`);
            const statusColor = isCompleted ? '#10B981' : isLocked ? '#9CA3AF' : '#4F46E5';
            
            return (
                <Animatable.View
                    animation="fadeInUp"
                    delay={index * 40}
                    duration={350}
                    style={[iPadStyles.defiItemWrapper, isIPadPortrait && { width: '100%', marginBottom: 16 }]}
                >
                    <TouchableOpacity 
                        style={[iPadStyles.defiItem, isLocked && iPadStyles.defiItemLocked]}
                        onPress={() => handleDefiPress(item.id, item.title)}
                        disabled={isLocked}
                        activeOpacity={0.7}
                    >
                        {/* Badge numéro */}
                        <View style={[
                            iPadStyles.defiBadge,
                            { backgroundColor: isCompleted ? '#D1FAE5' : isLocked ? '#F3F4F6' : '#EEF2FF' }
                        ]}>
                            <Text style={[iPadStyles.defiBadgeText, { color: statusColor }]}>
                                {item.id.toUpperCase().replace('DEFI', 'D')}
                            </Text>
                        </View>
                        
                        {/* Contenu */}
                        <View style={iPadStyles.defiContent}>
                            <Text style={[iPadStyles.defiTitle, isLocked && { color: '#9CA3AF' }]} numberOfLines={2}>
                                {item.title}
                            </Text>
                            <View style={iPadStyles.defiMeta}>
                                <View style={[iPadStyles.statusBadge, { backgroundColor: `${statusColor}15` }]}>
                                    <Text style={[iPadStyles.statusText, { color: statusColor }]}>{statusText}</Text>
                                </View>
                                {!isLocked && (
                                    <Text style={iPadStyles.xpText}>
                                        {isCompleted ? item.xpValue : 0}/{item.xpValue} XP
                                    </Text>
                                )}
                            </View>
                        </View>
                        
                        {/* Flèche */}
                        {!isLocked && (
                            <Ionicons name="chevron-forward" size={24} color="#9CA3AF" />
                        )}
                    </TouchableOpacity>
                </Animatable.View>
            );
        };

        return (
            <SafeAreaView style={iPadStyles.safeArea}>
                <View style={iPadStyles.container}>
                    {/* Header compact */}
                    <View style={iPadStyles.header}>
                        <View style={iPadStyles.headerLeft}>
                            <Image
                                source={EXPLORER_AVATARS[explorerGender]}
                                style={iPadStyles.mascot}
                            />
                            <View style={iPadStyles.headerText}>
                                <Text style={iPadStyles.moduleTitle}>{moduleTitle}</Text>
                                <Text style={iPadStyles.moduleSubtitle}>
                                    {completedCount}/{totalCount} {t('modules.defis_completed', 'défis complétés')}
                                </Text>
                            </View>
                        </View>
                        <View style={iPadStyles.headerRight}>
                            <View style={iPadStyles.progressCircle}>
                                <Text style={iPadStyles.progressText}>{Math.round(progressPercent)}%</Text>
                            </View>
                            <View style={iPadStyles.xpBadge}>
                                <Text style={iPadStyles.xpBadgeText}>{totalXP} XP</Text>
                            </View>
                        </View>
                    </View>

                    {/* Liste des défis */}
                    <FlatList
                        key={isIPadLandscape ? 'landscape-2col' : 'portrait-1col'}
                        data={defis}
                        keyExtractor={(item) => item.id}
                        renderItem={renderIPadDefiItem}
                        numColumns={isIPadLandscape ? 2 : 1}
                        columnWrapperStyle={isIPadLandscape ? iPadStyles.row : undefined}
                        contentContainerStyle={iPadStyles.listContent}
                        showsVerticalScrollIndicator={false}
                    />
                </View>
            </SafeAreaView>
        );
    }

    // ============ RENDU STANDARD ============
    return (
        <SafeAreaView style={styles.safeArea}>
            {isLargeScreen ? (
                // iPad/Tablette : Avec gradient ciel (sauf sur Web où on préfère le gris clair pro)
                <LinearGradient
                    colors={isWeb ? ['#F9FAFB', '#F9FAFB'] : ApexTheme2025.gradients.sky}
                    start={ApexTheme2025.gradients.start}
                    end={ApexTheme2025.gradients.end}
                    style={{ flex: 1 }}
                >
                    <View style={[styles.container, { backgroundColor: 'transparent' }]}>
                
                {/* Bouton Retour pour Desktop/Web */}
                {isWeb && (
                    <TouchableOpacity 
                        onPress={() => navigation.goBack()}
                        style={{ 
                            marginBottom: 20, 
                            flexDirection: 'row', 
                            alignItems: 'center',
                            alignSelf: 'flex-start',
                            paddingVertical: 8,
                            paddingHorizontal: 12,
                            backgroundColor: '#FFFFFF',
                            borderRadius: 8,
                            borderWidth: 1,
                            borderColor: '#E5E7EB',
                            shadowColor: '#000',
                            shadowOffset: { width: 0, height: 1 },
                            shadowOpacity: 0.05,
                            shadowRadius: 2,
                        }}
                    >
                        <Text style={{ fontSize: 18, marginRight: 6, color: '#1F2937' }}>←</Text>
                        <Text style={{ fontSize: 15, fontWeight: '600', color: '#1F2937' }}>{t('global.back')}</Text>
                    </TouchableOpacity>
                )}

                {/* NOUVEAU : Bannière de progression premium */}
                <Animatable.View animation="fadeInDown" duration={600} style={{ marginTop: isWeb ? 0 : -16 }}>
                    <LinearGradient
                        colors={
                            progressPercent === 100 
                                ? ['rgba(16, 185, 129, 0.25)', 'rgba(16, 185, 129, 0.2)'] // Vert transparent cohérent
                                : ['rgba(59, 130, 246, 0.25)', 'rgba(99, 102, 241, 0.2)'] // Bleu transparent cohérent
                        }
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={{
                            borderRadius: 24,
                            padding: 20,
                            paddingLeft: 16,
                            marginBottom: 24,
                            overflow: 'hidden',
                            backgroundColor: '#FFFFFF', // Fond blanc pour permettre la transparence
                            borderWidth: 2,
                            borderColor: progressPercent === 100 ? 'rgba(16, 185, 129, 0.3)' : 'rgba(59, 130, 246, 0.3)',
                        }}
                    >
                        {/* Row principale */}
                        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                            {/* Gauche : Mascotte + Titre */}
                            <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                                <Animatable.View 
                                    animation="pulse"
                                    iterationCount="infinite"
                                    duration={2000}
                                >
                                    <Image
                                        source={EXPLORER_AVATARS[explorerGender]}
                                        style={{
                                            width: 70,
                                            height: 70,
                                            resizeMode: 'contain',
                                            marginRight: 12,
                                        }}
                                    />
                                </Animatable.View>
                                
                                <View style={{ flex: 1 }}>
                                    <Text style={{
                                        fontSize: 20,
                                        fontWeight: '800',
                                        color: progressPercent === 100 ? '#10B981' : '#3B82F6', // Couleur cohérente
                                        marginBottom: 4,
                                    }} numberOfLines={2}>
                                        {moduleTitle}
                                    </Text>
                                    <Text style={{
                                        fontSize: 13,
                                        color: progressPercent === 100 ? '#059669' : '#4338CA', // Plus foncé pour lisibilité
                                        fontWeight: '600',
                                    }}>
                                        {progressPercent === 100 
                                            ? t('modules.completed_msg') 
                                            : completedCount === 0
                                            ? t('modules.start_now')
                                            : t('modules.progress_count', { completed: completedCount, total: totalCount })}
                                    </Text>
                                </View>
                            </View>
                            
                            {/* Droite : Cercle de progression + XP */}
                            <View style={{ alignItems: 'center', marginLeft: 12 }}>
                                {/* Cercle de progression */}
                                <View style={{
                                    width: 70,
                                    height: 70,
                                    borderRadius: 35,
                                    backgroundColor: progressPercent === 100 ? 'rgba(16, 185, 129, 0.1)' : 'rgba(59, 130, 246, 0.1)',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    borderWidth: 4,
                                    borderColor: progressPercent === 100 ? 'rgba(16, 185, 129, 0.3)' : 'rgba(59, 130, 246, 0.3)',
                                    marginBottom: 8,
                                }}>
                                    <Text style={{
                                        fontSize: 18,
                                        fontWeight: '800',
                                        color: progressPercent === 100 ? '#10B981' : '#3B82F6',
                                        textAlign: 'center',
                                        includeFontPadding: false, // Android : supprime le padding par défaut
                                        textAlignVertical: 'center', // Android : alignement vertical
                                    }}>
                                        {Math.round(progressPercent)}%
                                    </Text>
                                </View>
                                
                                {/* Badge XP */}
                                <View style={{
                                    backgroundColor: progressPercent === 100 ? 'rgba(16, 185, 129, 0.15)' : 'rgba(59, 130, 246, 0.15)',
                                    borderRadius: 12,
                                    paddingHorizontal: 10,
                                    paddingVertical: 4,
                                }}>
                                    <Text style={{
                                        fontSize: 12,
                                        fontWeight: '700',
                                        color: progressPercent === 100 ? '#10B981' : '#3B82F6',
                                    }}>
                                        {totalXP} XP
                                    </Text>
                                </View>
                            </View>
                        </View>
                        
                        {/* Barre de progression en bas */}
                        <View style={{
                            height: 8,
                            backgroundColor: 'rgba(255, 255, 255, 0.2)',
                            borderRadius: 4,
                            marginTop: 16,
                            overflow: 'hidden',
                        }}>
                            <Animatable.View 
                                animation="slideInLeft"
                                duration={1000}
                                style={{
                                    width: `${progressPercent}%`,
                                    height: '100%',
                                    backgroundColor: '#FFFFFF',
                                    borderRadius: 4,
                                }}
                            />
                        </View>
                    </LinearGradient>
                </Animatable.View>
                
                {/* Header premium web (maintenant en dessous de la bannière) */}
                {isWeb && false && ( // Caché car redondant maintenant
                    <Animatable.View animation="fadeInDown" duration={600}>
                        <Text style={styles.webHeader}>{moduleTitle}</Text>
                    </Animatable.View>
                )}
                
                <View style={styles.statsRow}>
                    <Text style={styles.webSubtitle}>
                        {defis.filter(d => d.status === 'completed').length} / {defis.length} complétés
                    </Text>
                </View>

                <FlatList
                    data={defis}
                    keyExtractor={(item) => item.id}
                    renderItem={renderDefiItem}
                    contentContainerStyle={styles.listContent}
                    numColumns={isLargeScreen ? 2 : 1}
                    key={isLargeScreen ? 'two-col' : 'one-col'}
                    columnWrapperStyle={isLargeScreen ? { gap: 16, justifyContent: 'space-between' } : undefined}
                />
            </View>
                </LinearGradient>
            ) : (
                // Mobile : Premium iPhone
                <View style={[styles.container, isIPhone && { backgroundColor: '#F9FAFB', paddingHorizontal: 18 }]}>
                    
                    {/* Bouton Retour de sécurité pour le Web en mode 'mobile' */}
                    {isWeb && (
                        <TouchableOpacity 
                            onPress={() => navigation.goBack()}
                            style={{ 
                                marginBottom: 20, 
                                flexDirection: 'row', 
                                alignItems: 'center',
                                alignSelf: 'flex-start',
                                padding: 10,
                                backgroundColor: '#F3F4F6',
                                borderRadius: 12,
                                cursor: 'pointer'
                            }}
                        >
                            <Text style={{ fontSize: 20, marginRight: 8 }}>←</Text>
                            <Text style={{ fontSize: 16, fontWeight: '600', color: '#374151' }}>Retour</Text>
                        </TouchableOpacity>
                    )}

                    {/* Bannière de progression premium iPhone */}
                    <Animatable.View animation="fadeInDown" duration={600} style={{ marginTop: isWeb ? 0 : (isIPhone ? 0 : -16) }}>
                        <View
                            style={{
                                borderRadius: isIPhone ? 18 : 24,
                                padding: isIPhone ? 16 : 20,
                                paddingLeft: isIPhone ? 14 : 16,
                                marginBottom: isIPhone ? 18 : 24,
                                overflow: 'hidden',
                                backgroundColor: '#FFFFFF',
                                borderWidth: isIPhone ? 0 : 2,
                                borderColor: progressPercent === 100 ? 'rgba(16, 185, 129, 0.3)' : 'rgba(59, 130, 246, 0.3)',
                                shadowColor: isIPhone ? '#64748B' : 'transparent',
                                shadowOffset: { width: 0, height: isIPhone ? 3 : 0 },
                                shadowOpacity: isIPhone ? 0.08 : 0,
                                shadowRadius: isIPhone ? 10 : 0,
                                elevation: isIPhone ? 3 : 0,
                            }}
                        >
                            {/* Row principale */}
                            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: isIPhone ? 12 : 16 }}>
                                <Text style={{ 
                                    fontSize: isIPhone ? 20 : 28, 
                                    fontWeight: isIPhone ? undefined : '800', 
                                    fontFamily: isIPhone ? 'PlusJakartaSans_700Bold' : undefined,
                                    color: progressPercent === 100 ? '#10B981' : '#4F46E5',
                                }}>
                                    {moduleTitle}
                                </Text>
                            </View>
                            
                            {/* Barre de progression */}
                            <View style={{ 
                                height: isIPhone ? 6 : 8, 
                                backgroundColor: isIPhone ? '#F1F5F9' : 'rgba(0, 0, 0, 0.05)', 
                                borderRadius: isIPhone ? 3 : 4, 
                                overflow: 'hidden',
                                marginBottom: isIPhone ? 10 : 12,
                            }}>
                                <View style={{ 
                                    width: `${progressPercent}%`, 
                                    height: '100%', 
                                    backgroundColor: progressPercent === 100 ? '#10B981' : '#4F46E5',
                                    borderRadius: isIPhone ? 3 : 0,
                                }} />
                            </View>
                            
                            {/* Stats */}
                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                                <Text style={{ 
                                    fontSize: isIPhone ? 12 : 14, 
                                    color: '#64748B', 
                                    fontWeight: isIPhone ? undefined : '600',
                                    fontFamily: isIPhone ? 'PlusJakartaSans_500Medium' : undefined,
                                }}>
                                    {completedCount} / {totalCount} complétés • {totalXP} XP
                                </Text>
                                <Text style={{ 
                                    fontSize: isIPhone ? 15 : 18, 
                                    fontWeight: isIPhone ? undefined : '700', 
                                    fontFamily: isIPhone ? 'PlusJakartaSans_700Bold' : undefined,
                                    color: progressPercent === 100 ? '#10B981' : '#4F46E5',
                                }}>
                                    {Math.round(progressPercent)}%
                                </Text>
                            </View>
                        </View>
                    </Animatable.View>
                    
                    <View style={styles.statsRow}>
                        <Text style={styles.webSubtitle}>
                            {defis.filter(d => d.status === 'completed').length} / {defis.length} complétés
                        </Text>
                    </View>

                    <FlatList
                        data={defis}
                        keyExtractor={(item) => item.id}
                        renderItem={renderDefiItem}
                        contentContainerStyle={styles.listContent}
                    />
                </View>
            )}
        </SafeAreaView>
    );
};

// Styles premium
const styles = StyleSheet.create({
    safeArea: { 
        flex: 1, 
        backgroundColor: '#F9FAFB',
    },
    container: {
        flex: 1,
        width: '100%',
        backgroundColor: 'transparent',
        padding: isWeb ? 40 : 12,
        paddingTop: isWeb ? 40 : 0,
        paddingHorizontal: isWeb ? 60 : 12,
    },
    webHeader: {
        fontSize: PremiumTheme.typography.fontSize.display,
        fontWeight: PremiumTheme.typography.fontWeight.bold,
        marginBottom: PremiumTheme.spacing.sm,
        color: PremiumTheme.colors.darkGray,
    },
    statsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: PremiumTheme.spacing.xl,
    },
    webSubtitle: {
        fontSize: PremiumTheme.typography.fontSize.base,
        color: PremiumTheme.colors.gray,
    },
    xpTotal: {
        flexDirection: 'row',
        alignItems: 'baseline',
        backgroundColor: PremiumTheme.colors.lightGray,
        paddingHorizontal: PremiumTheme.spacing.md,
        paddingVertical: PremiumTheme.spacing.xs,
        borderRadius: PremiumTheme.borderRadius.large,
    },
    xpTotalValue: {
        fontSize: PremiumTheme.typography.fontSize.lg,
        fontWeight: PremiumTheme.typography.fontWeight.bold,
        color: PremiumTheme.colors.orange,
        marginRight: 4,
    },
    xpTotalLabel: {
        fontSize: PremiumTheme.typography.fontSize.xs,
        color: PremiumTheme.colors.gray,
    },
    listContent: {
        paddingBottom: PremiumTheme.spacing.xxxl,
    },
    defiItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: PremiumTheme.spacing.lg,
        backgroundColor: PremiumTheme.colors.white,
        borderRadius: PremiumTheme.borderRadius.xlarge,
        marginBottom: PremiumTheme.spacing.md,
        borderWidth: 1,
        borderColor: 'rgba(0, 0, 0, 0.08)',
        // Ombres cross-platform
        ...(isWeb 
            ? { boxShadow: '0 6px 16px rgba(0, 0, 0, 0.15)' }
            : {
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 6 },
                shadowOpacity: 0.15,
                shadowRadius: 16,
                elevation: 8,
            }
        ),
    },
    lockedItem: {
        opacity: 0.5,
    },
    defiBadge: {
        width: 56,
        height: 56,
        borderRadius: 28,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: PremiumTheme.spacing.md,
    },
    defiID: {
        fontSize: PremiumTheme.typography.fontSize.xl,
        fontWeight: PremiumTheme.typography.fontWeight.bold,
        color: PremiumTheme.colors.white,
    },
    defiContent: {
        flex: 1,
    },
    defiTitle: {
        fontSize: isWeb ? PremiumTheme.typography.fontSize.lg : PremiumTheme.typography.fontSize.base,
        fontWeight: PremiumTheme.typography.fontWeight.semibold,
        color: PremiumTheme.colors.darkGray,
        marginBottom: PremiumTheme.spacing.xs,
    },
    metaRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: PremiumTheme.spacing.sm,
    },
    statusBadge: {
        paddingHorizontal: PremiumTheme.spacing.sm,
        paddingVertical: 4,
        borderRadius: PremiumTheme.borderRadius.small,
    },
    statusText: {
        fontSize: PremiumTheme.typography.fontSize.xs,
        fontWeight: PremiumTheme.typography.fontWeight.semibold,
    },
    xpText: {
        fontSize: PremiumTheme.typography.fontSize.xs,
        color: PremiumTheme.colors.orange,
        fontWeight: PremiumTheme.typography.fontWeight.bold,
    },
    arrowIcon: {
        fontSize: PremiumTheme.typography.fontSize.xxl,
        color: PremiumTheme.colors.gray,
        marginLeft: PremiumTheme.spacing.sm,
    },
});

// ============ STYLES iPad PAYSAGE - Optimisé ============
const iPadStyles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#F9FAFB',
    },
    container: {
        flex: 1,
        paddingHorizontal: 48,
        paddingTop: 24,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 24,
        padding: 28,
        marginBottom: 28,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.1,
        shadowRadius: 16,
        elevation: 8,
    },
    headerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    mascot: {
        width: 80,
        height: 80,
        resizeMode: 'contain',
        marginRight: 20,
    },
    headerText: {
        flex: 1,
    },
    moduleTitle: {
        fontSize: 28,
        fontFamily: 'PlusJakartaSans_700Bold',
        color: '#1F2937',
        marginBottom: 6,
    },
    moduleSubtitle: {
        fontSize: 17,
        fontFamily: 'PlusJakartaSans_500Medium',
        color: '#6B7280',
    },
    headerRight: {
        alignItems: 'center',
        marginLeft: 24,
    },
    progressCircle: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: '#EEF2FF',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 4,
        borderColor: '#4F46E5',
        marginBottom: 10,
    },
    progressText: {
        fontSize: 22,
        fontFamily: 'PlusJakartaSans_700Bold',
        color: '#4F46E5',
    },
    xpBadge: {
        backgroundColor: '#FEF3C7',
        paddingHorizontal: 16,
        paddingVertical: 6,
        borderRadius: 14,
    },
    xpBadgeText: {
        fontSize: 15,
        fontFamily: 'PlusJakartaSans_700Bold',
        color: '#D97706',
    },
    listContent: {
        paddingBottom: 50,
    },
    row: {
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    defiItemWrapper: {
        width: '48%',
    },
    defiItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 24,
        padding: 28,
        minHeight: 130,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.1,
        shadowRadius: 16,
        elevation: 8,
    },
    defiItemLocked: {
        opacity: 0.5,
    },
    defiBadge: {
        width: 64,
        height: 64,
        borderRadius: 32,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 20,
    },
    defiBadgeText: {
        fontSize: 24,
        fontFamily: 'PlusJakartaSans_700Bold',
    },
    defiContent: {
        flex: 1,
    },
    defiTitle: {
        fontSize: 22,
        fontFamily: 'PlusJakartaSans_600SemiBold',
        color: '#1F2937',
        marginBottom: 12,
        lineHeight: 30,
    },
    defiMeta: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    statusBadge: {
        paddingHorizontal: 14,
        paddingVertical: 6,
        borderRadius: 10,
    },
    statusText: {
        fontSize: 16,
        fontFamily: 'PlusJakartaSans_600SemiBold',
    },
    xpText: {
        fontSize: 16,
        fontFamily: 'PlusJakartaSans_700Bold',
        color: '#F59E0B',
    },
});

export default DefiListScreen;
