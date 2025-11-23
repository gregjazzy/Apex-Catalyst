// /screens/DefiListDesktopScreen.tsx

import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, Platform, Dimensions, TouchableOpacity, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';
import * as Animatable from 'react-native-animatable';
import { useTranslation } from 'react-i18next';
import { useFocusEffect } from '@react-navigation/native';
import { Defi, fetchModulesWithProgress } from '../services/dataService';
import { useAuth } from '../hooks/useAuth';
import PremiumTheme from '../config/premiumTheme';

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

const DefiListDesktopScreen: React.FC<DefiListScreenProps> = ({ navigation, route }) => {
    const { t } = useTranslation();
    const { user } = useAuth();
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

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                {/* Bouton retour pour Desktop */}
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                >
                    <Text style={styles.backButtonIcon}>←</Text>
                    <Text style={styles.backButtonText}>{t('global.back')}</Text>
                </TouchableOpacity>

                {/* Header premium */}
                {isWeb && (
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
                />
            </View>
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
        width: isWeb ? Math.min(width * 0.9, MAX_WIDTH) : '100%',
        alignSelf: 'center',
        backgroundColor: 'transparent',
        padding: isWeb ? 40 : 20,
    },
    backButton: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: PremiumTheme.spacing.lg,
        alignSelf: 'flex-start',
    },
    backButtonIcon: {
        fontSize: 24,
        color: PremiumTheme.colors.primary,
        marginRight: PremiumTheme.spacing.xs,
    },
    backButtonText: {
        fontSize: PremiumTheme.typography.fontSize.base,
        color: PremiumTheme.colors.primary,
        fontWeight: PremiumTheme.typography.fontWeight.semibold,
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

export default DefiListDesktopScreen;
