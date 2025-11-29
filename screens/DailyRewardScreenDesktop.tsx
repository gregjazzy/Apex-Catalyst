import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';
import * as Animatable from 'react-native-animatable';
import { useTranslation } from 'react-i18next';

type DailyRewardScreenProps = NativeStackScreenProps<any, 'DailyReward'>;

const DailyRewardScreen: React.FC<DailyRewardScreenProps> = ({ navigation, route }) => {
    const { t } = useTranslation();
    const { xpEarned } = route.params as { xpEarned: number };

    const handleContinue = () => {
        navigation.navigate('Explorer');
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <LinearGradient
                colors={['#4F46E5', '#7C3AED']}
                style={styles.gradient}
            >
                <View style={styles.container}>
                    {/* Animation celebration */}
                    <Animatable.View
                        animation="bounceIn"
                        duration={1000}
                        style={styles.celebrationContainer}
                    >
                        <Text style={styles.celebrationEmoji}>🎉</Text>
                    </Animatable.View>

                    {/* Titre */}
                    <Animatable.View
                        animation="fadeInUp"
                        delay={300}
                        duration={800}
                    >
                        <Text style={styles.title}>{t('daily_reward.congrats')}</Text>
                        <Text style={styles.subtitle}>{t('daily_reward.completed_msg')}</Text>
                    </Animatable.View>

                    {/* XP Badge */}
                    <Animatable.View
                        animation="zoomIn"
                        delay={600}
                        duration={800}
                        style={styles.xpContainer}
                    >
                        <View style={styles.xpBadge}>
                            <Text style={styles.xpValue}>+{xpEarned}</Text>
                            <Text style={styles.xpLabel}>XP</Text>
                        </View>
                    </Animatable.View>

                    {/* Encouragement */}
                    <Animatable.View
                        animation="fadeInUp"
                        delay={900}
                        duration={800}
                        style={styles.encouragementContainer}
                    >
                        <Text style={styles.encouragementText}>
                            {t('daily_reward.encouragement_title')}
                        </Text>
                        <Text style={styles.encouragementSubtext}>
                            {t('daily_reward.encouragement_subtitle')}
                        </Text>
                    </Animatable.View>

                    {/* Bouton continuer */}
                    <Animatable.View
                        animation="fadeInUp"
                        delay={1200}
                        duration={800}
                        style={styles.buttonContainer}
                    >
                        <TouchableOpacity
                            style={styles.continueButton}
                            onPress={handleContinue}
                            activeOpacity={0.8}
                        >
                            <Text style={styles.continueButtonText}>
                                {t('daily_reward.continue_button')}
                            </Text>
                        </TouchableOpacity>
                    </Animatable.View>
                </View>
            </LinearGradient>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: { flex: 1 },
    gradient: { flex: 1 },
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    celebrationContainer: {
        marginBottom: 32,
    },
    celebrationEmoji: {
        fontSize: 120,
    },
    title: {
        fontSize: 48,
        fontWeight: 'bold',
        color: '#fff',
        textAlign: 'center',
        marginBottom: 12,
    },
    subtitle: {
        fontSize: 18,
        color: 'rgba(255,255,255,0.9)',
        textAlign: 'center',
        marginBottom: 48,
    },
    xpContainer: {
        marginBottom: 48,
    },
    xpBadge: {
        backgroundColor: 'rgba(255,255,255,0.2)',
        borderRadius: 100,
        paddingVertical: 24,
        paddingHorizontal: 48,
        borderWidth: 4,
        borderColor: 'rgba(255,255,255,0.3)',
        alignItems: 'center',
    },
    xpValue: {
        fontSize: 64,
        fontWeight: 'bold',
        color: '#fff',
    },
    xpLabel: {
        fontSize: 24,
        fontWeight: '600',
        color: 'rgba(255,255,255,0.9)',
        marginTop: 4,
    },
    encouragementContainer: {
        alignItems: 'center',
        marginBottom: 48,
    },
    encouragementText: {
        fontSize: 24,
        fontWeight: '600',
        color: '#fff',
        textAlign: 'center',
        marginBottom: 8,
    },
    encouragementSubtext: {
        fontSize: 16,
        color: 'rgba(255,255,255,0.8)',
        textAlign: 'center',
    },
    buttonContainer: {
        width: '100%',
        maxWidth: 400, // Added maxWidth for nicer desktop button
    },
    continueButton: {
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 18,
        alignItems: 'center',
    },
    continueButtonText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#4F46E5',
    },
});

export default DailyRewardScreen;
