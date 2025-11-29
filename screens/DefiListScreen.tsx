// /screens/DefiListScreen.tsx

import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, Platform, Dimensions, TouchableOpacity, FlatList, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';
import * as Animatable from 'react-native-animatable';
import { useTranslation } from 'react-i18next';
import { useFocusEffect } from '@react-navigation/native';
import { Defi, fetchModulesWithProgress } from '../services/dataService';
import { useAuth } from '../hooks/useAuth';
import { useResponsive } from '../hooks/useResponsive';
import PremiumTheme from '../config/premiumTheme';
import { ApexTheme2025 } from '../config/premiumTheme2025';

const { width } = Dimensions.get('window');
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
        
        // Gradients selon le statut - TRANSPARENT comme les cartes de module
        const badgeGradient = isCompleted 
            ? ['rgba(16, 185, 129, 0.25)', 'rgba(16, 185, 129, 0.2)'] as const // Vert transparent
            : isLocked
            ? ['#9CA3AF', '#6B7280'] as const
            : ['rgba(59, 130, 246, 0.25)', 'rgba(99, 102, 241, 0.2)'] as const; // Bleu transparent
        
        const statusColor = isCompleted ? '#10B981' : isLocked ? '#6B7280' : '#3B82F6';
        const badgeTextColor = isCompleted ? '#10B981' : isLocked ? '#FFFFFF' : '#3B82F6'; // Texte coloré sauf pour locked
        
        return (
            <Animatable.View
                animation="fadeInUp"
                delay={index * 50}
                duration={400}
                style={isLargeScreen ? { width: '49%' } : undefined}
            >
                <TouchableOpacity 
                    style={[styles.defiItem, isLocked && styles.lockedItem]}
                    onPress={() => handleDefiPress(item.id, item.title)}
                    disabled={isLocked}
                    activeOpacity={0.7}
                >
                    {/* Badge avec gradient */}
                    <LinearGradient
                        colors={badgeGradient}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.defiBadge}
                    >
                        <Text style={[styles.defiID, { color: badgeTextColor }]}>{item.id.toUpperCase().replace('DEFI', 'D')}</Text>
                    </LinearGradient>
                    
                    <View style={styles.defiContent}>
                        <Text style={styles.defiTitle}>{item.title}</Text>
                        <View style={styles.metaRow}>
                            <View style={[styles.statusBadge, { backgroundColor: `${statusColor}15` }]}>
                                <Text style={[styles.statusText, { color: statusColor }]}>
                                    {statusText}
                                </Text>
                            </View>
                            {!isLocked && (
                                <Text style={styles.xpText}>
                                    {isCompleted ? item.xpValue : 0}/{item.xpValue} XP
                                </Text>
                            )}
                        </View>
                    </View>
                    
                    {!isLocked && (
                        <Text style={styles.arrowIcon}>→</Text>
                    )}
                </TouchableOpacity>
            </Animatable.View>
        );
    };

    const completedCount = defis.filter(d => d.status === 'completed').length;
    const totalCount = defis.length;
    const progressPercent = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;
    const totalXP = completedCount * 100;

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
                                        source={require('../assets/explorer-mascot.png')}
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
                // Mobile : Sans gradient
                <View style={styles.container}>
                    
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
                                backgroundColor: '#F3F4F6', // Gris clair pour contraster sur fond blanc
                                borderRadius: 12,
                                cursor: 'pointer'
                            }}
                        >
                            <Text style={{ fontSize: 20, marginRight: 8 }}>←</Text>
                            <Text style={{ fontSize: 16, fontWeight: '600', color: '#374151' }}>Retour</Text>
                        </TouchableOpacity>
                    )}

                    {/* NOUVEAU : Bannière de progression premium */}
                    <Animatable.View animation="fadeInDown" duration={600} style={{ marginTop: isWeb ? 0 : -16 }}>
                        <LinearGradient
                            colors={
                                progressPercent === 100 
                                    ? ['rgba(16, 185, 129, 0.25)', 'rgba(16, 185, 129, 0.2)']
                                    : ['rgba(59, 130, 246, 0.25)', 'rgba(99, 102, 241, 0.2)']
                            }
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={{
                                borderRadius: 24,
                                padding: 20,
                                paddingLeft: 16,
                                marginBottom: 24,
                                overflow: 'hidden',
                                backgroundColor: '#FFFFFF',
                                borderWidth: 2,
                                borderColor: progressPercent === 100 ? 'rgba(16, 185, 129, 0.3)' : 'rgba(59, 130, 246, 0.3)',
                            }}
                        >
                            {/* Row principale */}
                            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                                <Text style={{ 
                                    fontSize: 28, 
                                    fontWeight: '800', 
                                    color: progressPercent === 100 ? '#10B981' : '#3B82F6',
                                }}>
                                    {moduleTitle}
                                </Text>
                            </View>
                            
                            {/* Barre de progression */}
                            <View style={{ 
                                height: 8, 
                                backgroundColor: 'rgba(0, 0, 0, 0.05)', 
                                borderRadius: 4, 
                                overflow: 'hidden',
                                marginBottom: 12,
                            }}>
                                <View style={{ 
                                    width: `${progressPercent}%`, 
                                    height: '100%', 
                                    backgroundColor: progressPercent === 100 ? '#10B981' : '#3B82F6',
                                }} />
                            </View>
                            
                            {/* Stats */}
                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                                <Text style={{ fontSize: 14, color: '#6B7280', fontWeight: '600' }}>
                                    {completedCount} / {totalCount} complétés • {totalXP} XP
                                </Text>
                                <Text style={{ 
                                    fontSize: 18, 
                                    fontWeight: '700', 
                                    color: progressPercent === 100 ? '#10B981' : '#3B82F6',
                                }}>
                                    {Math.round(progressPercent)}%
                                </Text>
                            </View>
                        </LinearGradient>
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

export default DefiListScreen;
