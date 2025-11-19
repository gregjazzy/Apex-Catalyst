// hooks/useAudio.tsx - Hook pour gérer la lecture audio

import { useState, useEffect } from 'react';
import { Audio } from 'expo-av';
import { getAudioUrl, AudioMetadata } from '../services/audioService';

interface UseAudioProps {
  metadata: AudioMetadata;
  language: 'fr' | 'en';
}

interface AudioState {
  isPlaying: boolean;
  isPaused: boolean;
  isLoaded: boolean;
}

export function useAudio({ metadata, language }: UseAudioProps) {
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [audioState, setAudioState] = useState<AudioState>({
    isPlaying: false,
    isPaused: false,
    isLoaded: false,
  });
  const [isLoading, setIsLoading] = useState(false);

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
      } catch (error) {
        console.error('[useAudio] Erreur init audio:', error);
      }
    };
    
    initAudio();
  }, []);

  // Nettoyer le son à la sortie
  useEffect(() => {
    return () => {
      if (sound) {
        sound.unloadAsync();
      }
    };
  }, [sound]);

  const play = async () => {
    try {
      setIsLoading(true);

      // Si le son est déjà chargé, le reprendre
      if (sound && audioState.isLoaded) {
        await sound.playAsync();
        setAudioState({ isPlaying: true, isPaused: false, isLoaded: true });
        setIsLoading(false);
        return;
      }

      // Sinon, charger et jouer
      const audioUrl = getAudioUrl(metadata, language);
      console.log('[useAudio] Chargement:', audioUrl);

      const { sound: newSound } = await Audio.Sound.createAsync(
        { uri: audioUrl },
        { shouldPlay: true },
        (status) => {
          if (status.isLoaded && status.didJustFinish) {
            setAudioState({ isPlaying: false, isPaused: false, isLoaded: true });
          }
        }
      );

      setSound(newSound);
      setAudioState({ isPlaying: true, isPaused: false, isLoaded: true });
    } catch (error) {
      console.error('[useAudio] Erreur lecture:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const pause = async () => {
    if (sound) {
      await sound.pauseAsync();
      setAudioState({ isPlaying: false, isPaused: true, isLoaded: true });
    }
  };

  const stop = async () => {
    if (sound) {
      await sound.stopAsync();
      await sound.unloadAsync();
      setSound(null);
      setAudioState({ isPlaying: false, isPaused: false, isLoaded: false });
    }
  };

  return {
    audioState,
    isLoading,
    play,
    pause,
    stop,
  };
}
