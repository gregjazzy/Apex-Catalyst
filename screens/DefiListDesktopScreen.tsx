// /screens/DefiListDesktopScreen.tsx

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
import PremiumTheme from '../config/premiumTheme';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width } = Dimensions.get('window');

// Images des avatars explorer
const EXPLORER_AVATARS = {
  male: require('../assets/explorateur-removebg-preview.png'),
  female: require('../assets/Exploratrice-removebg-preview.png'),
};
const isWeb = Platform.OS === 'web';
const MAX_WIDTH = 1100;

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
    const [explorerGender, setExplorerGender] = useState<'male' | 'female'>('male');

    // Charger le genre de l'avatar
    React.useEffect(() => {
        AsyncStorage.getItem('@explorer_gender').then((gender) => {
            if (gender === 'male' || gender === 'female') {
                setExplorerGender(gender);
            }
        });
    }, []);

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
            const params = route.params as any;
            if (params?.defiCompleted) {
                loadDefis();
                navigation.setParams({ defiCompleted: undefined } as any);
            }
        }, [loadDefis, navigation, route.params])
    );

    const handleDefiPress = (defiId: string, defiTitle: string) => {
        navigation.navigate('Defi', { moduleId: moduleId, defiId: defiId, defiTitle: defiTitle });
    };

    // Calculs de progression
    const completedCount = defis.filter(d => d.status === 'completed').length;
    const totalCount = defis.length;
    const progressPercent = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;
    const totalXP = completedCount * 100;

    const renderDefiItem = ({ item, index }: { item: Defi; index: number }) => {
        const isCompleted = item.status === 'completed';
        const isLocked = item.status === 'locked';
        
        const statusText = t(`defi.${item.status}`); 
        
        const badgeGradient = isCompleted 
            ? ['rgba(16, 185, 129, 0.25)', 'rgba(16, 185, 129, 0.2)'] as const
            : isLocked
            ? ['#9CA3AF', '#6B7280'] as const
            : ['rgba(59, 130, 246, 0.25)', 'rgba(99, 102, 241, 0.2)'] as const;
        
        const statusColor = isCompleted ? '#10B981' : isLocked ? '#6B7280' : '#3B82F6';
        const badgeTextColor = isCompleted ? '#10B981' : isLocked ? '#FFFFFF' : '#3B82F6';
        
        return (
            <Animatable.View
                animation="fadeInUp"
                delay={index * 50}
                duration={400}
                style={{ width: '49%' }}
            >
                <TouchableOpacity 
                    style={[styles.defiItem, isLocked && styles.lockedItem]}
                    onPress={() => handleDefiPress(item.id, item.title)}
                    disabled={isLocked}
                    activeOpacity={0.7}
                >
                    <LinearGradient
                        colors={badgeGradient}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.defiBadge}
                    >
                        <Text style={[styles.defiID, { color: badgeTextColor }]}>
                            {item.id.toUpperCase().replace('DEFI', 'D')}
                        </Text>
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
                {/* Bouton retour Desktop */}
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                    activeOpacity={0.7}
                >
                    <Text style={styles.backButtonIcon}>←</Text>
                    <Text style={styles.backButtonText}>{t('global.back')}</Text>
                </TouchableOpacity>

                {/* Bannière de progression premium avec mascotte */}
                <Animatable.View animation="fadeInDown" duration={600}>
                    <LinearGradient
                        colors={
                            progressPercent === 100 
                                ? ['rgba(16, 185, 129, 0.25)', 'rgba(16, 185, 129, 0.2)']
                                : ['rgba(59, 130, 246, 0.25)', 'rgba(99, 102, 241, 0.2)']
                        }
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.headerBanner}
                    >
                        {/* Row principale */}
                        <View style={styles.headerRow}>
                            {/* Gauche : Mascotte + Titre */}
                            <View style={styles.headerLeft}>
                                <Animatable.View 
                                    animation="pulse"
                                    iterationCount="infinite"
                                    duration={2000}
                                >
                                    <Image
                                        source={EXPLORER_AVATARS[explorerGender]}
                                        style={styles.mascot}
                                    />
                                </Animatable.View>
                                
                                <View style={{ flex: 1 }}>
                                    <Text style={[
                                        styles.headerTitle,
                                        { color: progressPercent === 100 ? '#10B981' : '#3B82F6' }
                                    ]} numberOfLines={2}>
                                        {moduleTitle}
                                    </Text>
                                    <Text style={[
                                        styles.headerSubtitle,
                                        { color: progressPercent === 100 ? '#059669' : '#4338CA' }
                                    ]}>
                                        {progressPercent === 100 
                                            ? t('modules.completed_msg') 
                                            : completedCount === 0
                                            ? t('modules.start_now')
                                            : t('modules.progress_count', { completed: completedCount, total: totalCount })}
                                    </Text>
                                </View>
                            </View>
                            
                            {/* Droite : Cercle de progression + XP */}
                            <View style={styles.headerRight}>
                                <View style={[
                                    styles.progressCircle,
                                    { 
                                        backgroundColor: progressPercent === 100 ? 'rgba(16, 185, 129, 0.1)' : 'rgba(59, 130, 246, 0.1)',
                                        borderColor: progressPercent === 100 ? 'rgba(16, 185, 129, 0.3)' : 'rgba(59, 130, 246, 0.3)',
                                    }
                                ]}>
                                    <Text style={[
                                        styles.progressText,
                                        { color: progressPercent === 100 ? '#10B981' : '#3B82F6' }
                                    ]}>
                                        {Math.round(progressPercent)}%
                                    </Text>
                                </View>
                                
                                <View style={[
                                    styles.xpBadge,
                                    { backgroundColor: progressPercent === 100 ? 'rgba(16, 185, 129, 0.15)' : 'rgba(59, 130, 246, 0.15)' }
                                ]}>
                                    <Text style={[
                                        styles.xpBadgeText,
                                        { color: progressPercent === 100 ? '#10B981' : '#3B82F6' }
                                    ]}>
                                        {totalXP} XP
                                    </Text>
                                </View>
                            </View>
                        </View>
                        
                        {/* Barre de progression */}
                        <View style={styles.progressBarContainer}>
                            <View style={[
                                styles.progressBarFill,
                                { 
                                    width: `${progressPercent}%`,
                                    backgroundColor: progressPercent === 100 ? '#10B981' : '#3B82F6',
                                }
                            ]} />
                        </View>
                    </LinearGradient>
                </Animatable.View>
                
                {/* Sous-titre */}
                <View style={styles.statsRow}>
                    <Text style={styles.statsText}>
                        {completedCount} / {totalCount} {t('modules.completed') || 'complétés'}
                    </Text>
                </View>

                {/* Liste des défis en grille 2 colonnes */}
                <FlatList
                    data={defis}
                    keyExtractor={(item) => item.id}
                    renderItem={renderDefiItem}
                    numColumns={2}
                    columnWrapperStyle={styles.row}
                    contentContainerStyle={styles.listContent}
                    showsVerticalScrollIndicator={false}
                />
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: { 
        flex: 1, 
        backgroundColor: '#F9FAFB',
    },
    container: {
        flex: 1,
        width: Math.min(width * 0.9, MAX_WIDTH),
        alignSelf: 'center',
        padding: 40,
    },
    backButton: {
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'flex-start',
        paddingVertical: 8,
        paddingHorizontal: 12,
        marginBottom: 24,
        backgroundColor: '#FFFFFF',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
    },
    backButtonIcon: {
        fontSize: 18,
        color: '#1F2937',
        marginRight: 6,
    },
    backButtonText: {
        fontSize: 15,
        color: '#1F2937',
        fontWeight: '600',
    },
    headerBanner: {
        borderRadius: 24,
        padding: 24,
        marginBottom: 24,
        backgroundColor: '#FFFFFF',
        borderWidth: 2,
        borderColor: 'rgba(59, 130, 246, 0.3)',
    },
    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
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
        marginRight: 16,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: '800',
        marginBottom: 4,
    },
    headerSubtitle: {
        fontSize: 14,
        fontWeight: '600',
    },
    headerRight: {
        alignItems: 'center',
        marginLeft: 16,
    },
    progressCircle: {
        width: 80,
        height: 80,
        borderRadius: 40,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 4,
        marginBottom: 8,
    },
    progressText: {
        fontSize: 20,
        fontWeight: '800',
    },
    xpBadge: {
        borderRadius: 12,
        paddingHorizontal: 12,
        paddingVertical: 4,
    },
    xpBadgeText: {
        fontSize: 14,
        fontWeight: '700',
    },
    progressBarContainer: {
        height: 8,
        backgroundColor: 'rgba(0, 0, 0, 0.1)',
        borderRadius: 4,
        marginTop: 20,
        overflow: 'hidden',
    },
    progressBarFill: {
        height: '100%',
        borderRadius: 4,
    },
    statsRow: {
        marginBottom: 20,
    },
    statsText: {
        fontSize: 16,
        color: '#6B7280',
    },
    row: {
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    listContent: {
        paddingBottom: 40,
    },
    defiItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 20,
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        borderWidth: 1,
        borderColor: 'rgba(0, 0, 0, 0.08)',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 6,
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
        marginRight: 16,
    },
    defiID: {
        fontSize: 20,
        fontWeight: '700',
    },
    defiContent: {
        flex: 1,
    },
    defiTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1F2937',
        marginBottom: 6,
    },
    metaRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    statusBadge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 6,
    },
    statusText: {
        fontSize: 12,
        fontWeight: '600',
    },
    xpText: {
        fontSize: 12,
        color: '#F59E0B',
        fontWeight: '700',
    },
    arrowIcon: {
        fontSize: 24,
        color: '#9CA3AF',
        marginLeft: 8,
    },
});

export default DefiListDesktopScreen;
