// components/WeeklyCheckin.tsx - Composant de check-in quotidien pour les défis hebdomadaires

import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated, TextInput, Platform, KeyboardAvoidingView } from 'react-native';
import { useTranslation } from 'react-i18next';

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

export default WeeklyCheckin;

