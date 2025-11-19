// components/AudioSection.tsx - Composant audio réutilisable

import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import { Audio } from 'expo-av';
import { useTranslation } from 'react-i18next';
import { getAudioUrl, AudioMetadata } from '../services/audioService';

interface AudioSectionProps {
    metadata: AudioMetadata;
    textContent: string;
}

export const AudioSection: React.FC<AudioSectionProps> = ({ metadata, textContent }) => {
    const { i18n } = useTranslation();
    const [sound, setSound] = useState<Audio.Sound | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [audioUrl, setAudioUrl] = useState<string | null>(null);
    const [hasAudio, setHasAudio] = useState(true); // Assume true initially
    const [audioInitialized, setAudioInitialized] = useState(false);

    // Initialiser l'audio au montage
    useEffect(() => {
        const initAudio = async () => {
            try {
                await Audio.setAudioModeAsync({
                    allowsRecordingIOS: false,
                    playsInSilentModeIOS: true,
                    staysActiveInBackground: false,
                    shouldDuckAndroid: true,
                    interruptionModeIOS: 1, // DoNotMix
                    interruptionModeAndroid: 1,
                });
                setAudioInitialized(true);
            } catch (error) {
                console.error('❌ [AudioSection] Erreur init audio:', error);
                setAudioInitialized(true);
            }
        };
        
        initAudio();
    }, []);

    // Nettoyage du son à la sortie
    useEffect(() => {
        return () => {
            if (sound) {
                sound.unloadAsync();
            }
        };
    }, [sound]);

    // Fonction pour charger et jouer l'audio
    const handlePlayAudio = async () => {
        if (!audioInitialized) {
            console.warn('⚠️ [AudioSection] Audio pas encore initialisé');
            return;
        }
        
        setIsLoading(true);

        try {
            // Si un son est déjà en cours, l'arrêter
            if (sound) {
                await sound.stopAsync();
                await sound.unloadAsync();
                setSound(null);
                setIsPlaying(false);
            }

            // Obtenir l'URL publique via audioService
            const currentLang = i18n.language === 'en' ? 'en' : 'fr';
            const publicUrl = getAudioUrl(metadata, currentLang);
            
            console.log('🎵 [AudioSection] Tentative de chargement audio:');
            console.log('   URL:', publicUrl);
            console.log('   Metadata:', metadata);

            // Charger et jouer le son
            const result = await Audio.Sound.createAsync(
                { uri: publicUrl },
                { 
                    shouldPlay: true,
                    progressUpdateIntervalMillis: 500,
                },
                onPlaybackStatusUpdate
            );

            setSound(result.sound);
            setAudioUrl(publicUrl);
            setIsPlaying(true);
            console.log('✅ [AudioSection] Audio chargé avec succès');
        } catch (error: any) {
            // Si c'est une erreur "resource unavailable" ou "sound is not loaded", masquer le bouton silencieusement
            const errorMessage = error?.message?.toLowerCase() || '';
            if (errorMessage.includes('resource unavailable') || 
                errorMessage.includes('sound is not loaded') ||
                errorMessage.includes('cannot complete operation')) {
                console.log('⚠️ [AudioSection] Fichier audio non disponible ou non chargé, masquage du bouton');
                setHasAudio(false);
            } else {
                // Pour d'autres erreurs, logger et afficher l'alerte
                console.error('💥 [AudioSection] ERREUR Audio:', error?.message);
                Alert.alert('Erreur Audio', `${error?.message || 'Erreur inconnue'}`);
            }
            setIsPlaying(false);
        } finally {
            setIsLoading(false);
        }
    };

    // Callback pour les mises à jour de lecture
    const onPlaybackStatusUpdate = (status: any) => {
        if (status.didJustFinish) {
            setIsPlaying(false);
        }
    };

    // Fonction pour arrêter l'audio
    const handleStopAudio = async () => {
        if (sound) {
            await sound.stopAsync();
            setIsPlaying(false);
        }
    };

    // Afficher le bouton seulement si hasAudio est true
    if (!hasAudio) {
        return null;
    }
    
    return (
        <View style={styles.audioContainer}>
            <TouchableOpacity
                style={[
                    styles.audioButton,
                    isPlaying && styles.audioButtonPlaying,
                    isLoading && styles.audioButtonLoading,
                ]}
                onPress={isPlaying ? handleStopAudio : handlePlayAudio}
                disabled={isLoading}
                activeOpacity={0.7}
            >
                {isLoading ? (
                    <ActivityIndicator size="small" color="#4F46E5" />
                ) : (
                    <Text style={styles.audioIcon}>
                        {isPlaying ? '⏸️' : '🔊'}
                    </Text>
                )}
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    audioContainer: {
        marginTop: 0,
        marginBottom: 0,
        marginLeft: 8,
        alignItems: 'center',
        justifyContent: 'center',
    },
    audioButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: '#F3F4F6',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    audioButtonPlaying: {
        backgroundColor: '#FEF3C7',
        borderColor: '#F59E0B',
    },
    audioButtonLoading: {
        backgroundColor: '#F3F4F6',
        borderColor: '#D1D5DB',
    },
    audioButtonDisabled: {
        backgroundColor: '#F9FAFB',
        borderColor: '#E5E7EB',
        opacity: 0.5,
    },
    audioIcon: {
        fontSize: 18,
    },
    audioText: {
        color: '#fff',
        fontSize: 15,
        fontWeight: '600',
    },
});
