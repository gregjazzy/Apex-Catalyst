import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    ActivityIndicator,
    Platform,
    useWindowDimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../hooks/useAuth';
import { useResponsive } from '../hooks/useResponsive';
import {
    getXPLeaderboard,
    getStreakLeaderboard,
    getSpeedDrillRecords,
    getCurrentUserHallOfFameStats,
    LeaderboardEntry,
    StreakLeader,
    SpeedDrillRecord,
} from '../services/dataService';

type TabType = 'xp' | 'streaks';

interface HallOfFameScreenProps {
    route?: {
        params?: {
            initialTab?: TabType;
        };
    };
}

const HallOfFameScreen: React.FC<HallOfFameScreenProps> = ({ route }) => {
    const { t } = useTranslation();
    const navigation = useNavigation();
    const { user } = useAuth();
    const { width, height } = useWindowDimensions();
    const isIPadLandscape = Platform.OS === 'ios' && width > 900 && width > height;
    const isIPadPortrait = Platform.OS === 'ios' && width >= 768 && height > width && !isIPadLandscape;
    const [loading, setLoading] = useState(true);
    const [selectedTab, setSelectedTab] = useState<TabType>(route?.params?.initialTab || 'xp');
    const [xpLeaderboard, setXpLeaderboard] = useState<LeaderboardEntry[]>([]);
    const [streakLeaderboard, setStreakLeaderboard] = useState<StreakLeader[]>([]);
    const [speedRecords, setSpeedRecords] = useState<SpeedDrillRecord[]>([]);
    const [userStats, setUserStats] = useState<any>(null);

    useEffect(() => {
        loadData();
    }, [user]);

    const loadData = async () => {
        if (!user) return;
        try {
            setLoading(true);
            const [xpData, streakData, speedData, userStatsData] = await Promise.all([
                getXPLeaderboard(user.id),
                getStreakLeaderboard(),
                getSpeedDrillRecords(),
                getCurrentUserHallOfFameStats(user.id),
            ]);
            setXpLeaderboard(xpData);
            setStreakLeaderboard(streakData);
            setSpeedRecords(speedData);
            setUserStats(userStatsData);
        } catch (error) {
            console.error('Erreur chargement Hall of Fame:', error);
        } finally {
            setLoading(false);
        }
    };

    const renderXPLeaderboard = () => (
        <View style={styles.leaderboardContainer}>
            {xpLeaderboard.map((entry, index) => {
                const isCurrentUser = entry.user_id === user?.id;
                const medalColors = ['#FFD700', '#C0C0C0', '#CD7F32'];
                const hasMedal = index < 3;
                
                return (
                    <View
                        key={entry.user_id}
                        style={[
                            styles.leaderboardRow,
                            isCurrentUser && styles.currentUserRow,
                            isIPadLandscape && { 
                                paddingVertical: 20, 
                                paddingHorizontal: 28,
                                borderRadius: 20,
                                marginBottom: 14
                            }
                        ]}
                    >
                        {hasMedal ? (
                            <View style={[
                                isIPadLandscape && { 
                                    width: 52, 
                                    height: 52, 
                                    borderRadius: 26, 
                                    backgroundColor: medalColors[index],
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    marginRight: 18
                                }
                            ]}>
                                <Ionicons 
                                    name="trophy" 
                                    size={isIPadLandscape ? 28 : 24} 
                                    color={isIPadLandscape ? '#FFFFFF' : medalColors[index]} 
                                />
                            </View>
                        ) : (
                            <Text style={[
                                styles.rank, 
                                isIPadLandscape && { 
                                    fontSize: 22, 
                                    width: 52, 
                                    fontFamily: 'PlusJakartaSans_700Bold',
                                    color: '#FFFFFF'
                                }
                            ]}>
                                #{entry.rank}
                            </Text>
                        )}
                        <View style={styles.userInfo}>
                            <Text style={[
                                styles.userName, 
                                isCurrentUser && styles.currentUserText, 
                                isIPadLandscape && { fontSize: 20, fontFamily: 'PlusJakartaSans_700Bold' }
                            ]}>
                                {entry.user_name} {isCurrentUser && '(Toi)'}
                            </Text>
                            <Text style={[
                                styles.userSubtext, 
                                isIPadLandscape && { fontSize: 15, fontFamily: 'PlusJakartaSans_400Regular' }
                            ]}>
                                {entry.completed_modules} {t('hall_of_fame.modules_completed')}
                            </Text>
                        </View>
                        <View style={isIPadLandscape ? { 
                            backgroundColor: 'rgba(255,255,255,0.2)', 
                            paddingHorizontal: 16, 
                            paddingVertical: 10, 
                            borderRadius: 12 
                        } : undefined}>
                            <Text style={[
                                styles.userXP, 
                                isCurrentUser && styles.currentUserText, 
                                isIPadLandscape && { fontSize: 20, fontFamily: 'PlusJakartaSans_800ExtraBold' }
                            ]}>
                                {entry.xp} XP
                            </Text>
                        </View>
                    </View>
                );
            })}
        </View>
    );

    const renderStreakLeaderboard = () => (
        <View style={styles.leaderboardContainer}>
            {streakLeaderboard.map((entry, index) => {
                const isCurrentUser = entry.user_id === user?.id;
                const hasMedal = index < 3;
                const medalColors = ['#FFD700', '#C0C0C0', '#CD7F32'];
                
                return (
                    <View
                        key={entry.user_id}
                        style={[
                            styles.leaderboardRow,
                            isCurrentUser && styles.currentUserRow,
                            isIPadLandscape && { 
                                paddingVertical: 20, 
                                paddingHorizontal: 28,
                                borderRadius: 20,
                                marginBottom: 14
                            }
                        ]}
                    >
                        {hasMedal ? (
                            <View style={[
                                isIPadLandscape && { 
                                    width: 52, 
                                    height: 52, 
                                    borderRadius: 26, 
                                    backgroundColor: medalColors[index],
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    marginRight: 18
                                }
                            ]}>
                                <Ionicons 
                                    name="flame" 
                                    size={isIPadLandscape ? 28 : 24} 
                                    color={isIPadLandscape ? '#FFFFFF' : medalColors[index]} 
                                />
                            </View>
                        ) : (
                            <Text style={[
                                styles.rank, 
                                isIPadLandscape && { 
                                    fontSize: 22, 
                                    width: 52, 
                                    fontFamily: 'PlusJakartaSans_700Bold',
                                    color: '#FFFFFF'
                                }
                            ]}>
                                #{index + 1}
                            </Text>
                        )}
                        <View style={styles.userInfo}>
                            <Text style={[
                                styles.userName, 
                                isCurrentUser && styles.currentUserText, 
                                isIPadLandscape && { fontSize: 20, fontFamily: 'PlusJakartaSans_700Bold' }
                            ]}>
                                {entry.user_name} {isCurrentUser && '(Toi)'}
                            </Text>
                            <Text style={[
                                styles.userSubtext, 
                                isIPadLandscape && { fontSize: 15, fontFamily: 'PlusJakartaSans_400Regular' }
                            ]}>
                                🔥 {t('hall_of_fame.current')}: {entry.current_streak} {t('hall_of_fame.days')}
                            </Text>
                        </View>
                        <View style={isIPadLandscape ? { 
                            backgroundColor: 'rgba(255,140,0,0.3)', 
                            paddingHorizontal: 16, 
                            paddingVertical: 10, 
                            borderRadius: 12 
                        } : undefined}>
                            <Text style={[
                                styles.userXP, 
                                isCurrentUser && styles.currentUserText, 
                                isIPadLandscape && { fontSize: 20, fontFamily: 'PlusJakartaSans_800ExtraBold' }
                            ]}>
                                🔥 {entry.longest_streak}
                            </Text>
                        </View>
                    </View>
                );
            })}
        </View>
    );

    const renderSpeedRecords = () => (
        <View style={styles.leaderboardContainer}>
            {speedRecords.map((record, index) => {
                const isCurrentUser = record.user_id === user?.id;
                const operationEmoji = 
                    record.operation_type === 'Multiplication' ? '✖️' :
                    record.operation_type === 'Division' ? '➗' :
                    record.operation_type === 'Addition' ? '➕' : '➖';
                
                return (
                    <View
                        key={`${record.user_id}-${record.operation_type}`}
                        style={[
                            styles.leaderboardRow,
                            isCurrentUser && styles.currentUserRow,
                        ]}
                    >
                        <Text style={styles.rank}>{operationEmoji}</Text>
                        <View style={styles.userInfo}>
                            <Text style={[styles.userName, isCurrentUser && styles.currentUserText]}>
                                {record.user_name} {isCurrentUser && '(Toi)'}
                            </Text>
                            <Text style={styles.userSubtext}>
                                {t(`hall_of_fame.${record.operation_type.toLowerCase()}`)}
                            </Text>
                        </View>
                        <Text style={[styles.userXP, isCurrentUser && styles.currentUserText]}>
                            ⚡ {record.best_time}s
                        </Text>
                    </View>
                );
            })}
        </View>
    );

    if (loading) {
        return (
            <LinearGradient colors={['#667eea', '#764ba2']} style={styles.container}>
                <ActivityIndicator size="large" color="#fff" />
            </LinearGradient>
        );
    }

    // LAYOUT iPad PAYSAGE
    // Layout iPad (paysage ET portrait)
    const isIPad = isIPadLandscape || isIPadPortrait;
    if (isIPad) {
        return (
            <LinearGradient colors={['#667eea', '#764ba2']} style={[styles.container, { paddingTop: 20 }]}>
                {/* Header pleine largeur */}
                <View style={{ 
                    flexDirection: 'row', 
                    alignItems: 'center', 
                    justifyContent: 'space-between',
                    paddingHorizontal: 40,
                    paddingVertical: 16,
                    marginBottom: 20
                }}>
                    <TouchableOpacity 
                        onPress={() => navigation.goBack()} 
                        style={{ 
                            width: 52, 
                            height: 52, 
                            borderRadius: 16, 
                            backgroundColor: 'rgba(255,255,255,0.2)',
                            justifyContent: 'center',
                            alignItems: 'center'
                        }}
                    >
                        <Ionicons name="chevron-back" size={28} color="#FFFFFF" />
                    </TouchableOpacity>
                    
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <Ionicons name="trophy" size={36} color="#FFD700" style={{ marginRight: 12 }} />
                        <Text style={{ 
                            fontSize: 32, 
                            fontFamily: 'PlusJakartaSans_800ExtraBold', 
                            color: '#FFFFFF' 
                        }}>
                            {t('hall_of_fame.title')}
                        </Text>
                    </View>
                    
                    <View style={{ width: 52 }} />
                </View>

                {/* Contenu 2 colonnes (paysage) ou 1 colonne (portrait) */}
                <View style={{ flex: 1, flexDirection: isIPadLandscape ? 'row' : 'column', paddingHorizontal: 32, gap: 24 }}>
                    {/* Stats + Tabs */}
                    <View style={{ width: isIPadLandscape ? 320 : '100%' }}>
                        {/* User Stats Card */}
                        {userStats && (
                            <View style={{ 
                                backgroundColor: 'rgba(255,255,255,0.15)', 
                                borderRadius: 24, 
                                padding: 28,
                                marginBottom: 24
                            }}>
                                <Text style={{ 
                                    fontSize: 20, 
                                    fontFamily: 'PlusJakartaSans_700Bold', 
                                    color: '#FFFFFF',
                                    marginBottom: 20,
                                    textAlign: 'center'
                                }}>
                                    {t('hall_of_fame.your_stats')}
                                </Text>
                                
                                <View style={{ gap: 16 }}>
                                    <View style={{ 
                                        backgroundColor: 'rgba(255,255,255,0.1)', 
                                        borderRadius: 16, 
                                        padding: 20,
                                        flexDirection: 'row',
                                        alignItems: 'center',
                                        justifyContent: 'space-between'
                                    }}>
                                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                            <Ionicons name="podium" size={28} color="#FFD700" style={{ marginRight: 12 }} />
                                            <Text style={{ fontSize: 16, fontFamily: 'PlusJakartaSans_500Medium', color: '#FFFFFF' }}>
                                                {t('hall_of_fame.xp_rank')}
                                            </Text>
                                        </View>
                                        <Text style={{ fontSize: 28, fontFamily: 'PlusJakartaSans_800ExtraBold', color: '#FFD700' }}>
                                            #{userStats.xpRank}
                                        </Text>
                                    </View>
                                    
                                    <View style={{ 
                                        backgroundColor: 'rgba(255,255,255,0.1)', 
                                        borderRadius: 16, 
                                        padding: 20,
                                        flexDirection: 'row',
                                        alignItems: 'center',
                                        justifyContent: 'space-between'
                                    }}>
                                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                            <Ionicons name="star" size={28} color="#A78BFA" style={{ marginRight: 12 }} />
                                            <Text style={{ fontSize: 16, fontFamily: 'PlusJakartaSans_500Medium', color: '#FFFFFF' }}>
                                                XP Total
                                            </Text>
                                        </View>
                                        <Text style={{ fontSize: 28, fontFamily: 'PlusJakartaSans_800ExtraBold', color: '#A78BFA' }}>
                                            {userStats.xp}
                                        </Text>
                                    </View>
                                    
                                    <View style={{ 
                                        backgroundColor: 'rgba(255,255,255,0.1)', 
                                        borderRadius: 16, 
                                        padding: 20,
                                        flexDirection: 'row',
                                        alignItems: 'center',
                                        justifyContent: 'space-between'
                                    }}>
                                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                            <Ionicons name="flame" size={28} color="#F97316" style={{ marginRight: 12 }} />
                                            <Text style={{ fontSize: 16, fontFamily: 'PlusJakartaSans_500Medium', color: '#FFFFFF' }}>
                                                {t('hall_of_fame.best_streak')}
                                            </Text>
                                        </View>
                                        <Text style={{ fontSize: 28, fontFamily: 'PlusJakartaSans_800ExtraBold', color: '#F97316' }}>
                                            {userStats.longestStreak}
                                        </Text>
                                    </View>
                                </View>
                            </View>
                        )}

                        {/* Tabs verticaux */}
                        <View style={{ gap: 12 }}>
                            <TouchableOpacity
                                style={{ 
                                    backgroundColor: selectedTab === 'xp' ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.1)',
                                    borderRadius: 16,
                                    padding: 20,
                                    flexDirection: 'row',
                                    alignItems: 'center'
                                }}
                                onPress={() => setSelectedTab('xp')}
                            >
                                <Ionicons name="trophy" size={28} color={selectedTab === 'xp' ? '#FFD700' : '#FFFFFF'} style={{ marginRight: 14 }} />
                                <Text style={{ 
                                    fontSize: 18, 
                                    fontFamily: selectedTab === 'xp' ? 'PlusJakartaSans_700Bold' : 'PlusJakartaSans_500Medium', 
                                    color: '#FFFFFF' 
                                }}>
                                    {t('hall_of_fame.xp_tab')}
                                </Text>
                            </TouchableOpacity>
                            
                            <TouchableOpacity
                                style={{ 
                                    backgroundColor: selectedTab === 'streaks' ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.1)',
                                    borderRadius: 16,
                                    padding: 20,
                                    flexDirection: 'row',
                                    alignItems: 'center'
                                }}
                                onPress={() => setSelectedTab('streaks')}
                            >
                                <Ionicons name="flame" size={28} color={selectedTab === 'streaks' ? '#F97316' : '#FFFFFF'} style={{ marginRight: 14 }} />
                                <Text style={{ 
                                    fontSize: 18, 
                                    fontFamily: selectedTab === 'streaks' ? 'PlusJakartaSans_700Bold' : 'PlusJakartaSans_500Medium', 
                                    color: '#FFFFFF' 
                                }}>
                                    {t('hall_of_fame.streaks_tab')}
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Colonne droite - Leaderboard */}
                    <ScrollView 
                        style={{ flex: 1 }} 
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={{ paddingBottom: 40 }}
                    >
                        {selectedTab === 'xp' && renderXPLeaderboard()}
                        {selectedTab === 'streaks' && renderStreakLeaderboard()}
                    </ScrollView>
                </View>
            </LinearGradient>
        );
    }

    // LAYOUT MOBILE (original)
    return (
        <LinearGradient colors={['#667eea', '#764ba2']} style={styles.container}>
            <View style={Platform.OS === 'web' ? styles.webContainer : { flex: 1 }}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="chevron-back" size={24} color="#FFFFFF" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>🏆 {t('hall_of_fame.title')}</Text>
                <View style={styles.placeholder} />
            </View>

            {/* User Stats Card */}
            {userStats && (
                <View style={styles.userStatsCard}>
                    <Text style={styles.userStatsTitle}>{t('hall_of_fame.your_stats')}</Text>
                    <View style={styles.userStatsGrid}>
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>#{userStats.xpRank}</Text>
                            <Text style={styles.statLabel}>{t('hall_of_fame.xp_rank')}</Text>
                        </View>
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>{userStats.xp}</Text>
                            <Text style={styles.statLabel}>XP</Text>
                        </View>
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>🔥 {userStats.longestStreak}</Text>
                            <Text style={styles.statLabel}>{t('hall_of_fame.best_streak')}</Text>
                        </View>
                    </View>
                </View>
            )}

            {/* Tabs */}
            <View style={styles.tabsContainer}>
                <TouchableOpacity
                    style={[styles.tab, selectedTab === 'xp' && styles.tabActive]}
                    onPress={() => setSelectedTab('xp')}
                >
                    <Text style={[styles.tabText, selectedTab === 'xp' && styles.tabTextActive]}>
                        🏆 {t('hall_of_fame.xp_tab')}
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.tab, selectedTab === 'streaks' && styles.tabActive]}
                    onPress={() => setSelectedTab('streaks')}
                >
                    <Text style={[styles.tabText, selectedTab === 'streaks' && styles.tabTextActive]}>
                        🔥 {t('hall_of_fame.streaks_tab')}
                    </Text>
                </TouchableOpacity>
            </View>

            {/* Content */}
            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                {selectedTab === 'xp' && renderXPLeaderboard()}
                {selectedTab === 'streaks' && renderStreakLeaderboard()}
            </ScrollView>
            </View>
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 50,
    },
    webContainer: {
        flex: 1,
        width: '100%',
        maxWidth: 1200,
        alignSelf: 'center',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        marginBottom: 20,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.2)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    backButtonText: {
        color: '#fff',
        fontSize: 24,
        fontWeight: 'bold',
    },
    headerTitle: {
        color: '#fff',
        fontSize: 24,
        fontWeight: 'bold',
    },
    placeholder: {
        width: 40,
    },
    userStatsCard: {
        backgroundColor: 'rgba(255,255,255,0.15)',
        marginHorizontal: 20,
        padding: 20,
        borderRadius: 20,
        marginBottom: 20,
    },
    userStatsTitle: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 15,
        textAlign: 'center',
    },
    userStatsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-around',
    },
    statItem: {
        alignItems: 'center',
        minWidth: '40%',
        marginBottom: 10,
    },
    statValue: {
        color: '#FFD700',
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    statLabel: {
        color: '#fff',
        fontSize: 12,
        opacity: 0.8,
    },
    tabsContainer: {
        flexDirection: 'row',
        marginHorizontal: 20,
        marginBottom: 20,
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderRadius: 15,
        padding: 5,
    },
    tab: {
        flex: 1,
        paddingVertical: 10,
        alignItems: 'center',
        borderRadius: 10,
    },
    tabActive: {
        backgroundColor: 'rgba(255,255,255,0.3)',
    },
    tabText: {
        color: '#fff',
        fontSize: 14,
        opacity: 0.7,
    },
    tabTextActive: {
        opacity: 1,
        fontWeight: 'bold',
    },
    content: {
        flex: 1,
        paddingHorizontal: 20,
    },
    leaderboardContainer: {
        paddingBottom: 30,
    },
    leaderboardRow: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderRadius: 15,
        padding: 15,
        marginBottom: 10,
    },
    currentUserRow: {
        backgroundColor: 'rgba(255, 215, 0, 0.2)',
        borderWidth: 2,
        borderColor: '#FFD700',
    },
    rank: {
        fontSize: 24,
        marginRight: 15,
        minWidth: 40,
        textAlign: 'center',
    },
    userInfo: {
        flex: 1,
    },
    userName: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 3,
    },
    currentUserText: {
        color: '#FFD700',
    },
    userSubtext: {
        color: '#fff',
        fontSize: 12,
        opacity: 0.7,
    },
    userXP: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
});

export default HallOfFameScreen;

