// components/TextInputWithVoice.tsx
// TextInput avec bouton micro intégré
// - Web/Desktop: utilise Web Speech API
// - Mobile (iOS/Android): affiche le bouton et focus l'input pour utiliser le micro natif du clavier

import React, { useState, useRef } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, TextInputProps, Platform, Animated } from 'react-native';
import { useTranslation } from 'react-i18next';

interface TextInputWithVoiceProps extends TextInputProps {
    onVoiceResult?: (text: string) => void;
    containerStyle?: any;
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
    containerStyle,
    ...props 
}) => {
    const { t, i18n } = useTranslation();
    const [isListening, setIsListening] = useState(false);
    const [showTooltip, setShowTooltip] = useState(false);
    const recognitionRef = useRef<WebSpeechRecognition | null>(null);
    const inputRef = useRef<TextInput>(null);
    const tooltipOpacity = useRef(new Animated.Value(0)).current;

    const isNativeMobile = Platform.OS === 'ios' || Platform.OS === 'android';

    const showMobileTooltip = () => {
        setShowTooltip(true);
        Animated.sequence([
            Animated.timing(tooltipOpacity, {
                toValue: 1,
                duration: 200,
                useNativeDriver: true,
            }),
            Animated.delay(2500),
            Animated.timing(tooltipOpacity, {
                toValue: 0,
                duration: 300,
                useNativeDriver: true,
            }),
        ]).start(() => setShowTooltip(false));
    };

    const handleMicPress = () => {
        if (isNativeMobile) {
            // Sur mobile: focus l'input pour ouvrir le clavier avec son micro natif
            inputRef.current?.focus();
            showMobileTooltip();
        } else {
            // Sur web/desktop: utilise Web Speech API
            if (isListening) {
                stopListening();
            } else {
                startListening();
            }
        }
    };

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
        <View style={[styles.container, containerStyle]}>
            <TextInput
                ref={inputRef}
                {...props}
                value={value}
                style={[styles.input, props.style]}
            />
            <TouchableOpacity
                style={[styles.micButton, isListening && styles.micButtonActive]}
                onPress={handleMicPress}
                activeOpacity={0.7}
            >
                <Text style={styles.micEmoji}>
                    {isListening ? '⏹️' : '🎤'}
                </Text>
            </TouchableOpacity>
            
            {/* Tooltip pour mobile */}
            {showTooltip && isNativeMobile && (
                <Animated.View style={[styles.tooltip, { opacity: tooltipOpacity }]}>
                    <Text style={styles.tooltipText}>
                        {t('voice.use_keyboard_mic', 'Utilise le 🎤 de ton clavier !')}
                    </Text>
                </Animated.View>
            )}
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
    tooltip: {
        position: 'absolute',
        right: 50,
        top: 4,
        backgroundColor: '#1F2937',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 8,
        maxWidth: 200,
    },
    tooltipText: {
        color: '#FFFFFF',
        fontSize: 13,
        fontWeight: '500',
    },
});
