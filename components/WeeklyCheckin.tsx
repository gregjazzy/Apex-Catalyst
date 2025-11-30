// components/WeeklyCheckin.tsx - Composant de check-in quotidien pour les défis hebdomadaires

import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated, TextInput, Platform, KeyboardAvoidingView, useWindowDimensions } from 'react-native';
import { useTranslation } from 'react-i18next';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

// Structure d'un check-in avec note optionnelle
export interface DailyCheckinEntry {
    date: string;      // Format YYYY-MM-DD
    note?: string;     // Note optionnelle de l'enfant
}

interface WeeklyCheckinProps {
    challengeId: string;
    checkins: DailyCheckinEntry[]; // Array de check-ins avec notes
    onCheckin: (note?: string) => Promise<void>;
    weekStartDate: Date; // Date de début de la semaine (dimanche)
}

const DAYS_FR = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];
const DAYS_EN = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

// Helper pour formater une date en local (évite les décalages UTC)
const formatDateLocal = (date: Date): string => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
};

export const WeeklyCheckin: React.FC<WeeklyCheckinProps> = ({
    challengeId,
    checkins,
    onCheckin,
    weekStartDate,
}) => {
    const { t, i18n } = useTranslation();
    const [isLoading, setIsLoading] = useState(false);
    const [scaleAnim] = useState(new Animated.Value(1));
    const [noteText, setNoteText] = useState('');
    const [showNoteInput, setShowNoteInput] = useState(false);
    
    // Détection iPad paysage
    const { width, height } = useWindowDimensions();
    const isIPadLandscape = width >= 1024 && width > height;
    
    // Animations pour version iPad
    const pulseAnim = useRef(new Animated.Value(1)).current;
    const progressAnim = useRef(new Animated.Value(0)).current;
    
    const days = i18n.language === 'en' ? DAYS_EN : DAYS_FR;
    const today = new Date();
    const todayStr = formatDateLocal(today);
    
    // Extraire les dates des check-ins pour vérification
    const checkinDates = checkins.map(c => c.date);
    
    // Vérifier si aujourd'hui est déjà coché
    const isTodayChecked = checkinDates.includes(todayStr);
    
    // Trouver la note d'aujourd'hui si elle existe
    const todayCheckin = checkins.find(c => c.date === todayStr);
    
    // Générer les 7 jours de la semaine
    const weekDays = Array.from({ length: 7 }, (_, i) => {
        const date = new Date(weekStartDate);
        date.setDate(date.getDate() + i);
        const dateStr = formatDateLocal(date);
        const checkin = checkins.find(c => c.date === dateStr);
        
        return {
            dayIndex: i,
            date: date,
            dateStr: dateStr,
            isToday: dateStr === todayStr,
            isPast: date < today && dateStr !== todayStr,
            isFuture: date > today,
            isChecked: !!checkin,
            note: checkin?.note,
        };
    });
    
    // Compter les jours cochés
    const checkedCount = weekDays.filter(d => d.isChecked).length;
    
    // Animation de pulsation pour le jour courant (iPad)
    useEffect(() => {
        if (isIPadLandscape && !isTodayChecked) {
            const pulse = Animated.loop(
                Animated.sequence([
                    Animated.timing(pulseAnim, { toValue: 1.15, duration: 800, useNativeDriver: true }),
                    Animated.timing(pulseAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
                ])
            );
            pulse.start();
            return () => pulse.stop();
        }
    }, [isIPadLandscape, isTodayChecked]);
    
    // Animation de la barre de progression (iPad)
    useEffect(() => {
        if (isIPadLandscape) {
            Animated.timing(progressAnim, {
                toValue: checkedCount / 7,
                duration: 1000,
                useNativeDriver: false,
            }).start();
        }
    }, [checkedCount, isIPadLandscape]);
    
    const handleCheckin = async () => {
        if (isTodayChecked || isLoading) return;
        
        setIsLoading(true);
        
        // Animation de pression
        Animated.sequence([
            Animated.timing(scaleAnim, {
                toValue: 0.95,
                duration: 100,
                useNativeDriver: true,
            }),
            Animated.timing(scaleAnim, {
                toValue: 1,
                duration: 100,
                useNativeDriver: true,
            }),
        ]).start();
        
        try {
            await onCheckin(noteText.trim() || undefined);
            setNoteText('');
            setShowNoteInput(false);
        } finally {
            setIsLoading(false);
        }
    };
    
    // ============ RENDU iPad PAYSAGE PREMIUM ============
    if (isIPadLandscape) {
        const progressWidth = progressAnim.interpolate({
            inputRange: [0, 1],
            outputRange: ['0%', '100%'],
        });
        
        return (
            <View style={iPadStyles.container}>
                {/* En-tête avec titre et progression circulaire */}
                <View style={iPadStyles.header}>
                    <View style={iPadStyles.titleSection}>
                        <Text style={iPadStyles.title}>
                            {t('weekly_checkin.title', 'Ma progression cette semaine')}
                        </Text>
                        <Text style={iPadStyles.subtitle}>
                            {checkedCount === 7 
                                ? t('weekly_checkin.perfect_week', 'Semaine parfaite ! 🏆')
                                : t('weekly_checkin.keep_going', 'Continue comme ça !')}
                        </Text>
                    </View>
                    
                    {/* Badge progression */}
                    <View style={iPadStyles.progressBadge}>
                        <Text style={iPadStyles.progressNumber}>{checkedCount}</Text>
                        <Text style={iPadStyles.progressLabel}>/7</Text>
                    </View>
                </View>
                
                {/* Barre de progression animée */}
                <View style={iPadStyles.progressBarContainer}>
                    <Animated.View style={[iPadStyles.progressBarFill, { width: progressWidth }]}>
                        <LinearGradient
                            colors={['#22C55E', '#10B981', '#059669']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            style={iPadStyles.progressGradient}
                        />
                    </Animated.View>
                    {/* Marqueurs des jours */}
                    {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                        <View 
                            key={i} 
                            style={[
                                iPadStyles.progressMarker, 
                                { left: `${(i / 6) * 100}%` }
                            ]} 
                        />
                    ))}
                </View>
                
                {/* Grille des jours - Design premium */}
                <View style={iPadStyles.daysGrid}>
                    {weekDays.map((day) => {
                        const isCurrentDay = day.isToday && !day.isChecked;
                        
                        return (
                            <Animated.View 
                                key={day.dateStr} 
                                style={[
                                    iPadStyles.dayCard,
                                    day.isChecked && iPadStyles.dayCardChecked,
                                    isCurrentDay && iPadStyles.dayCardToday,
                                    day.isFuture && iPadStyles.dayCardFuture,
                                    day.isPast && !day.isChecked && iPadStyles.dayCardMissed,
                                    isCurrentDay && { transform: [{ scale: pulseAnim }] }
                                ]}
                            >
                                <Text style={[
                                    iPadStyles.dayLabel,
                                    day.isChecked && iPadStyles.dayLabelChecked,
                                    isCurrentDay && iPadStyles.dayLabelToday,
                                ]}>
                                    {days[day.dayIndex]}
                                </Text>
                                
                                {day.isChecked ? (
                                    <View style={iPadStyles.checkIconContainer}>
                                        <Ionicons name="checkmark" size={18} color="#fff" />
                                    </View>
                                ) : day.isPast ? (
                                    <Ionicons name="close" size={18} color="#F87171" />
                                ) : isCurrentDay ? (
                                    <Ionicons name="radio-button-on" size={16} color="#7C3AED" />
                                ) : (
                                    <Ionicons name="radio-button-off" size={16} color="#D1D5DB" />
                                )}
                            </Animated.View>
                        );
                    })}
                </View>
                
                {/* Boutons d'action */}
                {!isTodayChecked ? (
                    <View style={iPadStyles.actionsContainer}>
                        {showNoteInput ? (
                            <View style={iPadStyles.noteSection}>
                                <TextInput
                                    style={iPadStyles.noteInput}
                                    placeholder={t('weekly_checkin.note_placeholder', "Qu'as-tu fait aujourd'hui ?")}
                                    placeholderTextColor="#9CA3AF"
                                    value={noteText}
                                    onChangeText={setNoteText}
                                    multiline
                                    maxLength={200}
                                    autoFocus
                                />
                                <View style={iPadStyles.noteButtons}>
                                    <TouchableOpacity
                                        style={iPadStyles.cancelBtn}
                                        onPress={() => { setShowNoteInput(false); setNoteText(''); }}
                                    >
                                        <Text style={iPadStyles.cancelBtnText}>{t('global.cancel', 'Annuler')}</Text>
                                    </TouchableOpacity>
                                    <TouchableOpacity
                                        style={[iPadStyles.validateBtn, isLoading && { opacity: 0.7 }]}
                                        onPress={handleCheckin}
                                        disabled={isLoading}
                                    >
                                        <Text style={iPadStyles.validateBtnText}>
                                            {isLoading ? '⏳' : `✓ ${t('weekly_checkin.validate', 'Valider')}`}
                                        </Text>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        ) : (
                            <View style={iPadStyles.quickActions}>
                                <TouchableOpacity
                                    style={iPadStyles.quickCheckBtn}
                                    onPress={handleCheckin}
                                    disabled={isLoading}
                                >
                                    <LinearGradient
                                        colors={['#22C55E', '#16A34A']}
                                        style={iPadStyles.quickCheckGradient}
                                    >
                                        <Text style={iPadStyles.quickCheckText}>
                                            {isLoading ? '⏳' : `✓ ${t('weekly_checkin.done_it', "C'est fait !")}`}
                                        </Text>
                                    </LinearGradient>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    style={iPadStyles.writeBtn}
                                    onPress={() => setShowNoteInput(true)}
                                >
                                    <Text style={iPadStyles.writeBtnText}>
                                        <Ionicons name="create-outline" size={16} color="#6B7280" style={{ marginRight: 6 }} />
                                        {t('weekly_checkin.add_note', 'Ajouter une note')}
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        )}
                    </View>
                ) : (
                    <View style={iPadStyles.doneContainer}>
                        <LinearGradient
                            colors={['#DCFCE7', '#F0FDF4']}
                            style={iPadStyles.doneBanner}
                        >
                            <View style={iPadStyles.doneIconCircle}>
                                <Ionicons name="checkmark-circle" size={28} color="#16A34A" />
                            </View>
                            <View>
                                <Text style={iPadStyles.doneTitle}>
                                    {t('weekly_checkin.done_today', "C'est fait pour aujourd'hui !")}
                                </Text>
                                {todayCheckin?.note && (
                                    <Text style={iPadStyles.doneNote}>"{todayCheckin.note}"</Text>
                                )}
                            </View>
                        </LinearGradient>
                    </View>
                )}
            </View>
        );
    }
    
    // ============ RENDU MOBILE STANDARD ============
    return (
        <View style={styles.container}>
            {/* Titre de la section */}
            <View style={styles.header}>
                <Text style={styles.title}>
                    📅 {t('weekly_checkin.title', 'Ma progression cette semaine')}
                </Text>
                <Text style={styles.counter}>
                    {checkedCount}/7 {t('weekly_checkin.days', 'jours')}
                </Text>
            </View>
            
            {/* Grille des jours */}
            <View style={styles.daysContainer}>
                {weekDays.map((day) => (
                    <View key={day.dateStr} style={styles.dayWrapper}>
                        <Text style={[
                            styles.dayLabel,
                            day.isToday && styles.dayLabelToday,
                        ]}>
                            {days[day.dayIndex]}
                        </Text>
                        <View style={[
                            styles.dayCircle,
                            day.isChecked && styles.dayCircleChecked,
                            day.isToday && !day.isChecked && styles.dayCircleToday,
                            day.isFuture && styles.dayCircleFuture,
                            day.isPast && !day.isChecked && styles.dayCircleMissed,
                        ]}>
                            {day.isChecked ? (
                                <Text style={styles.checkmark}>✓</Text>
                            ) : day.isPast ? (
                                <Text style={styles.missedMark}>−</Text>
                            ) : null}
                        </View>
                    </View>
                ))}
            </View>
            
            {/* Section check-in */}
            {isTodayChecked ? (
                // Déjà coché aujourd'hui
                <View style={styles.doneSection}>
                    <Text style={styles.doneText}>
                        ✅ {t('weekly_checkin.done_today', "C'est fait pour aujourd'hui !")}
                    </Text>
                    {todayCheckin?.note && (
                        <Text style={styles.noteDisplay}>"{todayCheckin.note}"</Text>
                    )}
                </View>
            ) : (
                // Pas encore coché - afficher le formulaire
                <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
                    {showNoteInput ? (
                        // Mode écriture
                        <View style={styles.noteInputSection}>
                            <Text style={styles.notePrompt}>
                                ✏️ {t('weekly_checkin.what_did_you_do', "Qu'as-tu fait aujourd'hui ?")}
                            </Text>
                            <TextInput
                                style={styles.noteInput}
                                placeholder={t('weekly_checkin.note_placeholder', "Ex: J'ai dit merci à maman...")}
                                placeholderTextColor="#9CA3AF"
                                value={noteText}
                                onChangeText={setNoteText}
                                multiline
                                maxLength={200}
                                autoFocus
                            />
                            <View style={styles.buttonRow}>
                                <TouchableOpacity
                                    style={styles.cancelButton}
                                    onPress={() => { setShowNoteInput(false); setNoteText(''); }}
                                >
                                    <Text style={styles.cancelButtonText}>
                                        {t('global.cancel', 'Annuler')}
                                    </Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    style={[styles.checkinButton, isLoading && styles.checkinButtonLoading]}
                                    onPress={handleCheckin}
                                    disabled={isLoading}
                                >
                                    <Text style={styles.checkinButtonText}>
                                        {isLoading ? '⏳' : `✓ ${t('weekly_checkin.validate', 'Valider')}`}
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    ) : (
                        // Mode choix
                        <View style={styles.buttonRow}>
                            <TouchableOpacity
                                style={styles.quickCheckinButton}
                                onPress={handleCheckin}
                                disabled={isLoading}
                            >
                                <Text style={styles.quickCheckinButtonText}>
                                    {isLoading ? '⏳' : `✓ ${t('weekly_checkin.quick_check', 'Cocher')}`}
                                </Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={styles.writeButton}
                                onPress={() => setShowNoteInput(true)}
                            >
                                <Text style={styles.writeButtonText}>
                                    ✏️ {t('weekly_checkin.write_note', 'Écrire ce que j\'ai fait')}
                                </Text>
                            </TouchableOpacity>
                        </View>
                    )}
                </Animated.View>
            )}
            
            {/* Message d'encouragement */}
            {checkedCount > 0 && (
                <Text style={styles.encouragement}>
                    {checkedCount >= 7 
                        ? `🏆 ${t('weekly_checkin.perfect', 'Parfait ! Tu as tenu toute la semaine !')}`
                        : checkedCount >= 5 
                            ? `🔥 ${t('weekly_checkin.great', 'Super ! Continue comme ça !')}`
                            : checkedCount >= 3 
                                ? `💪 ${t('weekly_checkin.good', 'Bien joué ! Tu es sur la bonne voie !')}`
                                : `🚀 ${t('weekly_checkin.start', 'C\'est parti ! Continue chaque jour !')}`
                    }
                </Text>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#F0FDF4', // Vert très clair
        borderRadius: 16,
        padding: 16,
        marginVertical: 16,
        borderWidth: 1,
        borderColor: '#BBF7D0',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    title: {
        fontSize: 16,
        fontWeight: '700',
        color: '#166534',
    },
    counter: {
        fontSize: 14,
        fontWeight: '600',
        color: '#16A34A',
        backgroundColor: '#DCFCE7',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
    },
    daysContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    dayWrapper: {
        alignItems: 'center',
    },
    dayLabel: {
        fontSize: 12,
        fontWeight: '600',
        color: '#6B7280',
        marginBottom: 6,
    },
    dayLabelToday: {
        color: '#7C3AED',
        fontWeight: '800',
    },
    dayCircle: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: '#E5E7EB',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: 'transparent',
    },
    dayCircleChecked: {
        backgroundColor: '#22C55E',
        borderColor: '#16A34A',
    },
    dayCircleToday: {
        backgroundColor: '#FFFFFF',
        borderColor: '#7C3AED',
        borderWidth: 3,
    },
    dayCircleFuture: {
        backgroundColor: '#F3F4F6',
        borderColor: '#D1D5DB',
        borderStyle: 'dashed',
    },
    dayCircleMissed: {
        backgroundColor: '#FEE2E2',
        borderColor: '#FECACA',
    },
    checkmark: {
        fontSize: 18,
        fontWeight: '800',
        color: '#FFFFFF',
    },
    missedMark: {
        fontSize: 18,
        fontWeight: '800',
        color: '#F87171',
    },
    // Boutons
    buttonRow: {
        flexDirection: 'row',
        gap: 10,
    },
    checkinButton: {
        flex: 1,
        backgroundColor: '#7C3AED',
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
    checkinButtonLoading: {
        opacity: 0.7,
    },
    checkinButtonText: {
        fontSize: 14,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    quickCheckinButton: {
        backgroundColor: '#22C55E',
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
    quickCheckinButtonText: {
        fontSize: 14,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    writeButton: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 2,
        borderColor: '#7C3AED',
    },
    writeButtonText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#7C3AED',
    },
    cancelButton: {
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
    cancelButtonText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#6B7280',
    },
    // Section note
    noteInputSection: {
        marginTop: 8,
    },
    notePrompt: {
        fontSize: 14,
        fontWeight: '600',
        color: '#166534',
        marginBottom: 8,
    },
    noteInput: {
        backgroundColor: '#FFFFFF',
        borderRadius: 10,
        padding: 12,
        fontSize: 14,
        color: '#1F2937',
        borderWidth: 1,
        borderColor: '#D1D5DB',
        minHeight: 60,
        textAlignVertical: 'top',
        marginBottom: 12,
    },
    // Section déjà fait
    doneSection: {
        alignItems: 'center',
        paddingVertical: 8,
    },
    doneText: {
        fontSize: 16,
        fontWeight: '700',
        color: '#22C55E',
    },
    noteDisplay: {
        marginTop: 8,
        fontSize: 14,
        fontStyle: 'italic',
        color: '#166534',
        textAlign: 'center',
    },
    encouragement: {
        textAlign: 'center',
        marginTop: 12,
        fontSize: 14,
        fontWeight: '600',
        color: '#166534',
    },
});

// ============ STYLES iPad PAYSAGE PREMIUM ============
const iPadStyles = StyleSheet.create({
    container: {
        backgroundColor: '#fff',
        borderRadius: 20,
        padding: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 4,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    titleSection: {
        flex: 1,
    },
    title: {
        fontSize: 20,
        fontWeight: '700',
        color: '#1F2937',
        marginBottom: 4,
    },
    subtitle: {
        fontSize: 14,
        color: '#6B7280',
    },
    progressBadge: {
        flexDirection: 'row',
        alignItems: 'baseline',
        backgroundColor: '#DCFCE7',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
    },
    progressNumber: {
        fontSize: 28,
        fontWeight: '800',
        color: '#16A34A',
    },
    progressLabel: {
        fontSize: 16,
        fontWeight: '600',
        color: '#22C55E',
        marginLeft: 2,
    },
    // Barre de progression
    progressBarContainer: {
        height: 8,
        backgroundColor: '#E5E7EB',
        borderRadius: 4,
        marginBottom: 24,
        position: 'relative',
        overflow: 'hidden',
    },
    progressBarFill: {
        height: '100%',
        borderRadius: 4,
        overflow: 'hidden',
    },
    progressGradient: {
        flex: 1,
    },
    progressMarker: {
        position: 'absolute',
        top: -2,
        width: 2,
        height: 12,
        backgroundColor: '#D1D5DB',
        borderRadius: 1,
        marginLeft: -1,
    },
    // Grille des jours
    daysGrid: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 8,
        marginBottom: 24,
    },
    dayCard: {
        flex: 1,
        aspectRatio: 1,
        backgroundColor: '#F3F4F6',
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: 'transparent',
        minHeight: 60,
        maxHeight: 70,
    },
    dayCardChecked: {
        backgroundColor: '#22C55E',
        borderColor: '#16A34A',
    },
    dayCardToday: {
        backgroundColor: '#EEF2FF',
        borderColor: '#7C3AED',
        borderWidth: 3,
    },
    dayCardFuture: {
        backgroundColor: '#FAFAFA',
        borderColor: '#E5E7EB',
        borderStyle: 'dashed',
    },
    dayCardMissed: {
        backgroundColor: '#FEF2F2',
        borderColor: '#FECACA',
    },
    dayLabel: {
        fontSize: 13,
        fontWeight: '700',
        color: '#6B7280',
        marginBottom: 4,
    },
    dayLabelChecked: {
        color: '#fff',
    },
    dayLabelToday: {
        color: '#7C3AED',
    },
    checkIconContainer: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: 'rgba(255,255,255,0.3)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    checkIcon: {
        fontSize: 16,
        fontWeight: '800',
        color: '#fff',
    },
    missedIcon: {
        fontSize: 20,
        fontWeight: '800',
        color: '#F87171',
    },
    todayIcon: {
        fontSize: 14,
        color: '#7C3AED',
    },
    futureIcon: {
        fontSize: 14,
        color: '#D1D5DB',
    },
    // Actions
    actionsContainer: {
        marginTop: 4,
    },
    quickActions: {
        flexDirection: 'row',
        gap: 12,
    },
    quickCheckBtn: {
        flex: 1,
        borderRadius: 14,
        overflow: 'hidden',
    },
    quickCheckGradient: {
        paddingVertical: 16,
        alignItems: 'center',
        justifyContent: 'center',
    },
    quickCheckText: {
        fontSize: 16,
        fontWeight: '700',
        color: '#fff',
    },
    writeBtn: {
        flex: 1,
        backgroundColor: '#F3F4F6',
        paddingVertical: 16,
        borderRadius: 14,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 2,
        borderColor: '#E5E7EB',
    },
    writeBtnText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#6B7280',
    },
    // Note input
    noteSection: {
        gap: 12,
    },
    noteInput: {
        backgroundColor: '#F9FAFB',
        borderRadius: 12,
        padding: 16,
        fontSize: 15,
        color: '#1F2937',
        borderWidth: 1,
        borderColor: '#E5E7EB',
        minHeight: 80,
        textAlignVertical: 'top',
    },
    noteButtons: {
        flexDirection: 'row',
        gap: 12,
    },
    cancelBtn: {
        paddingVertical: 14,
        paddingHorizontal: 20,
        borderRadius: 12,
    },
    cancelBtnText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#6B7280',
    },
    validateBtn: {
        flex: 1,
        backgroundColor: '#7C3AED',
        paddingVertical: 14,
        borderRadius: 12,
        alignItems: 'center',
    },
    validateBtnText: {
        fontSize: 15,
        fontWeight: '700',
        color: '#fff',
    },
    // Done state
    doneContainer: {
        marginTop: 4,
    },
    doneBanner: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderRadius: 14,
        gap: 12,
    },
    doneIconCircle: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: '#DCFCE7',
        justifyContent: 'center',
        alignItems: 'center',
    },
    doneTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#16A34A',
    },
    doneNote: {
        fontSize: 14,
        fontStyle: 'italic',
        color: '#166534',
        marginTop: 2,
    },
});

export default WeeklyCheckin;

