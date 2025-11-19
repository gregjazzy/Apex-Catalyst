// components/SpeechToTextButton.tsx
// Version WEB avec Web Speech API (pas de dépendance expo-speech-recognition)

import React, { useState, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useTranslation } from 'react-i18next';

interface SpeechToTextButtonProps {
    onResult: (text: string) => void;
    language?: 'fr' | 'en';
}

// Typage pour l'API Web Speech
interface WebSpeechRecognition extends EventTarget {
    lang: string;
    continuous: boolean;
    interimResults: boolean;
    onresult: (event: any) => void;
    onerror: (event: any) => void;
    onend: () => void;
    start: () => void;
    stop: () => void;
}

declare global {
    interface Window {
        SpeechRecognition: any;
        webkitSpeechRecognition: any;
    }
}

export const SpeechToTextButton: React.FC<SpeechToTextButtonProps> = ({ 
    onResult, 
    language = 'fr' 
}) => {
    const { t } = useTranslation();
    const [isListening, setIsListening] = useState(false);
    const recognitionRef = useRef<WebSpeechRecognition | null>(null);

    const startListening = () => {
        try {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            
            if (!SpeechRecognition) {
                Alert.alert(
                    t('global.error'),
                    t('speech.not_available') || 'La reconnaissance vocale n\'est pas disponible sur ce navigateur.'
                );
                return;
            }

            const recognition = new SpeechRecognition() as WebSpeechRecognition;
            recognitionRef.current = recognition;

            recognition.lang = language === 'fr' ? 'fr-FR' : 'en-US';
            recognition.continuous = false;
            recognition.interimResults = false;

            recognition.onresult = (event: any) => {
                const transcript = event.results[0][0].transcript;
                console.log('🎤 Web STT Result:', transcript);
                onResult(transcript);
                setIsListening(false);
            };

            recognition.onerror = (event: any) => {
                console.error('❌ Web STT Error:', event.error);
                if (event.error === 'not-allowed') {
                    Alert.alert(
                        t('global.error'),
                        t('speech.permission_denied') || 'Permission microphone refusée.'
                    );
                } else {
                    Alert.alert(
                        t('global.error'),
                        'Erreur de reconnaissance vocale.'
                    );
                }
                setIsListening(false);
            };

            recognition.onend = () => {
                console.log('🎤 Web STT Ended');
                setIsListening(false);
            };

            recognition.start();
            setIsListening(true);
            console.log('🎤 Web STT Started');

        } catch (error: any) {
            console.error('❌ Erreur Web STT:', error);
            Alert.alert(
                t('global.error'),
                error.message || 'Impossible de démarrer la reconnaissance vocale.'
            );
            setIsListening(false);
        }
    };

    const stopListening = () => {
        if (recognitionRef.current) {
            recognitionRef.current.stop();
            setIsListening(false);
        }
    };

    return (
        <View style={styles.container}>
            <TouchableOpacity
                style={[
                    styles.button,
                    isListening && styles.buttonListening
                ]}
                onPress={isListening ? stopListening : startListening}
                activeOpacity={0.7}
            >
                <Text style={styles.icon}>
                    {isListening ? '⏹️' : '🎤'}
                </Text>
                <Text style={[
                    styles.text,
                    isListening && styles.textListening
                ]}>
                    {isListening 
                        ? (t('speech.listening') || 'Écoute en cours...')
                        : (t('speech.speak_to_write') || 'Parle pour écrire')
                    }
                </Text>
            </TouchableOpacity>
            
            {isListening && (
                <View style={styles.listeningIndicator}>
                    <View style={styles.pulse} />
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginTop: 12,
        alignItems: 'center',
    },
    button: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F3F4F6',
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#D1D5DB',
        gap: 8,
    },
    buttonListening: {
        backgroundColor: '#FEF3C7',
        borderColor: '#F59E0B',
    },
    icon: {
        fontSize: 20,
    },
    text: {
        fontSize: 14,
        fontWeight: '600',
        color: '#6B7280',
    },
    textListening: {
        color: '#92400E',
    },
    listeningIndicator: {
        marginTop: 8,
        alignItems: 'center',
    },
    pulse: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#F59E0B',
    },
});
