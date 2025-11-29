// components/AudioSection.tsx - Composant audio réutilisable

import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import { useAudioPlayer } from 'expo-audio';
import { useTranslation } from 'react-i18next';
import { getAudioUrl, AudioMetadata } from '../services/audioService';

interface AudioSectionProps {
    metadata: AudioMetadata;
    textContent: string;
    onAudioUrlGenerated?: (url: string) => void;
    playbackRate?: number; // ✨ NOUVEAU : Vitesse de lecture (1.0 = normale, 1.15 = 15% plus rapide)
}

export const AudioSection: React.FC<AudioSectionProps> = ({ metadata, textContent, onAudioUrlGenerated, playbackRate = 1.0 }) => {
    const { i18n } = useTranslation();
    const [isLoading, setIsLoading] = useState(false);
    const [hasAudio, setHasAudio] = useState(true); // Assume true initially
    
    // Générer l'URL audio
    const currentLang = i18n.language === 'en' ? 'en' : 'fr';
    const publicUrl = getAudioUrl(metadata, currentLang);
    
    // Utiliser le nouveau hook expo-audio avec une source correcte
    const player = useAudioPlayer({ uri: publicUrl });
    
    // Effect pour notifier le parent de l'URL
    useEffect(() => {
        if (onAudioUrlGenerated) {
            onAudioUrlGenerated(publicUrl);
        }
        console.log('🎵 [AudioSection] URL audio générée:', publicUrl);
        console.log('   Metadata:', metadata);
        console.log('   Langue:', currentLang);
    }, [publicUrl]);

    // Nettoyage au démontage pour arrêter l'audio
    useEffect(() => {
        return () => {
            try {
                if (player && player.playing) {
                    console.log('🛑 [AudioSection] Arrêt audio au démontage');
                    player.pause();
                }
            } catch (error) {
                // Ignorer les erreurs de nettoyage (player peut ne pas être prêt)
                console.log('⚠️ [AudioSection] Impossible d\'arrêter l\'audio au démontage');
            }
        };
    }, [player]);

    // Fonction pour charger et jouer l'audio
    const handlePlayAudio = async () => {
        try {
            setIsLoading(true);
            
            console.log('🎵 [AudioSection] Lecture audio:', publicUrl);
            
            // Vérifier si le player est prêt
            if (player.duration === 0 || player.duration === null) {
                await player.replace({ uri: publicUrl });
            }
            
            // Configurer la vitesse de lecture
            if (playbackRate !== 1.0) {
                console.log(`⏩ [AudioSection] Vitesse ajustée: ${playbackRate}x`);
                // La méthode dépend de la version exacte d'expo-audio, mais souvent c'est setRate ou playbackRate property
                if ('setRate' in player && typeof player.setRate === 'function') {
                    // @ts-ignore - setRate peut ne pas être dans la définition TS selon la version
                    await player.setRate(playbackRate, true); // true = corriger le pitch (éviter l'effet chipmunk)
                } else if ('rate' in player) {
                    // @ts-ignore
                    player.rate = playbackRate;
                }
            }
            
            // Jouer l'audio
            player.play();
            
            console.log('✅ [AudioSection] Audio en lecture');
        } catch (error: any) {
            console.error('💥 [AudioSection] ERREUR:', error);
            setHasAudio(false);
        } finally {
            setIsLoading(false);
        }
    };

    // Fonction pour arrêter l'audio
    const handleStopAudio = () => {
        player.pause();
    };

    // Afficher le bouton seulement si hasAudio est true
    if (!hasAudio) {
        return null;
    }
    
    // Vérifier si le player est en cours de lecture (avec gestion d'erreur)
    let isPlaying = false;
    try {
        isPlaying = player.playing || false;
    } catch (error) {
        // Ignorer l'erreur si player.playing n'est pas accessible
        isPlaying = false;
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
