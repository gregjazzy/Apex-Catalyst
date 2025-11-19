// components/AudioSection.tsx - Composant audio réutilisable

import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import { Audio } from 'expo-av';
import { useTranslation } from 'react-i18next';
import { supabase } from '../config/supabase';

interface AudioSectionProps {
    metadata: {
        templateId?: string;
        moduleId?: string;
        defiId?: string;
        section?: string;
        contentType: 'daily_challenge_complete' | 'cognitive_challenge';
    };
    textContent: string;
}

export const AudioSection: React.FC<AudioSectionProps> = ({ metadata, textContent }) => {
    const { i18n } = useTranslation();
    const [sound, setSound] = useState<Audio.Sound | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [audioUrl, setAudioUrl] = useState<string | null>(null);
    const [hasAudio, setHasAudio] = useState(false);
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
                });
                setAudioInitialized(true);
                console.log('✅ [AudioSection] Audio initialisé');
            } catch (error) {
                console.error('❌ [AudioSection] Erreur init audio:', error);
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

    // Fonction pour construire le chemin vers le fichier audio
    const getAudioPath = () => {
        const currentLang = i18n.language === 'en' ? 'en' : 'fr';

        if (metadata.contentType === 'daily_challenge_complete') {
            // Pour les daily challenges : daily_challenges/fr/daily_challenge_comm_01_fr.mp3
            const templateIdLower = metadata.templateId?.toLowerCase().replace(/-/g, '_');
            return `daily_challenges/${currentLang}/daily_challenge_${templateIdLower}.mp3`;
        } else if (metadata.contentType === 'cognitive_challenge') {
            // Pour les défis cognitifs : cognitive_challenges/fr/mod1/scenario_mod1_defi1_fr.mp3
            const moduleIdLower = metadata.moduleId?.toLowerCase();
            const defiIdLower = metadata.defiId?.toLowerCase().replace('defi', 'defi');
            const section = metadata.section || 'instruction';
            return `cognitive_challenges/${currentLang}/${moduleIdLower}/${section}_${moduleIdLower}_${defiIdLower}_${currentLang}.mp3`;
        }

        return null;
    };

    // Toujours afficher le bouton (on vérifiera lors du clic)
    useEffect(() => {
        const path = getAudioPath();
        console.log('🎵 [AudioSection] Chemin audio construit:', path);
        setHasAudio(true); // Toujours activer le bouton
    }, [metadata, i18n.language]);

    // Fonction pour charger et jouer l'audio
    const handlePlayAudio = async () => {
        if (!audioInitialized) {
            Alert.alert('Erreur', 'Audio non initialisé');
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

            // Obtenir l'URL publique de l'audio
            const path = getAudioPath();
            console.log('🎵 [AudioSection] Chemin construit:', path);
            
            if (!path) {
                console.log('⚠️ Chemin audio introuvable');
                Alert.alert('Erreur', 'Chemin audio non trouvé');
                setIsLoading(false);
                return;
            }

            const { data } = supabase.storage.from('Apex-audio').getPublicUrl(path);
            const publicUrl = data.publicUrl;

            console.log('🎵 [AudioSection] URL publique:', publicUrl);
            console.log('🎵 [AudioSection] Tentative de chargement...');

            // Charger et jouer le son
            const { sound: newSound, status } = await Audio.Sound.createAsync(
                { uri: publicUrl },
                { shouldPlay: true },
                onPlaybackStatusUpdate
            );

            console.log('✅ [AudioSection] Audio chargé avec succès', status);
            setSound(newSound);
            setAudioUrl(publicUrl);
            setIsPlaying(true);
        } catch (error: any) {
            console.error('❌ [AudioSection] Erreur lecture audio:', error);
            console.error('❌ [AudioSection] Error message:', error?.message);
            console.error('❌ [AudioSection] Error code:', error?.code);
            Alert.alert('Erreur', `Impossible de lire l'audio: ${error?.message || 'Erreur inconnue'}`);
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

    // Afficher le bouton (toujours visible maintenant)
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
        marginTop: 8,
        marginBottom: 4,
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
        fontSize: 20,
    },
    audioText: {
        color: '#fff',
        fontSize: 15,
        fontWeight: '600',
    },
});
