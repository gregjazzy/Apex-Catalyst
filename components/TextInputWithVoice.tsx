// components/TextInputWithVoice.tsx
// TextInput avec bouton micro intégré

import React, { useState, useRef } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, TextInputProps, Platform } from 'react-native';
import { useTranslation } from 'react-i18next';

interface TextInputWithVoiceProps extends TextInputProps {
    onVoiceResult?: (text: string) => void;
}

// Typage Web Speech API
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

export const TextInputWithVoice: React.FC<TextInputWithVoiceProps> = ({ 
    onVoiceResult,
    value,
    ...props 
}) => {
    const { i18n } = useTranslation();
    const [isListening, setIsListening] = useState(false);
    const recognitionRef = useRef<WebSpeechRecognition | null>(null);

    const startListening = () => {
        try {
            if (Platform.OS === 'web' || typeof window !== 'undefined') {
                const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
                
                if (!SpeechRecognition) {
                    console.log('Speech recognition not available');
                    return;
                }

                const recognition = new SpeechRecognition() as WebSpeechRecognition;
                recognitionRef.current = recognition;

                recognition.lang = i18n.language === 'en' ? 'en-US' : 'fr-FR';
                recognition.continuous = false;
                recognition.interimResults = false;

                recognition.onresult = (event: any) => {
                    const transcript = event.results[0][0].transcript;
                    if (onVoiceResult) {
                        onVoiceResult(transcript);
                    }
                    setIsListening(false);
                };

                recognition.onerror = (event: any) => {
                    console.error('Speech recognition error:', event.error);
                    setIsListening(false);
                };

                recognition.onend = () => {
                    setIsListening(false);
                };

                recognition.start();
                setIsListening(true);
            }
        } catch (error) {
            console.error('Error starting speech recognition:', error);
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
            <TextInput
                {...props}
                value={value}
                style={[styles.input, props.style]}
            />
            <TouchableOpacity
                style={[styles.micButton, isListening && styles.micButtonActive]}
                onPress={isListening ? stopListening : startListening}
                activeOpacity={0.7}
            >
                <Text style={styles.micEmoji}>
                    {isListening ? '⏹️' : '🎤'}
                </Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        position: 'relative',
    },
    input: {
        paddingRight: 50, // Espace pour le bouton micro
    },
    micButton: {
        position: 'absolute',
        right: 8,
        top: 8,
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: '#F3F4F6',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    micButtonActive: {
        backgroundColor: '#FEF3C7',
        borderColor: '#F59E0B',
    },
    micEmoji: {
        fontSize: 20,
    },
});

