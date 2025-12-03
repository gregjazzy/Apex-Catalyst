// /screens/AuthScreen.tsx
// 🎨 Premium Design 2025

import React, { useState, useEffect } from 'react';
import { View, Text, Button, StyleSheet, Platform, Dimensions, TextInput, Alert, ActivityIndicator, TouchableOpacity, ScrollView, Image, Animated } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../hooks/useAuth'; 
import { useResponsive } from '../hooks/useResponsive';
import { ApexTheme2025 } from '../config/premiumTheme2025';
import { getSpacing, getFontSize, getBorderRadius } from '../config/responsive';
import AsyncStorage from '@react-native-async-storage/async-storage';

const isWeb = Platform.OS === 'web';
const MAX_WIDTH = 550; 
const portraitBackgroundImage = require('../assets/auth-background-portrait.png');
const landscapeBackgroundImage = require('../assets/this3.png');
const defaultBackgroundImage = require('../assets/auth-background.jpg');

const AuthScreen: React.FC<NativeStackScreenProps<any, 'Auth'>> = ({ navigation }) => {
  const { t, i18n } = useTranslation();
  const { login, signUpMentor, loading } = useAuth();
  const { deviceType, isTablet, isPhone, isDesktop, width } = useResponsive();
  
  // État pour les dimensions dynamiques
  const [dimensions, setDimensions] = useState(Dimensions.get('window'));
  const screenWidth = dimensions.width;
  const screenHeight = dimensions.height;
  const isPortrait = screenHeight > screenWidth;
  // Sur iPad/tablette, toujours utiliser l'image paysage (père et fils devant la montagne)
  const backgroundImageSource = (isTablet || isDesktop) ? landscapeBackgroundImage : (isPortrait ? portraitBackgroundImage : landscapeBackgroundImage);
  
  // Pour la page d'accueil, on considère iPad et Desktop comme "large screen"
  // MAIS en mode portrait sur iPad, on utilise le layout vertical comme sur mobile
  // FIX: Détection plus robuste basée sur les dimensions réelles
  const isActuallyLandscape = screenWidth > screenHeight && screenWidth > 900;
  const isLargeScreen = (isTablet || isDesktop || screenWidth > 900) && isActuallyLandscape;
  // Fallback iOS/Android : si écran >= 900px de large en paysage sur mobile (pas web), c'est une tablette en paysage
  const isIpadLandscape = (isTablet && !isPortrait) || (Platform.OS !== 'web' && !isPortrait && screenWidth >= 900);
  // Fallback iOS/Android : si écran >= 700px de large en portrait sur mobile (pas web), c'est une tablette
  const isTabletPortrait = (isTablet && isPortrait) || (Platform.OS !== 'web' && isPortrait && screenWidth >= 700);
  const isIpadPortrait = isTabletPortrait;
  
  // Image de fond : toujours visible sur iPad/Desktop (même en portrait)
  const showBackgroundImage = isTablet || isDesktop;
  
  // iPad Portrait : dézoom maximal + image descendue
  const roleBackgroundDimensions = {
    width: isPortrait ? screenWidth * 1.0 : screenWidth * 1.2,
    left: isPortrait ? 0 : -screenWidth * 0.12,
  };
  // Pour desktop web, pas de décalage en haut
  const isDesktopWeb = Platform.OS === 'web' && screenWidth > 900;
  const roleBackgroundOffset = isPortrait ? screenHeight * 0.12 : (isDesktopWeb ? 0 : screenHeight * 0.08);

  const formBackgroundDimensions = {
    width: isPortrait ? screenWidth * 1.2 : screenWidth * 1.25,
    left: isPortrait ? -screenWidth * 0.1 : -screenWidth * 0.12,
  };
  const formBackgroundOffset = isPortrait ? screenHeight * 0.1 : screenHeight * 0.05;
  
  // Sélecteur de langue visible sur iPad (portrait ET paysage) et Desktop
  const showLanguageSelector = isTablet || isDesktop || screenWidth >= 768;
  
  // États
  const [step, setStep] = useState<'role_choice' | 'explorer' | 'mentor'>('role_choice');
  const [mentorMode, setMentorMode] = useState<'login' | 'signup'>('login');
  
  const [explorerName, setExplorerName] = useState('');
  const [explorerPin, setExplorerPin] = useState('');
  const [explorerAgeLevel, setExplorerAgeLevel] = useState<'explorer' | 'challenger' | 'leader'>('explorer');
  const [explorerGender, setExplorerGender] = useState<'male' | 'female'>('male');
  const [explorerGenderLoaded, setExplorerGenderLoaded] = useState(false);
  const [mentorEmail, setMentorEmail] = useState('');
  const [mentorPassword, setMentorPassword] = useState('');
  const [mentorName, setMentorName] = useState('');
  const [mentorGender, setMentorGender] = useState<'male' | 'female'>('male');
  const [mentorGenderLoaded, setMentorGenderLoaded] = useState(false);
  const [privacyConsent, setPrivacyConsent] = useState(false);
  
  // Charger les genres sauvegardés au démarrage
  useEffect(() => {
    const loadSavedGenders = async () => {
      try {
        const [savedExplorerGender, savedMentorGender] = await Promise.all([
          AsyncStorage.getItem('@explorer_gender'),
          AsyncStorage.getItem('@mentor_gender'),
        ]);
        if (savedExplorerGender === 'male' || savedExplorerGender === 'female') {
          setExplorerGender(savedExplorerGender);
          setExplorerGenderLoaded(true);
        }
        if (savedMentorGender === 'male' || savedMentorGender === 'female') {
          setMentorGender(savedMentorGender);
          setMentorGenderLoaded(true);
        }
      } catch (error) {
        console.error('Erreur chargement genres:', error);
      }
    };
    loadSavedGenders();
  }, []);
  
  // Animation pulsation pour les badges sur iPad
  const pulseAnim = useState(new Animated.Value(1))[0];
  
  // Écouter les changements d'orientation
  useEffect(() => {
    const subscription = Dimensions.addEventListener('change', ({ window }) => {
      setDimensions(window);
    });
    
    return () => subscription?.remove();
  }, []);
  
  useEffect(() => {
    if (showBackgroundImage && step === 'role_choice') {
      // Animation de pulsation très subtile et lente (paysage ET portrait iPad)
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.02,
            duration: 2000,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 2000,
            useNativeDriver: true,
          }),
        ])
      ).start();
    }
  }, [showBackgroundImage, step, pulseAnim]);
  
  // DEBUG: Log pour voir quelle taille est détectée
  console.log('📱 DEBUG AuthScreen:', { width: screenWidth, height: screenHeight, isPortrait, isPhone, isTablet, isDesktop, isLargeScreen });

  // Configuration du header selon l'étape
  useEffect(() => {
    if (isLargeScreen) {
      // Sur iPad/Desktop paysage : masquer complètement le header
      navigation.setOptions({
        headerShown: false,
      });
    } else if ((step === 'explorer' || step === 'mentor') && isIpadPortrait) {
      // Sur iPad portrait pages connexion : masquer le header (on utilise le bouton personnalisé)
      navigation.setOptions({
        headerShown: false,
      });
    } else if (step === 'explorer' || step === 'mentor') {
      // Sur mobile : montrer le bouton back
      // Sur Android : juste la flèche (évite le chevauchement avec le titre)
      // Sur iOS : flèche + texte "Retour"
      const isAndroid = Platform.OS === 'android';
      navigation.setOptions({
        headerShown: true,
        headerLeft: () => (
          <TouchableOpacity 
            onPress={() => setStep('role_choice')}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              paddingLeft: 10,
              paddingRight: isAndroid ? 8 : 0,
            }}
          >
            <Text style={{ fontSize: 24, marginRight: isAndroid ? 0 : 4 }}>←</Text>
            {!isAndroid && (
              <Text style={{ fontSize: 16, color: ApexTheme2025.colors.gray700, fontWeight: '600' }}>
                {t('auth.back_button')}
              </Text>
            )}
          </TouchableOpacity>
        ),
      });
    } else {
      // Sur mobile page d'accueil : header normal
      navigation.setOptions({
        headerShown: true,
        headerLeft: undefined,
      });
    }
  }, [step, navigation, t, isLargeScreen]);

  // Gestion Explorateur (avec auto-création si nouveau)
  const handleExplorerSubmit = () => {
    if (explorerName.length < 3) {
      Alert.alert(t('global.error'), "Le nom doit faire au moins 3 caractères.");
      return;
    }
    if (explorerPin.length !== 4) {
      Alert.alert(t('global.error'), "Le PIN doit faire exactement 4 chiffres.");
      return;
    }
    
    // Le backend déterminera si c'est une connexion ou une création
    // On passe le niveau d'âge et le genre pour les nouveaux comptes
    // Le genre est sauvegardé dans AsyncStorage par useAuth
    login(explorerName, explorerPin, 'explorer_solo', explorerAgeLevel, explorerGender);
  };

  // Gestion Mentor
  const handleMentorLogin = () => {
    if (!mentorEmail || !mentorPassword) {
      Alert.alert(t('global.error'), "Veuillez entrer votre email et mot de passe.");
      return;
    }
    login(mentorEmail, mentorPassword, 'mentor'); 
  };

  const handleMentorSignup = () => {
    if (!mentorName || !mentorEmail || !mentorPassword) {
      Alert.alert(t('global.error'), "Veuillez remplir tous les champs.");
      return;
    }
    if (!privacyConsent) {
      Alert.alert(t('global.error'), t('privacy.consent_required'));
      return;
    }
    signUpMentor(mentorName, mentorEmail, mentorPassword);
  };

  // --- ÉTAPE 1 : CHOIX DU RÔLE ---
  if (step === 'role_choice') {
    // DEBUG: Afficher les valeurs pour vérifier
    console.log('🖼️ DEBUG Image:', { isPortrait, screenWidth, screenHeight, decalage: isPortrait ? 0 : -screenWidth * 0.15 });
    
    return (
      <View style={{ flex: 1, backgroundColor: ApexTheme2025.colors.background, overflow: 'visible' }}>
        <LinearGradient
          colors={[
            '#EEF2FF', // Indigo très pâle
            '#F5F3FF', // Violet très pâle
            '#FDF4FF', // Fuchsia très pâle
            '#FFFFFF', // Blanc
          ]}
          locations={[0, 0.35, 0.65, 1]}
          style={{ flex: 1, overflow: 'visible' }}
        >
          {/* Cercle décoratif en haut à droite - mobile uniquement */}
          {isPhone && (
            <View style={{
              position: 'absolute',
              top: -80,
              right: -80,
              width: 200,
              height: 200,
              borderRadius: 100,
              backgroundColor: '#6366F1',
              opacity: 0.04,
            }} />
          )}
          {/* Cercle décoratif en bas à gauche - mobile uniquement */}
          {isPhone && (
            <View style={{
              position: 'absolute',
              bottom: -60,
              left: -60,
              width: 160,
              height: 160,
              borderRadius: 80,
              backgroundColor: '#10B981',
              opacity: 0.04,
            }} />
          )}
          {/* Sélecteur de langue pour iPad (portrait ET paysage) et Desktop */}
          {showLanguageSelector && (
            <TouchableOpacity 
              onPress={() => {
                const currentLang = i18n.language.substring(0, 2);
                const nextLang = currentLang === 'fr' ? 'en' : 'fr';
                i18n.changeLanguage(nextLang);
              }}
              style={{ 
                position: 'absolute',
                top: isIpadLandscape ? 105 : 50,
                right: 32,
                zIndex: 100,
                flexDirection: 'row',
                alignItems: 'center',
                gap: 8,
                paddingVertical: 10,
                paddingHorizontal: 16,
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                borderRadius: 30,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 8,
              }}
            >
              <Text style={{ fontSize: 24 }}>
                {i18n.language.substring(0, 2) === 'fr' ? '🇫🇷' : '🇬🇧'}
              </Text>
              <Text style={{ 
                fontSize: 15, 
                fontWeight: '600', 
                color: '#374151',
              }}>
                {i18n.language.substring(0, 2) === 'fr' ? 'FR' : 'EN'}
              </Text>
            </TouchableOpacity>
          )}

          {/* Background image UNIQUEMENT sur iPad/Desktop (même en portrait) */}
          {showBackgroundImage && (
            <>
              <Image 
                source={backgroundImageSource}
                style={{
                  position: 'absolute',
                  // En portrait : image étirée, alignée sur le bord gauche pour garder le mentor visible
                  // En paysage iPad : décalée vers la gauche pour dégager la montagne à droite
                  top: isPortrait ? -screenHeight * 0.12 : roleBackgroundOffset,
                  left: isIpadLandscape ? -screenWidth * 0.25 : (isPortrait ? 0 : roleBackgroundDimensions.left),
                  width: isIpadLandscape ? screenWidth * 1.4 : (isPortrait ? screenWidth * 1.2 : roleBackgroundDimensions.width),
                  height: isPortrait ? screenHeight * 1.25 : screenHeight,
                  opacity: (isIpadPortrait || isIpadLandscape) ? 0.75 : 0.85,
                }}
                resizeMode="cover"
              />
              {/* Overlay pour atténuer les couleurs vives sur iPad */}
              {(isIpadPortrait || isIpadLandscape) && (
                <View style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  backgroundColor: 'rgba(0, 0, 0, 0.15)',
                }} />
              )}
            </>
          )}
          
      <SafeAreaView style={styles.safeArea}>
            <ScrollView 
              contentContainerStyle={{
                flexGrow: 1,
                paddingHorizontal: isLargeScreen ? 80 : (isWeb ? 40 : 20),
                paddingTop: isDesktopWeb ? 20 : (isLargeScreen ? 50 : (isWeb ? 80 : 20)),
                paddingBottom: isLargeScreen ? 30 : (isWeb ? 40 : 20),
                alignItems: 'center',
                justifyContent: isLargeScreen ? 'flex-start' : 'flex-start',
                minHeight: isLargeScreen ? '100%' : undefined,
              }}
              showsVerticalScrollIndicator={false}
            >
              <View style={{
                width: '100%',
                maxWidth: isLargeScreen ? 950 : (isWeb ? 600 : MAX_WIDTH),
                alignItems: 'center',
              }}>
                <View style={{
                  alignItems: 'center',
                  marginTop: isLargeScreen ? 24 : 0,
                  marginLeft: isIpadLandscape ? '10%' : (isLargeScreen ? '10%' : 0),
                  marginBottom: isLargeScreen ? 24 : (isPhone ? 4 : 8),
                  overflow: 'visible',
                }}>
                  {isPhone ? (
                    // iPhone : Design simple et élégant
                    <View style={{ alignItems: 'center' }}>
                      <Text style={{
                        fontSize: 38,
                        fontWeight: '900',
                        color: '#6366F1',
                        letterSpacing: 4,
                        textAlign: 'center',
                        marginBottom: -2,
                      }}>
                        APEX
                      </Text>
                      <Text style={{
                        fontSize: 24,
                        fontWeight: '700',
                        color: '#8B5CF6',
                        textAlign: 'center',
                        fontStyle: 'italic',
                        letterSpacing: 2,
                        transform: [{ rotate: '-4deg' }],
                        fontFamily: Platform.select({
                          ios: 'Georgia',
                          android: 'serif',
                          default: undefined,
                        }),
                        marginTop: 2,
                      }}>
                        Explorer
                      </Text>
                      <LinearGradient
                        colors={['#6366F1', '#8B5CF6', '#A78BFA']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={{
                          width: 80,
                          height: 4,
                          borderRadius: 2,
                          marginTop: 8,
                          transform: [{ rotate: '-2deg' }],
                        }}
                      />
                    </View>
                  ) : (
                    // iPad/Desktop : Design original
                    <>
                      <Text style={{
                        fontSize: showBackgroundImage ? (isPortrait ? 68 : (isIpadLandscape ? 72 : 92)) : (isLargeScreen ? 66 : (isWeb ? 48 : 32)),
                        fontWeight: '900',
                        color: showBackgroundImage ? '#FFFFFF' : '#6366F1',
                        letterSpacing: 4,
                        textAlign: 'center',
                        textShadowColor: showBackgroundImage ? 'rgba(0, 0, 0, 0.8)' : 'transparent',
                        textShadowOffset: showBackgroundImage ? { width: 0, height: 3 } : { width: 0, height: 0 },
                        textShadowRadius: showBackgroundImage ? 8 : 0,
                        marginBottom: 2,
                      }}>
                        APEX
                      </Text>
                      <Text style={{
                        fontSize: showBackgroundImage ? (isPortrait ? 40 : (isIpadLandscape ? 42 : 54)) : (isLargeScreen ? 38 : (isWeb ? 28 : 20)),
                        fontWeight: '700',
                        color: showBackgroundImage ? '#FDFDFD' : '#5B21B6',
                        textAlign: 'center',
                        fontStyle: 'italic',
                        letterSpacing: 1.5,
                        transform: [{ rotate: '-5deg' }],
                        marginTop: 0,
                        marginBottom: isLargeScreen ? 18 : 6,
                        fontFamily: Platform.select({
                          ios: 'Georgia',
                          android: 'serif',
                          default: undefined,
                        }),
                        textShadowColor: showBackgroundImage ? 'rgba(0, 0, 0, 0.65)' : 'transparent',
                        textShadowOffset: showBackgroundImage ? { width: 0, height: 2 } : { width: 0, height: 0 },
                        textShadowRadius: showBackgroundImage ? 5 : 0,
                      }}>
                        Explorer
                      </Text>
                      <LinearGradient
                        colors={['rgba(255,255,255,0.9)', 'rgba(255,255,255,0.2)']}
                        start={{ x: 0, y: 0.5 }}
                        end={{ x: 1, y: 0.5 }}
                        style={{
                          width: showBackgroundImage ? (isPortrait ? 130 : 150) : 120,
                          height: 4,
                          borderRadius: 4,
                          transform: [{ rotate: '-2deg' }],
                          shadowColor: '#000',
                          shadowOpacity: showBackgroundImage ? 0.2 : 0.05,
                          shadowOffset: { width: 0, height: 2 },
                          shadowRadius: 4,
                          marginBottom: isLargeScreen ? 12 : 4,
                        }}
                      />
                    </>
                  )}
                </View>
                {/* "Bienvenue dans l'aventure" - masqué sur mobile, visible sur desktop web */}
                {isIpadLandscape ? null : isIpadPortrait ? null : isDesktopWeb ? (
                  <Text style={{
                    fontSize: showBackgroundImage ? (isLargeScreen ? 30 : 22) : (isLargeScreen ? 24 : (isWeb ? 18 : 16)),
                    color: showBackgroundImage ? '#FFFFFF' : '#6B7280',
                    marginBottom: isLargeScreen ? 52 : (isWeb ? 48 : 34),
                    textAlign: 'center',
                    fontWeight: isLargeScreen ? '600' : '500',
                    marginLeft: isLargeScreen ? '10%' : 0,
                    textShadowColor: showBackgroundImage ? 'rgba(0, 0, 0, 0.7)' : 'transparent',
                    textShadowOffset: showBackgroundImage ? { width: 1, height: 1 } : { width: 0, height: 0 },
                    textShadowRadius: showBackgroundImage ? 4 : 0,
                    marginTop: isLargeScreen ? 4 : 0,
                  }}>{t('auth.welcome_title')}</Text>
                ) : null}

                <View style={{
                  width: '100%',
                  maxWidth: isLargeScreen ? 900 : (isWeb ? 500 : 400),
                  marginLeft: isIpadPortrait ? '68%' : (isLargeScreen ? '5%' : 0),
                  marginTop: isIpadPortrait ? 460 : 0,
                }}>
                  {!isIpadLandscape && (
                  <View style={{
                    ...(isIpadPortrait ? {
                      alignSelf: 'center',
                      marginBottom: 28,
                      marginTop: 0,
                    } : {}),
                  }}>
                  <Text style={{
                    fontSize: isIpadPortrait ? 34 : (isLargeScreen ? 32 : (isWeb ? 26 : 20)),
                    fontWeight: '800',
                    color: showBackgroundImage ? '#FFFFFF' : '#1F2937',
                    marginBottom: isIpadPortrait ? 0 : (isLargeScreen ? 80 : (isWeb ? 32 : 12)),
                    marginTop: isIpadPortrait ? 0 : (isLargeScreen ? 170 : (isPhone ? 28 : 0)),
                    textAlign: 'center',
                    paddingLeft: isLargeScreen && !isIpadPortrait ? '45%' : 0,
                    textShadowColor: showBackgroundImage ? 'rgba(0, 0, 0, 0.85)' : 'transparent',
                    textShadowOffset: showBackgroundImage ? { width: 0, height: 2 } : { width: 0, height: 0 },
                    textShadowRadius: showBackgroundImage ? 6 : 0,
                    textTransform: isIpadPortrait ? 'uppercase' : 'none',
                    letterSpacing: isIpadPortrait ? 2 : undefined,
                    ...(showBackgroundImage && isPortrait && !isIpadPortrait ? {
                      position: 'absolute',
                      top: 320,
                      right: '-50%',
                      width: '65%',
                    } : {}),
                  }}>{t('auth.who_are_you')}</Text>
                  </View>
                  )}
                  <View style={{ 
                    flexDirection: isIpadPortrait ? 'column' : (isLargeScreen ? 'row' : 'column'),
                    justifyContent: isLargeScreen && !isIpadPortrait ? 'space-between' : 'flex-start',
                    alignItems: isIpadPortrait ? 'center' : (isLargeScreen ? 'flex-end' : 'stretch'),
                    gap: isIpadPortrait ? 0 : (isLargeScreen ? 60 : 0),
                    width: '100%',
                    minHeight: isLargeScreen && !isIpadPortrait ? 400 : (showBackgroundImage && isPortrait && !isIpadPortrait ? 700 : undefined),
                    paddingHorizontal: isIpadPortrait ? 0 : (isLargeScreen ? '5%' : 0),
                    position: showBackgroundImage && isPortrait && !isIpadPortrait ? 'relative' : undefined,
                  }}>
                  {/* Titre "Qui es-tu ?" pour iPad paysage */}
                  {isIpadLandscape && (
                    <Text style={{
                      position: 'absolute',
                      left: '54%',
                      bottom: '58%',
                      width: 360,
                      fontSize: 28,
                      fontWeight: '800',
                      color: '#FFFFFF',
                      textTransform: 'uppercase',
                      letterSpacing: 3,
                      textAlign: 'center',
                      textShadowColor: 'rgba(0, 0, 0, 0.85)',
                      textShadowOffset: { width: 0, height: 2 },
                      textShadowRadius: 6,
                    }}>
                      {t('auth.who_are_you')}
                    </Text>
                  )}
                  {/* Bouton Explorateur - EN PREMIER sur iPad Portrait */}
                  <TouchableOpacity 
                    activeOpacity={0.9}
                    onPress={() => setStep('explorer')}
                    style={{ 
                      marginBottom: isLargeScreen ? 0 : 20,
                      flex: showBackgroundImage && isPortrait ? 0 : 1,
                      alignItems: 'center',
                      justifyContent: 'flex-end',
                      paddingBottom: isLargeScreen && !isPortrait ? 0 : (isLargeScreen ? 60 : 0),
                      ...(isIpadPortrait ? {
                        width: '95%',
                        alignSelf: 'center',
                        marginBottom: 24,
                      } : {}),
                      ...(showBackgroundImage && isPortrait && !isIpadPortrait ? {
                        position: 'absolute',
                        top: 620,
                        right: '-50%',
                        width: '65%',
                      } : {}),
                      ...(isIpadLandscape ? {
                        position: 'absolute',
                        left: '54%',
                        bottom: '22%',
                        width: 360,
                      } : {}),
                      ...(isDesktopWeb && !isIpadLandscape ? {
                        position: 'absolute',
                        left: '50%',
                        bottom: '70%',
                        width: 400,
                      } : {}),
                    }}
                  >
                    {showBackgroundImage ? (
                      // iPad/Desktop : Badge glassmorphism avec pulsation (paysage ET portrait)
                      <Animated.View style={{
                        backgroundColor: 'rgba(118, 75, 162, 0.45)',
                        borderRadius: 20,
                        padding: isIpadPortrait ? 24 : 28,
                        paddingHorizontal: isIpadPortrait ? 40 : (isIpadLandscape ? 36 : 28),
                        paddingVertical: isIpadPortrait ? 28 : (isIpadLandscape ? 24 : 28),
                        borderWidth: 3,
                        borderColor: 'rgba(255, 255, 255, 0.85)',
                        shadowColor: '#000',
                        shadowOffset: { width: 0, height: 4 },
                        shadowOpacity: 0.3,
                        shadowRadius: 12,
                        elevation: 8,
                        transform: [{ scale: pulseAnim }],
                        width: isIpadPortrait ? '100%' : (isIpadLandscape ? '100%' : undefined),
                        minHeight: isIpadPortrait ? 110 : (isIpadLandscape ? 120 : undefined),
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}>
                        <Text style={{ 
                          fontSize: isIpadPortrait ? 30 : (isIpadLandscape ? 22 : (isDesktopWeb ? 24 : 32)),
                          color: '#FFFFFF',
                          fontWeight: '900',
                          marginBottom: isIpadPortrait ? 8 : ((isIpadLandscape) ? 6 : 8),
                          textAlign: 'center',
                          textShadowColor: 'rgba(0, 0, 0, 0.9)',
                          textShadowOffset: { width: 0, height: 2 },
                          textShadowRadius: 8,
                          letterSpacing: isIpadPortrait ? 1 : (isIpadLandscape ? 2 : 0),
                          textTransform: isIpadLandscape ? 'uppercase' : 'none',
                        }}>
                          {t('auth.explorer_button')}
                        </Text>
                        <Text style={{ 
                          fontSize: isIpadPortrait ? 18 : (isIpadLandscape ? 20 : (isDesktopWeb ? 15 : 17)),
                          color: '#FFFFFF',
                          textAlign: 'center',
                          textShadowColor: 'rgba(0, 0, 0, 0.9)',
                          textShadowOffset: { width: 0, height: 2 },
                          textShadowRadius: 8,
                          fontStyle: 'italic',
                          fontWeight: '600',
                          lineHeight: isIpadPortrait ? 24 : undefined,
                        }}>
                          {t('auth.explorer_subtitle')}
                        </Text>
                      </Animated.View>
                    ) : (
                      // Mobile : Carte avec effet glow et profondeur
                    <View style={[
                      styles.roleButton,
                      {
                        backgroundColor: '#FFFFFF',
                          borderRadius: getBorderRadius(24, deviceType),
                          padding: isPhone ? 20 : getSpacing(24, deviceType),
                          borderWidth: 0,
                        shadowColor: '#6366F1',
                        shadowOffset: { width: 0, height: 8 },
                        shadowOpacity: 0.25,
                        shadowRadius: 24,
                        elevation: 10,
                        width: '100%',
                        overflow: 'hidden',
                      }
                    ]}>
                      {/* Effet glow en haut de la carte */}
                      <View style={{
                        position: 'absolute',
                        top: -30,
                        left: '50%',
                        marginLeft: -60,
                        width: 120,
                        height: 60,
                        backgroundColor: '#6366F1',
                        borderRadius: 60,
                        opacity: 0.12,
                        transform: [{ scaleX: 2 }],
                      }} />
                      
                      {/* Bordure dégradée simulée */}
                      <LinearGradient
                          colors={['#E0E7FF', '#F5F3FF', '#FFFFFF']}
                          start={{ x: 0, y: 0 }}
                          end={{ x: 0, y: 1 }}
                          style={[StyleSheet.absoluteFill, { 
                            borderRadius: getBorderRadius(24, deviceType),
                          }]}
                        />
                      
                      {/* Ligne décorative en haut */}
                      <View style={{
                        position: 'absolute',
                        top: 0,
                        left: 20,
                        right: 20,
                        height: 3,
                        backgroundColor: '#6366F1',
                        borderBottomLeftRadius: 3,
                        borderBottomRightRadius: 3,
                        opacity: 0.6,
                      }} />
                        <View style={{ 
                          position: 'relative', 
                          zIndex: 1, 
                          alignItems: 'center',
                          justifyContent: 'flex-start',
                          flex: 1,
                        }}>
                        <View style={{ flexDirection: 'row', marginBottom: 8 }}>
                          <Image 
                            source={require('../assets/explorateur-removebg-preview.png')}
                            style={{
                                width: 50,
                                height: 50,
                              resizeMode: 'contain',
                              marginRight: -8,
                            }}
                          />
                          <Image 
                            source={require('../assets/Exploratrice-removebg-preview.png')}
                            style={{
                                width: 50,
                                height: 50,
                              resizeMode: 'contain',
                            }}
                          />
                        </View>
                        <Text style={[styles.roleButtonText, { 
                            fontSize: getFontSize(22, deviceType),
                            color: ApexTheme2025.colors.primary,
                            fontWeight: '800',
                            marginBottom: 6,
                        }]}>
                          {t('auth.explorer_title')}
                        </Text>
                        <Text style={[styles.roleButtonSubtext, { 
                            fontSize: getFontSize(14, deviceType),
                          color: ApexTheme2025.colors.gray600,
                          textAlign: 'center',
                            lineHeight: 20,
                            paddingHorizontal: 0,
                        }]}>
                          {t('auth.explorer_subtitle')}
                        </Text>
                      </View>
                    </View>
                    )}
                  </TouchableOpacity>
                  {/* Bouton Mentor - EN SECOND sur iPad Portrait */}
                  <TouchableOpacity 
                    activeOpacity={0.9}
                    onPress={() => setStep('mentor')}
                    style={{ 
                      flex: showBackgroundImage && isPortrait ? 0 : 1,
                      alignItems: 'center',
                      justifyContent: 'flex-end',
                      paddingBottom: isLargeScreen && !isPortrait ? 0 : (isLargeScreen ? 60 : 0),
                      ...(isIpadPortrait ? {
                        width: '95%',
                        alignSelf: 'center',
                      } : {}),
                      ...(showBackgroundImage && isPortrait && !isIpadPortrait ? {
                        position: 'absolute',
                        top: 400,
                        right: '-50%',
                        width: '65%',
                      } : {}),
                      ...(isIpadLandscape ? {
                        position: 'absolute',
                        left: '54%',
                        bottom: '-15%',
                        width: 360,
                      } : {}),
                      ...(isDesktopWeb && !isIpadLandscape ? {
                        position: 'absolute',
                        left: '50%',
                        bottom: '33%',
                        width: 400,
                      } : {}),
                    }}
                  >
                    {showBackgroundImage ? (
                      // iPad/Desktop : Badge glassmorphism avec pulsation (paysage ET portrait)
                      <Animated.View style={{
                        backgroundColor: 'rgba(17, 153, 142, 0.45)',
                        borderRadius: 20,
                        padding: isIpadPortrait ? 24 : 28,
                        paddingHorizontal: isIpadPortrait ? 40 : (isIpadLandscape ? 36 : 28),
                        paddingVertical: isIpadPortrait ? 28 : (isIpadLandscape ? 24 : 28),
                        borderWidth: 3,
                        borderColor: 'rgba(255, 255, 255, 0.85)',
                        shadowColor: '#000',
                        shadowOffset: { width: 0, height: 4 },
                        shadowOpacity: 0.3,
                        shadowRadius: 12,
                        elevation: 8,
                        transform: [{ scale: pulseAnim }],
                        width: isIpadPortrait ? '100%' : (isIpadLandscape ? '100%' : undefined),
                        minHeight: isIpadPortrait ? 110 : (isIpadLandscape ? 120 : undefined),
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}>
                        <Text style={{ 
                          fontSize: isIpadPortrait ? 30 : (isIpadLandscape ? 22 : (isDesktopWeb ? 24 : 32)),
                          color: '#FFFFFF',
                          fontWeight: '900',
                          marginBottom: isIpadPortrait ? 8 : ((isIpadLandscape) ? 6 : 8),
                          textAlign: 'center',
                          textShadowColor: 'rgba(0, 0, 0, 0.9)',
                          textShadowOffset: { width: 0, height: 2 },
                          textShadowRadius: 8,
                          letterSpacing: isIpadPortrait ? 1 : (isIpadLandscape ? 2 : 0),
                          textTransform: isIpadLandscape ? 'uppercase' : 'none',
                        }}>
                          {t('auth.mentor_button')}
                        </Text>
                        <Text style={{ 
                          fontSize: isIpadPortrait ? 18 : (isIpadLandscape ? 20 : (isDesktopWeb ? 15 : 17)),
                          color: '#FFFFFF',
                          textAlign: 'center',
                          textShadowColor: 'rgba(0, 0, 0, 0.9)',
                          textShadowOffset: { width: 0, height: 2 },
                          textShadowRadius: 8,
                          fontStyle: 'italic',
                          fontWeight: '600',
                          lineHeight: isIpadPortrait ? 24 : undefined,
                        }}>
                          {t('auth.mentor_subtitle')}
                        </Text>
                      </Animated.View>
                    ) : (
                      // Mobile : Carte avec effet glow et profondeur
                    <View style={[
                      styles.roleButton,
                      {
                        backgroundColor: '#FFFFFF',
                          borderRadius: getBorderRadius(24, deviceType),
                          padding: isPhone ? 20 : getSpacing(24, deviceType),
                          borderWidth: 0,
                        shadowColor: '#10B981',
                        shadowOffset: { width: 0, height: 8 },
                        shadowOpacity: 0.25,
                        shadowRadius: 24,
                        elevation: 10,
                        width: '100%',
                        overflow: 'hidden',
                      }
                    ]}>
                      {/* Effet glow en haut de la carte */}
                      <View style={{
                        position: 'absolute',
                        top: -30,
                        left: '50%',
                        marginLeft: -60,
                        width: 120,
                        height: 60,
                        backgroundColor: '#10B981',
                        borderRadius: 60,
                        opacity: 0.12,
                        transform: [{ scaleX: 2 }],
                      }} />
                      
                      {/* Bordure dégradée simulée */}
                      <LinearGradient
                          colors={['#D1FAE5', '#ECFDF5', '#FFFFFF']}
                          start={{ x: 0, y: 0 }}
                          end={{ x: 0, y: 1 }}
                          style={[StyleSheet.absoluteFill, { 
                            borderRadius: getBorderRadius(24, deviceType),
                          }]}
                        />
                      
                      {/* Ligne décorative en haut */}
                      <View style={{
                        position: 'absolute',
                        top: 0,
                        left: 20,
                        right: 20,
                        height: 3,
                        backgroundColor: '#10B981',
                        borderBottomLeftRadius: 3,
                        borderBottomRightRadius: 3,
                        opacity: 0.6,
                      }} />
                        <View style={{ 
                          position: 'relative', 
                          zIndex: 1, 
                          alignItems: 'center',
                          justifyContent: 'flex-start',
                          flex: 1,
                        }}>
                        <View style={{ flexDirection: 'row', marginBottom: 8 }}>
                          <Image 
                            source={require('../assets/mentorhomme-removebg-preview.png')}
                            style={{
                                width: 50,
                                height: 50,
                              resizeMode: 'contain',
                              marginRight: -8,
                            }}
                          />
                          <Image 
                            source={require('../assets/mentorfemme-removebg-preview.png')}
                            style={{
                                width: 50,
                                height: 50,
                              resizeMode: 'contain',
                            }}
                          />
                        </View>
                        <Text style={[styles.roleButtonText, { 
                            fontSize: getFontSize(22, deviceType),
                            color: ApexTheme2025.colors.success,
                            fontWeight: '800',
                            marginBottom: 6,
                        }]}>
                          {t('auth.mentor_title')}
                        </Text>
                        <Text style={[styles.roleButtonSubtext, { 
                            fontSize: getFontSize(14, deviceType),
                          color: ApexTheme2025.colors.gray600,
                          textAlign: 'center',
                            lineHeight: 20,
                            paddingHorizontal: 0,
                        }]}>
                          {t('auth.mentor_subtitle')}
                        </Text>
                      </View>
                    </View>
                    )}
            </TouchableOpacity>
          </View>
          </View>

                {/* Texte "Prêt pour l'aventure" - mobile uniquement, stylisé */}
                {!showBackgroundImage && (
                  <View style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginTop: getSpacing(28, deviceType),
                    gap: 8,
                  }}>
                    <View style={{
                      width: 30,
                      height: 1,
                      backgroundColor: '#A78BFA',
                      opacity: 0.4,
                    }} />
                    <Text style={{ 
                      color: '#6366F1',
                      fontSize: getFontSize(13, deviceType),
                      fontWeight: '600',
                      letterSpacing: 1,
                    }}>
                      {t('auth.choose_role')}
                    </Text>
                    <Text style={{ fontSize: 16 }}>🚀</Text>
                    <View style={{
                      width: 30,
                      height: 1,
                      backgroundColor: '#A78BFA',
                      opacity: 0.4,
                    }} />
                  </View>
                )}
        </View>
            </ScrollView>
            
            {/* Texte "Prêt pour l'aventure" - iPad paysage uniquement */}
            {showBackgroundImage && !isIpadPortrait && (
              <View style={{
                position: 'absolute',
                bottom: 20,
                right: 30,
                alignItems: 'flex-end',
              }}>
                <Text style={{
                  color: '#FFFFFF',
                  fontSize: 18,
                  fontWeight: '600',
                  textAlign: 'center',
                  textShadowColor: 'rgba(0, 0, 0, 0.9)',
                  textShadowOffset: { width: 0, height: 2 },
                  textShadowRadius: 8,
                }}>
                  {t('auth.choose_role')}
                </Text>
              </View>
            )}
      </SafeAreaView>
        </LinearGradient>
      </View>
    );
  }

  // --- ÉTAPE 2A : FORMULAIRE EXPLORATEUR ---
  if (step === 'explorer') {
    return (
      <View style={{ flex: 1, backgroundColor: ApexTheme2025.colors.background }}>
        {/* Background Image - floutée et estompée */}
        {showBackgroundImage && (
          <View style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            overflow: 'hidden',
          }}>
            <Image 
              source={backgroundImageSource}
              blurRadius={3}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                resizeMode: 'cover',
                opacity: 0.6,
              }}
            />
            {/* Overlay sombre */}
            <View style={{
              position: 'absolute',
              width: '100%',
              height: '100%',
              backgroundColor: 'rgba(0, 0, 0, 0.4)',
            }} />
          </View>
        )}

        <LinearGradient
          colors={showBackgroundImage ? ['rgba(0,0,0,0.05)', 'rgba(0,0,0,0.02)'] : [
            '#F0F9FF', // Bleu ciel très pâle
            '#FCE7F3', // Rose très pâle
            '#FEF9C3', // Jaune très pâle
            '#FFFFFF', // Blanc
          ]}
          locations={showBackgroundImage ? [0, 1] : [0, 0.3, 0.7, 1]}
          style={{ flex: 1 }}
        >
      <SafeAreaView style={[styles.safeArea, { backgroundColor: 'transparent' }]}>
            {/* Bouton Retour pour iPad - positionné sous la barre d'état */}
            {(isLargeScreen || isIpadPortrait) && (
              <TouchableOpacity 
                onPress={() => setStep('role_choice')}
                style={{
                  position: 'absolute',
                  top: isIpadLandscape ? 90 : (isIpadPortrait ? 70 : 50),
                  left: 32,
                  zIndex: 10,
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  paddingHorizontal: 20,
                  paddingVertical: 12,
                  borderRadius: 12,
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 8,
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.15,
                  shadowRadius: 4,
                }}
              >
                <Text style={{ fontSize: 20, color: ApexTheme2025.colors.primary }}>←</Text>
                <Text style={{ 
                  fontSize: 15, 
                  color: ApexTheme2025.colors.primary, 
                  fontWeight: '600',
                }}>
                  {t('auth.back_button')}
                </Text>
              </TouchableOpacity>
            )}
            
            {/* Sélecteur de langue pour iPad (portrait ET paysage) et Desktop */}
            {showLanguageSelector && (
              <TouchableOpacity 
                onPress={() => {
                  const currentLang = i18n.language.substring(0, 2);
                  const nextLang = currentLang === 'fr' ? 'en' : 'fr';
                  i18n.changeLanguage(nextLang);
                }}
                style={{ 
                  position: 'absolute',
                  top: isIpadLandscape ? 90 : (isIpadPortrait ? 70 : 50),
                  right: 32,
                  zIndex: 10,
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 8,
                  paddingVertical: 10,
                  paddingHorizontal: 16,
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  borderRadius: 30,
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.1,
                  shadowRadius: 8,
                }}
              >
                <Text style={{ fontSize: 24 }}>
                  {i18n.language.substring(0, 2) === 'fr' ? '🇫🇷' : '🇬🇧'}
                </Text>
                <Text style={{ 
                  fontSize: 15, 
                  fontWeight: '600', 
                  color: '#374151',
                }}>
                  {i18n.language.substring(0, 2) === 'fr' ? 'FR' : 'EN'}
                </Text>
              </TouchableOpacity>
            )}
            
            <KeyboardAwareScrollView 
              contentContainerStyle={[styles.scrollContent, { 
                paddingTop: isLargeScreen ? (isIpadLandscape ? 40 : 40) : (isIpadPortrait ? 40 : 5),
                paddingBottom: 40,
                paddingHorizontal: isLargeScreen ? 80 : 20,
                justifyContent: 'flex-start',
                flexGrow: 1,
              }]}
              showsVerticalScrollIndicator={true}
              keyboardShouldPersistTaps="handled"
              enableOnAndroid={true}
              extraScrollHeight={20}
            >
              {isLargeScreen ? (
                // iPad Paysage / Desktop : Carte horizontale (avatar gauche, formulaire droite)
                <View style={{ 
                  maxWidth: 750,
                  width: '100%',
                  alignSelf: 'center',
                  marginTop: isDesktopWeb ? 180 : 60,
                }}>
                  <View style={{
                    flexDirection: 'row',
                    backgroundColor: 'rgba(255, 255, 255, 0.98)',
                    borderRadius: 28,
                    overflow: 'hidden',
                    ...ApexTheme2025.shadows.xl,
                    borderWidth: 1,
                    borderColor: 'rgba(99, 102, 241, 0.15)',
                  }}>
                      {/* Partie gauche : Choix d'avatar */}
                      <View style={{ 
                        width: 200,
                        backgroundColor: '#F5F3FF',
                        padding: 24,
                        alignItems: 'center',
                        justifyContent: 'center',
                        borderRightWidth: 1,
                        borderRightColor: '#E5E7EB',
                      }}>
                        <Text style={{
                          fontSize: 20,
                          fontWeight: '800',
                          color: ApexTheme2025.colors.primary,
                          marginBottom: 4,
                          textAlign: 'center',
                        }}>
                          {t('auth.explorer_title')}
                        </Text>
                        <Text style={{
                          fontSize: 13,
                          color: explorerGenderLoaded ? '#10B981' : ApexTheme2025.colors.gray500,
                          marginBottom: 20,
                        }}>
                          {explorerGenderLoaded ? t('auth.current_avatar') : t('auth.choose_avatar')}
                        </Text>
                        <View style={{ gap: 12 }}>
                          <TouchableOpacity 
                            onPress={() => setExplorerGender('male')}
                            style={{
                              backgroundColor: explorerGender === 'male' ? '#6366F1' : '#FFFFFF',
                              borderRadius: 16,
                              padding: 12,
                              alignItems: 'center',
                              borderWidth: 2,
                              borderColor: explorerGender === 'male' ? '#6366F1' : '#E5E7EB',
                              width: 100,
                            }}
                          >
                            <Image 
                              source={require('../assets/explorateur-removebg-preview.png')}
                              style={{ width: 50, height: 50, resizeMode: 'contain' }}
                            />
                            <Text style={{
                              fontSize: 12,
                              fontWeight: '600',
                              color: explorerGender === 'male' ? '#FFFFFF' : '#6B7280',
                              marginTop: 4,
                            }}>
                              Garçon
                            </Text>
                          </TouchableOpacity>
                          <TouchableOpacity 
                            onPress={() => setExplorerGender('female')}
                            style={{
                              backgroundColor: explorerGender === 'female' ? '#6366F1' : '#FFFFFF',
                              borderRadius: 16,
                              padding: 12,
                              alignItems: 'center',
                              borderWidth: 2,
                              borderColor: explorerGender === 'female' ? '#6366F1' : '#E5E7EB',
                              width: 100,
                            }}
                          >
                            <Image 
                              source={require('../assets/Exploratrice-removebg-preview.png')}
                              style={{ width: 50, height: 50, resizeMode: 'contain' }}
                            />
                            <Text style={{
                              fontSize: 12,
                              fontWeight: '600',
                              color: explorerGender === 'female' ? '#FFFFFF' : '#6B7280',
                              marginTop: 4,
                            }}>
                              Fille
                            </Text>
                          </TouchableOpacity>
                        </View>
                      </View>

                      {/* Partie droite : Formulaire */}
                      <View style={{ flex: 1, padding: 28 }}>
                      {/* Info text - simple et élégant */}
                      <Text style={{
                        fontSize: 13,
                        color: ApexTheme2025.colors.gray500,
                        marginBottom: 20,
                        textAlign: 'center',
                        lineHeight: 18,
                      }}>
                        {t('auth.explorer_tip_returning')} • {t('auth.explorer_tip_new')}
                      </Text>

                      {/* Name Input */}
                      <View style={{ marginBottom: 24 }}>
                        <Text style={{
                          fontSize: 15,
                          fontWeight: '600',
                          color: ApexTheme2025.colors.gray800,
                          marginBottom: 10,
                          letterSpacing: 0.3,
                        }}>
                          {t('auth.explorer_name_label')}
                        </Text>
                        <TextInput
                          style={{
                            backgroundColor: '#FFFFFF',
                            borderRadius: 14,
                            padding: 18,
                            fontSize: 17,
                            color: ApexTheme2025.colors.gray900,
                            borderWidth: 1.5,
                            borderColor: ApexTheme2025.colors.gray300,
                          }}
                          placeholder={t('auth.explorer_name_placeholder')}
                          value={explorerName}
                          onChangeText={setExplorerName}
                          placeholderTextColor={ApexTheme2025.colors.gray400}
                          editable={!loading}
                          autoFocus
                        />
                      </View>

                      {/* PIN Input */}
                      <View style={{ marginBottom: 36 }}>
                        <Text style={{
                          fontSize: 15,
                          fontWeight: '600',
                          color: ApexTheme2025.colors.gray800,
                          marginBottom: 10,
                          letterSpacing: 0.3,
                        }}>
                          {t('auth.explorer_pin_label')}
                        </Text>
                        <TextInput
                          style={{
                            backgroundColor: '#FFFFFF',
                            borderRadius: 14,
                            padding: 18,
                            fontSize: 17,
                            color: ApexTheme2025.colors.gray900,
                            borderWidth: 1.5,
                            borderColor: ApexTheme2025.colors.gray300,
                          }}
                          placeholder={t('auth.explorer_pin_placeholder')}
                          value={explorerPin}
                          onChangeText={(text) => setExplorerPin(text.replace(/[^0-9]/g, ''))}
                          keyboardType="number-pad"
                          maxLength={4}
                          placeholderTextColor={ApexTheme2025.colors.gray400}
                          editable={!loading}
                          secureTextEntry
                        />
                      </View>

                      {/* Sélecteur de niveau d'âge */}
                      <View style={{ marginBottom: 20 }}>
                        <Text style={{
                          fontSize: 15,
                          fontWeight: '600',
                          color: ApexTheme2025.colors.gray700,
                          marginBottom: 12,
                        }}>
                          {t('age_level.title')}
                        </Text>
                        <View style={{ flexDirection: 'row', gap: 10 }}>
                          {[
                            { value: 'explorer' as const, emoji: '🌱', nameKey: 'age_level.explorer_name', ageKey: 'age_level.explorer_age' },
                            { value: 'challenger' as const, emoji: '⚡', nameKey: 'age_level.challenger_name', ageKey: 'age_level.challenger_age' },
                            { value: 'leader' as const, emoji: '🚀', nameKey: 'age_level.leader_name', ageKey: 'age_level.leader_age' },
                          ].map((level) => (
                            <TouchableOpacity
                              key={level.value}
                              onPress={() => setExplorerAgeLevel(level.value)}
                              style={{
                                flex: 1,
                                backgroundColor: explorerAgeLevel === level.value ? '#EEF2FF' : '#F9FAFB',
                                borderRadius: 12,
                                padding: 14,
                                alignItems: 'center',
                                borderWidth: 2,
                                borderColor: explorerAgeLevel === level.value ? '#667EEA' : '#E5E7EB',
                              }}
                            >
                              <Text style={{ fontSize: 24, marginBottom: 4 }}>{level.emoji}</Text>
                              <Text style={{
                                fontSize: 13,
                                fontWeight: '700',
                                color: explorerAgeLevel === level.value ? '#667EEA' : '#374151',
                              }}>
                                {t(level.nameKey)}
                              </Text>
                              <Text style={{
                                fontSize: 11,
                                color: explorerAgeLevel === level.value ? '#667EEA' : '#9CA3AF',
                              }}>
                                {t(level.ageKey)}
                              </Text>
                            </TouchableOpacity>
                          ))}
                        </View>
                      </View>

                      {/* Submit Button */}
                      <TouchableOpacity
                        onPress={handleExplorerSubmit}
                        disabled={loading}
                        style={{
                          opacity: loading ? 0.6 : 1,
                        }}
                      >
                        <LinearGradient
                          colors={['#667EEA', '#4F89F5', '#667EEA']}
                          style={{
                            borderRadius: 14,
                            padding: 20,
                            alignItems: 'center',
                            ...ApexTheme2025.shadows.colored('#667EEA'),
                          }}
                        >
                          <Text style={{
                            fontSize: 19,
                            fontWeight: '700',
                            color: '#FFFFFF',
                          }}>
                            {loading ? "Chargement..." : t('auth.explorer_submit')}
                          </Text>
                        </LinearGradient>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              ) : (
                // Mobile / iPad Portrait : Layout Vertical
                <View style={[styles.container, { maxWidth: MAX_WIDTH, marginTop: isIpadPortrait ? 40 : 0 }]}>
                {/* Header avec choix du genre */}
                  <View style={{ alignItems: 'center', marginBottom: isPhone ? 12 : getSpacing(24, deviceType), width: '100%' }}>
                  {/* Choix du genre Explorer */}
                  <Text style={{ 
                    fontSize: isPhone ? 14 : 16, 
                    color: explorerGenderLoaded ? '#10B981' : '#6B7280', 
                    marginBottom: 8,
                    fontWeight: '600',
                  }}>
                    {explorerGenderLoaded ? t('auth.current_avatar') : (t('auth.choose_avatar') || 'Choisis ton avatar')}
                  </Text>
                  <View style={{ flexDirection: 'row', marginBottom: isPhone ? 8 : 12, gap: 16 }}>
                    <TouchableOpacity 
                      onPress={() => setExplorerGender('male')}
                      style={{
                        opacity: explorerGender === 'male' ? 1 : 0.5,
                        transform: [{ scale: explorerGender === 'male' ? 1.05 : 1 }],
                        borderWidth: explorerGender === 'male' ? 3 : 0,
                        borderColor: '#6366F1',
                        borderRadius: 50,
                        padding: 4,
                      }}
                    >
                      <Image 
                        source={require('../assets/explorateur-removebg-preview.png')}
                        style={{
                            width: isPhone ? 60 : 80,
                            height: isPhone ? 60 : 80,
                          resizeMode: 'contain',
                        }}
                      />
                    </TouchableOpacity>
                    <TouchableOpacity 
                      onPress={() => setExplorerGender('female')}
                      style={{
                        opacity: explorerGender === 'female' ? 1 : 0.5,
                        transform: [{ scale: explorerGender === 'female' ? 1.05 : 1 }],
                        borderWidth: explorerGender === 'female' ? 3 : 0,
                        borderColor: '#6366F1',
                        borderRadius: 50,
                        padding: 4,
                      }}
                    >
                      <Image 
                        source={require('../assets/Exploratrice-removebg-preview.png')}
                        style={{
                            width: isPhone ? 60 : 80,
                            height: isPhone ? 60 : 80,
                          resizeMode: 'contain',
                        }}
                      />
                    </TouchableOpacity>
                  </View>
                  <Text style={{
                      fontSize: showBackgroundImage && isPortrait ? 38 : (isPhone ? 22 : getFontSize(26, deviceType)),
                    fontWeight: '800',
                    color: showBackgroundImage && isPortrait ? '#FFFFFF' : ApexTheme2025.colors.primary,
                      marginBottom: isPhone ? 2 : 6,
                    textShadowColor: showBackgroundImage && isPortrait ? 'rgba(0, 0, 0, 0.8)' : 'transparent',
                    textShadowOffset: showBackgroundImage && isPortrait ? { width: 0, height: 2 } : { width: 0, height: 0 },
                    textShadowRadius: showBackgroundImage && isPortrait ? 6 : 0,
                  }}>
                    {t('auth.explorer_space')}
                  </Text>
                  <Text style={{
                      fontSize: showBackgroundImage && isPortrait ? 18 : (isPhone ? 13 : getFontSize(15, deviceType)),
                    color: showBackgroundImage && isPortrait ? '#FFFFFF' : ApexTheme2025.colors.gray600,
                    textAlign: 'center',
                    paddingHorizontal: 20,
                    textShadowColor: showBackgroundImage && isPortrait ? 'rgba(0, 0, 0, 0.7)' : 'transparent',
                    textShadowOffset: showBackgroundImage && isPortrait ? { width: 0, height: 1 } : { width: 0, height: 0 },
                    textShadowRadius: showBackgroundImage && isPortrait ? 4 : 0,
                  }}>
                    {t('auth.explorer_instructions')}
            </Text>
                </View>

                {/* Form Card */}
                <View style={{
                  backgroundColor: '#FFFFFF',
                    borderRadius: getBorderRadius(20, deviceType),
                    padding: isPhone ? 16 : getSpacing(24, deviceType),
                  ...ApexTheme2025.shadows.lg,
                  borderWidth: 2,
                  borderColor: ApexTheme2025.colors.primary + '20',
                  width: '100%',
                }}>
                  {/* Info box - plus compact sur iPhone */}
                  <View style={{
                    backgroundColor: ApexTheme2025.colors.primaryLight + '15',
                      borderRadius: getBorderRadius(12, deviceType),
                      padding: isPhone ? 10 : getSpacing(14, deviceType),
                      marginBottom: isPhone ? 12 : getSpacing(18, deviceType),
                    borderLeftWidth: 4,
                    borderLeftColor: ApexTheme2025.colors.primary,
                  }}>
                    <Text style={{
                        fontSize: isPhone ? 12 : getFontSize(14, deviceType),
                      color: ApexTheme2025.colors.gray700,
                        lineHeight: isPhone ? 16 : 20,
                    }}>
                      💡 <Text style={{ fontWeight: '600' }}>{t('auth.explorer_tip_title')}</Text>{'\n'}
                      • {t('auth.explorer_tip_returning')}{'\n'}
                      • {t('auth.explorer_tip_new')}
                    </Text>
                  </View>

                  {/* Name Input */}
                    <View style={{ marginBottom: getSpacing(16, deviceType) }}>
                    <Text style={{
                        fontSize: getFontSize(14, deviceType),
                      fontWeight: '600',
                      color: ApexTheme2025.colors.gray900,
                      marginBottom: 8,
                    }}>
                      {t('auth.explorer_name_label')}
                    </Text>
            <TextInput
                      style={{
                        backgroundColor: ApexTheme2025.colors.gray100,
                          borderRadius: getBorderRadius(12, deviceType),
                          padding: getSpacing(14, deviceType),
                          fontSize: getFontSize(16, deviceType),
                        color: ApexTheme2025.colors.gray900,
                        borderWidth: 2,
                        borderColor: 'transparent',
                      }}
                      placeholder={t('auth.explorer_name_placeholder')}
              value={explorerName}
              onChangeText={setExplorerName}
                      placeholderTextColor={ApexTheme2025.colors.gray400}
              editable={!loading}
              autoFocus
            />
                  </View>

                  {/* PIN Input */}
                    <View style={{ marginBottom: getSpacing(18, deviceType) }}>
                    <Text style={{
                        fontSize: getFontSize(14, deviceType),
                      fontWeight: '600',
                      color: ApexTheme2025.colors.gray900,
                      marginBottom: 8,
                    }}>
                      {t('auth.explorer_pin_label')}
                    </Text>
            <TextInput
                      style={{
                        backgroundColor: ApexTheme2025.colors.gray100,
                          borderRadius: getBorderRadius(12, deviceType),
                          padding: getSpacing(14, deviceType),
                          fontSize: getFontSize(16, deviceType),
                        color: ApexTheme2025.colors.gray900,
                        borderWidth: 2,
                        borderColor: 'transparent',
                      }}
                      placeholder={t('auth.explorer_pin_placeholder')}
              value={explorerPin}
              onChangeText={setExplorerPin}
              keyboardType="numeric"
              maxLength={4}
                      placeholderTextColor={ApexTheme2025.colors.gray400}
              editable={!loading}
              secureTextEntry
              />
            </View>

                  {/* Sélecteur de niveau d'âge - Mobile */}
                  <View style={{ marginBottom: getSpacing(16, deviceType) }}>
                    <Text style={{
                      fontSize: getFontSize(14, deviceType),
                      fontWeight: '600',
                      color: ApexTheme2025.colors.gray700,
                      marginBottom: 10,
                    }}>
                      {t('age_level.title')}
                    </Text>
                    <View style={{ flexDirection: 'row', gap: 8 }}>
                      {[
                        { value: 'explorer' as const, emoji: '🌱', nameKey: 'age_level.explorer_name', ageKey: 'age_level.explorer_age' },
                        { value: 'challenger' as const, emoji: '⚡', nameKey: 'age_level.challenger_name', ageKey: 'age_level.challenger_age' },
                        { value: 'leader' as const, emoji: '🚀', nameKey: 'age_level.leader_name', ageKey: 'age_level.leader_age' },
                      ].map((level) => (
                        <TouchableOpacity
                          key={level.value}
                          onPress={() => setExplorerAgeLevel(level.value)}
                          style={{
                            flex: 1,
                            backgroundColor: explorerAgeLevel === level.value ? '#EEF2FF' : '#F9FAFB',
                            borderRadius: getBorderRadius(10, deviceType),
                            padding: getSpacing(10, deviceType),
                            alignItems: 'center',
                            borderWidth: 2,
                            borderColor: explorerAgeLevel === level.value ? '#667EEA' : '#E5E7EB',
                          }}
                        >
                          <Text style={{ fontSize: getFontSize(20, deviceType), marginBottom: 2 }}>{level.emoji}</Text>
                          <Text style={{
                            fontSize: getFontSize(11, deviceType),
                            fontWeight: '700',
                            color: explorerAgeLevel === level.value ? '#667EEA' : '#374151',
                          }}>
                            {t(level.nameKey)}
                          </Text>
                          <Text style={{
                            fontSize: getFontSize(9, deviceType),
                            color: explorerAgeLevel === level.value ? '#667EEA' : '#9CA3AF',
                          }}>
                            {t(level.ageKey)}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  </View>

                  {/* Submit Button */}
                  <TouchableOpacity
                    onPress={handleExplorerSubmit}
                    disabled={loading}
                    style={{
                      opacity: loading ? 0.6 : 1,
                    }}
                  >
                    <LinearGradient
                      colors={['#667EEA', '#4F89F5', '#667EEA']}
                      style={{
                          borderRadius: getBorderRadius(12, deviceType),
                          padding: getSpacing(16, deviceType),
                        alignItems: 'center',
                        ...ApexTheme2025.shadows.colored('#667EEA'),
                      }}
                    >
                      <Text style={{
                          fontSize: getFontSize(17, deviceType),
                        fontWeight: '700',
                        color: '#FFFFFF',
                      }}>
                        {loading ? "Chargement..." : t('auth.explorer_submit')}
                      </Text>
                    </LinearGradient>
                  </TouchableOpacity>
          </View>
        </View>
              )}
            </KeyboardAwareScrollView>
      </SafeAreaView>
        </LinearGradient>
      </View>
    );
  }

  // --- ÉTAPE 2B : FORMULAIRE MENTOR ---
  if (step === 'mentor') {
    return (
      <View style={{ flex: 1, backgroundColor: ApexTheme2025.colors.background }}>
        {/* Background Image - floutée et estompée (iPad uniquement) */}
        {showBackgroundImage && (
          <View style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            overflow: 'hidden',
          }}>
            <Image 
              source={backgroundImageSource}
              blurRadius={6}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                resizeMode: 'cover',
                opacity: 0.6,
              }}
            />
            {/* Overlay sombre */}
            <View style={{
              position: 'absolute',
              width: '100%',
              height: '100%',
              backgroundColor: 'rgba(0, 0, 0, 0.4)',
            }} />
          </View>
        )}

        <LinearGradient
          colors={showBackgroundImage ? ['rgba(0,0,0,0.05)', 'rgba(0,0,0,0.02)'] : [
            '#F0F9FF', // Bleu ciel très pâle
            '#FCE7F3', // Rose très pâle
            '#FEF9C3', // Jaune très pâle
            '#FFFFFF', // Blanc
          ]}
          locations={showBackgroundImage ? [0, 1] : [0, 0.3, 0.7, 1]}
          style={{ flex: 1 }}
        >
      <SafeAreaView style={[styles.safeArea, { backgroundColor: 'transparent' }]}>
            {/* Bouton Retour pour iPad - positionné sous la barre d'état */}
            {(isLargeScreen || isIpadPortrait) && (
              <TouchableOpacity 
                onPress={() => setStep('role_choice')}
                style={{
                  position: 'absolute',
                  top: isIpadLandscape ? 90 : (isIpadPortrait ? 70 : 50),
                  left: 32,
                  zIndex: 10,
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  paddingHorizontal: 20,
                  paddingVertical: 12,
                  borderRadius: 12,
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 8,
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.15,
                  shadowRadius: 4,
                }}
              >
                <Text style={{ fontSize: 20, color: ApexTheme2025.colors.success }}>←</Text>
                <Text style={{ 
                  fontSize: 15, 
                  color: ApexTheme2025.colors.success, 
                  fontWeight: '600',
                }}>
                  {t('auth.back_button')}
                </Text>
              </TouchableOpacity>
            )}
            
            {/* Sélecteur de langue pour iPad (portrait ET paysage) et Desktop */}
            {showLanguageSelector && (
              <TouchableOpacity 
                onPress={() => {
                  const currentLang = i18n.language.substring(0, 2);
                  const nextLang = currentLang === 'fr' ? 'en' : 'fr';
                  i18n.changeLanguage(nextLang);
                }}
                style={{ 
                  position: 'absolute',
                  top: isIpadLandscape ? 90 : (isIpadPortrait ? 70 : 50),
                  right: 32,
                  zIndex: 10,
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 8,
                  paddingVertical: 10,
                  paddingHorizontal: 16,
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  borderRadius: 30,
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.1,
                  shadowRadius: 8,
                }}
              >
                <Text style={{ fontSize: 24 }}>
                  {i18n.language.substring(0, 2) === 'fr' ? '🇫🇷' : '🇬🇧'}
                </Text>
                <Text style={{ 
                  fontSize: 15, 
                  fontWeight: '600', 
                  color: '#374151',
                }}>
                  {i18n.language.substring(0, 2) === 'fr' ? 'FR' : 'EN'}
                </Text>
              </TouchableOpacity>
            )}
            
            <KeyboardAwareScrollView 
              contentContainerStyle={[styles.scrollContent, { 
                paddingTop: isLargeScreen ? (isIpadLandscape ? 40 : 40) : (isIpadPortrait ? 40 : 8),
                paddingBottom: 40,
                paddingHorizontal: isLargeScreen ? 80 : 20,
                justifyContent: 'flex-start',
                flexGrow: 1,
              }]}
              showsVerticalScrollIndicator={true}
              keyboardShouldPersistTaps="handled"
              enableOnAndroid={true}
              extraScrollHeight={20}
            >
              {isLargeScreen ? (
                // iPad Paysage / Desktop : Carte horizontale (avatar gauche, formulaire droite)
                <View style={{ 
                  maxWidth: 750,
                  width: '100%',
                  alignSelf: 'center',
                  marginTop: isDesktopWeb ? 200 : 100,
                }}>
                  <View style={{
                    flexDirection: 'row',
                    backgroundColor: 'rgba(255, 255, 255, 0.98)',
                    borderRadius: 28,
                    overflow: 'hidden',
                    ...ApexTheme2025.shadows.xl,
                    borderWidth: 1,
                    borderColor: 'rgba(16, 185, 129, 0.15)',
                  }}>
                      {/* Partie gauche : Choix d'avatar */}
                      <View style={{ 
                        width: 200,
                        backgroundColor: '#ECFDF5',
                        padding: 24,
                        alignItems: 'center',
                        justifyContent: 'center',
                        borderRightWidth: 1,
                        borderRightColor: '#E5E7EB',
                      }}>
                        <Text style={{
                          fontSize: 20,
                          fontWeight: '800',
                          color: ApexTheme2025.colors.success,
                          marginBottom: 4,
                          textAlign: 'center',
                        }}>
                          {t('auth.mentor_title')}
                        </Text>
                        <Text style={{
                          fontSize: 13,
                          color: mentorGenderLoaded ? '#10B981' : ApexTheme2025.colors.gray500,
                          marginBottom: 20,
                        }}>
                          {mentorGenderLoaded ? t('auth.current_avatar') : t('auth.choose_avatar')}
                        </Text>
                        <View style={{ gap: 12 }}>
                          <TouchableOpacity 
                            onPress={() => setMentorGender('male')}
                            style={{
                              backgroundColor: mentorGender === 'male' ? '#10B981' : '#FFFFFF',
                              borderRadius: 16,
                              padding: 12,
                              alignItems: 'center',
                              borderWidth: 2,
                              borderColor: mentorGender === 'male' ? '#10B981' : '#E5E7EB',
                              width: 100,
                            }}
                          >
                            <Image 
                              source={require('../assets/mentorhomme-removebg-preview.png')}
                              style={{ width: 50, height: 50, resizeMode: 'contain' }}
                            />
                            <Text style={{
                              fontSize: 12,
                              fontWeight: '600',
                              color: mentorGender === 'male' ? '#FFFFFF' : '#6B7280',
                              marginTop: 4,
                            }}>
                              Homme
                            </Text>
                          </TouchableOpacity>
                          <TouchableOpacity 
                            onPress={() => setMentorGender('female')}
                            style={{
                              backgroundColor: mentorGender === 'female' ? '#10B981' : '#FFFFFF',
                              borderRadius: 16,
                              padding: 12,
                              alignItems: 'center',
                              borderWidth: 2,
                              borderColor: mentorGender === 'female' ? '#10B981' : '#E5E7EB',
                              width: 100,
                            }}
                          >
                            <Image 
                              source={require('../assets/mentorfemme-removebg-preview.png')}
                              style={{ width: 50, height: 50, resizeMode: 'contain' }}
                            />
                            <Text style={{
                              fontSize: 12,
                              fontWeight: '600',
                              color: mentorGender === 'female' ? '#FFFFFF' : '#6B7280',
                              marginTop: 4,
                            }}>
                              Femme
                            </Text>
                          </TouchableOpacity>
                        </View>
                      </View>

                      {/* Partie droite : Formulaire */}
                      <View style={{ flex: 1, padding: 28 }}>
                      {/* Tabs Connexion/Inscription */}
                      <View style={{
                        flexDirection: 'row',
                        backgroundColor: ApexTheme2025.colors.gray100,
                        borderRadius: 14,
                        padding: 4,
                        marginBottom: 32,
                      }}>
                        <TouchableOpacity 
                          onPress={() => setMentorMode('login')}
                          style={{
                            flex: 1,
                            backgroundColor: mentorMode === 'login' ? '#FFFFFF' : 'transparent',
                            borderRadius: 12,
                            padding: 14,
                            alignItems: 'center',
                            ...(mentorMode === 'login' ? ApexTheme2025.shadows.sm : {}),
                          }}
                        >
                          <Text style={{
                            fontSize: 16,
                            fontWeight: mentorMode === 'login' ? '700' : '500',
                            color: mentorMode === 'login' ? ApexTheme2025.colors.success : ApexTheme2025.colors.gray600,
                          }}>
                            {t('auth.mentor_login')}
                          </Text>
                        </TouchableOpacity>
                        
                        <TouchableOpacity 
                          onPress={() => setMentorMode('signup')}
                          style={{
                            flex: 1,
                            backgroundColor: mentorMode === 'signup' ? '#FFFFFF' : 'transparent',
                            borderRadius: 12,
                            padding: 14,
                            alignItems: 'center',
                            ...(mentorMode === 'signup' ? ApexTheme2025.shadows.sm : {}),
                          }}
                        >
                          <Text style={{
                            fontSize: 16,
                            fontWeight: mentorMode === 'signup' ? '700' : '500',
                            color: mentorMode === 'signup' ? ApexTheme2025.colors.success : ApexTheme2025.colors.gray600,
                          }}>
                            {t('auth.mentor_signup')}
                          </Text>
                        </TouchableOpacity>
                      </View>

                      {/* Formulaire */}
                      {mentorMode === 'login' ? (
                        // CONNEXION
                        <>
                          <View style={{ marginBottom: 24 }}>
                            <Text style={{
                              fontSize: 15,
                              fontWeight: '600',
                              color: ApexTheme2025.colors.gray800,
                              marginBottom: 10,
                              letterSpacing: 0.3,
                            }}>
                              {t('auth.mentor_email')}
                            </Text>
                            <TextInput
                              style={{
                                backgroundColor: '#FFFFFF',
                                borderRadius: 14,
                                padding: 18,
                                fontSize: 17,
                                color: ApexTheme2025.colors.gray900,
                                borderWidth: 2,
                                borderColor: ApexTheme2025.colors.gray200,
                              }}
                              placeholder={t('auth.mentor_email_placeholder')}
                              value={mentorEmail}
                              onChangeText={setMentorEmail}
                              keyboardType="email-address"
                              autoCapitalize="none"
                              placeholderTextColor={ApexTheme2025.colors.gray400}
                              editable={!loading}
                            />
                          </View>

                          <View style={{ marginBottom: 32 }}>
                            <Text style={{
                              fontSize: 15,
                              fontWeight: '600',
                              color: ApexTheme2025.colors.gray800,
                              marginBottom: 10,
                              letterSpacing: 0.3,
                            }}>
                              {t('auth.mentor_password')}
                            </Text>
                            <TextInput
                              style={{
                                backgroundColor: '#FFFFFF',
                                borderRadius: 14,
                                padding: 18,
                                fontSize: 17,
                                color: ApexTheme2025.colors.gray900,
                                borderWidth: 2,
                                borderColor: ApexTheme2025.colors.gray200,
                              }}
                              placeholder={t('auth.mentor_password_placeholder')}
                              value={mentorPassword}
                              onChangeText={setMentorPassword}
                              secureTextEntry
                              placeholderTextColor={ApexTheme2025.colors.gray400}
                              editable={!loading}
                            />
                          </View>

                          <TouchableOpacity
                            onPress={handleMentorLogin}
                            disabled={loading}
                            style={{ opacity: loading ? 0.6 : 1 }}
                          >
                            <LinearGradient
                              colors={[ApexTheme2025.colors.success, ApexTheme2025.colors.successDark || ApexTheme2025.colors.success]}
                              style={{
                                borderRadius: 14,
                                padding: 18,
                                alignItems: 'center',
                                ...ApexTheme2025.shadows.colored(ApexTheme2025.colors.success),
                              }}
                            >
                              <Text style={{
                                fontSize: 18,
                                fontWeight: '700',
                                color: '#FFFFFF',
                              }}>
                                {loading ? "Connexion..." : t('auth.mentor_connect')}
                              </Text>
                            </LinearGradient>
                          </TouchableOpacity>
                        </>
                      ) : (
                        // INSCRIPTION
                        <>
                          <View style={{ marginBottom: 24 }}>
                            <Text style={{
                              fontSize: 15,
                              fontWeight: '600',
                              color: ApexTheme2025.colors.gray800,
                              marginBottom: 10,
                              letterSpacing: 0.3,
                            }}>
                              {t('auth.mentor_name_label')}
                            </Text>
                            <TextInput
                              style={{
                                backgroundColor: '#FFFFFF',
                                borderRadius: 14,
                                padding: 18,
                                fontSize: 17,
                                color: ApexTheme2025.colors.gray900,
                                borderWidth: 2,
                                borderColor: ApexTheme2025.colors.gray200,
                              }}
                              placeholder={t('auth.mentor_name_placeholder')}
                              value={mentorName}
                              onChangeText={setMentorName}
                              placeholderTextColor={ApexTheme2025.colors.gray400}
                              editable={!loading}
                              autoFocus
                            />
                          </View>

                          <View style={{ marginBottom: 24 }}>
                            <Text style={{
                              fontSize: 15,
                              fontWeight: '600',
                              color: ApexTheme2025.colors.gray800,
                              marginBottom: 10,
                              letterSpacing: 0.3,
                            }}>
                              {t('auth.mentor_email')}
                            </Text>
                            <TextInput
                              style={{
                                backgroundColor: '#FFFFFF',
                                borderRadius: 14,
                                padding: 18,
                                fontSize: 17,
                                color: ApexTheme2025.colors.gray900,
                                borderWidth: 2,
                                borderColor: ApexTheme2025.colors.gray200,
                              }}
                              placeholder={t('auth.mentor_email_placeholder')}
                              value={mentorEmail}
                              onChangeText={setMentorEmail}
                              keyboardType="email-address"
                              autoCapitalize="none"
                              placeholderTextColor={ApexTheme2025.colors.gray400}
                              editable={!loading}
                            />
                          </View>

                          <View style={{ marginBottom: 24 }}>
                            <Text style={{
                              fontSize: 15,
                              fontWeight: '600',
                              color: ApexTheme2025.colors.gray800,
                              marginBottom: 10,
                              letterSpacing: 0.3,
                            }}>
                              {t('auth.mentor_password')}
                            </Text>
                            <TextInput
                              style={{
                                backgroundColor: '#FFFFFF',
                                borderRadius: 14,
                                padding: 18,
                                fontSize: 17,
                                color: ApexTheme2025.colors.gray900,
                                borderWidth: 2,
                                borderColor: ApexTheme2025.colors.gray200,
                              }}
                              placeholder={t('auth.mentor_password_placeholder')}
                              value={mentorPassword}
                              onChangeText={setMentorPassword}
                              secureTextEntry
                              placeholderTextColor={ApexTheme2025.colors.gray400}
                              editable={!loading}
                            />
                          </View>

                          {/* RGPD Consent Checkbox */}
                          <TouchableOpacity 
                            onPress={() => setPrivacyConsent(!privacyConsent)}
                            style={{
                              flexDirection: 'row',
                              alignItems: 'flex-start',
                              marginBottom: 24,
                              gap: 12,
                            }}
                          >
                            <View style={{
                              width: 24,
                              height: 24,
                              borderRadius: 6,
                              borderWidth: 2,
                              borderColor: privacyConsent ? ApexTheme2025.colors.success : ApexTheme2025.colors.gray300,
                              backgroundColor: privacyConsent ? ApexTheme2025.colors.success : '#FFFFFF',
                              alignItems: 'center',
                              justifyContent: 'center',
                              marginTop: 2,
                            }}>
                              {privacyConsent && <Text style={{ color: '#FFFFFF', fontSize: 14, fontWeight: '700' }}>✓</Text>}
                            </View>
                            <Text style={{
                              flex: 1,
                              fontSize: 13,
                              color: ApexTheme2025.colors.gray700,
                              lineHeight: 18,
                            }}>
                              {t('privacy.consent_checkbox')}
                            </Text>
                          </TouchableOpacity>

                          <TouchableOpacity
                            onPress={handleMentorSignup}
                            disabled={loading || !privacyConsent}
                            style={{ opacity: (loading || !privacyConsent) ? 0.6 : 1 }}
                          >
                            <LinearGradient
                              colors={[ApexTheme2025.colors.success, ApexTheme2025.colors.successDark || ApexTheme2025.colors.success]}
                              style={{
                                borderRadius: 14,
                                padding: 18,
                                alignItems: 'center',
                                ...ApexTheme2025.shadows.colored(ApexTheme2025.colors.success),
                              }}
                            >
                              <Text style={{
                                fontSize: 18,
                                fontWeight: '700',
                                color: '#FFFFFF',
                              }}>
                                {loading ? "Création..." : t('auth.mentor_create_account')}
                              </Text>
                            </LinearGradient>
                          </TouchableOpacity>
                        </>
                      )}
                    </View>
                  </View>
                </View>
              ) : (
                // Mobile / iPad Portrait : Layout Vertical
                <View style={[styles.container, { maxWidth: MAX_WIDTH, marginTop: isIpadPortrait ? 60 : 0 }]}>

                {/* Header avec choix du genre */}
                <View style={{ alignItems: 'center', marginBottom: getSpacing(16, deviceType), width: '100%' }}>
                  {/* Choix du genre Mentor */}
                  <Text style={{ 
                    fontSize: 16, 
                    color: mentorGenderLoaded ? '#10B981' : '#6B7280', 
                    marginBottom: 8,
                    fontWeight: '600',
                  }}>
                    {mentorGenderLoaded ? t('auth.current_avatar') : (t('auth.choose_avatar') || 'Choisissez votre avatar')}
                  </Text>
                  <View style={{ flexDirection: 'row', marginBottom: 8, gap: 16 }}>
                    <TouchableOpacity 
                      onPress={() => setMentorGender('male')}
                      style={{
                        opacity: mentorGender === 'male' ? 1 : 0.5,
                        transform: [{ scale: mentorGender === 'male' ? 1.05 : 1 }],
                        borderWidth: mentorGender === 'male' ? 3 : 0,
                        borderColor: '#10B981',
                        borderRadius: 50,
                        padding: 4,
                      }}
                    >
                      <Image 
                        source={require('../assets/mentorhomme-removebg-preview.png')}
                        style={{
                          width: 80,
                          height: 80,
                          resizeMode: 'contain',
                        }}
                      />
                    </TouchableOpacity>
                    <TouchableOpacity 
                      onPress={() => setMentorGender('female')}
                      style={{
                        opacity: mentorGender === 'female' ? 1 : 0.5,
                        transform: [{ scale: mentorGender === 'female' ? 1.05 : 1 }],
                        borderWidth: mentorGender === 'female' ? 3 : 0,
                        borderColor: '#10B981',
                        borderRadius: 50,
                        padding: 4,
                      }}
                    >
                      <Image 
                        source={require('../assets/mentorfemme-removebg-preview.png')}
                        style={{
                          width: 80,
                          height: 80,
                          resizeMode: 'contain',
                        }}
                      />
                    </TouchableOpacity>
                  </View>
                  <Text style={{
                    fontSize: showBackgroundImage && isPortrait ? 38 : getFontSize(26, deviceType),
                    fontWeight: '800',
                    color: showBackgroundImage && isPortrait ? '#FFFFFF' : ApexTheme2025.colors.success,
                    marginBottom: 6,
                    textShadowColor: showBackgroundImage && isPortrait ? 'rgba(0, 0, 0, 0.8)' : 'transparent',
                    textShadowOffset: showBackgroundImage && isPortrait ? { width: 0, height: 2 } : { width: 0, height: 0 },
                    textShadowRadius: showBackgroundImage && isPortrait ? 6 : 0,
                  }}>
                    {t('auth.mentor_space')}
                  </Text>
                  <Text style={{
                    fontSize: showBackgroundImage && isPortrait ? 18 : getFontSize(15, deviceType),
                    color: showBackgroundImage && isPortrait ? '#FFFFFF' : ApexTheme2025.colors.gray600,
                    textAlign: 'center',
                    paddingHorizontal: 20,
                    textShadowColor: showBackgroundImage && isPortrait ? 'rgba(0, 0, 0, 0.7)' : 'transparent',
                    textShadowOffset: showBackgroundImage && isPortrait ? { width: 0, height: 1 } : { width: 0, height: 0 },
                    textShadowRadius: showBackgroundImage && isPortrait ? 4 : 0,
                  }}>
                    {t('auth.mentor_subtitle')}
                  </Text>
                </View>

                {/* Tabs */}
                <View style={{
                  flexDirection: 'row',
                  backgroundColor: ApexTheme2025.colors.gray100,
                  borderRadius: getBorderRadius(12, deviceType),
                  padding: 4,
                  marginBottom: getSpacing(20, deviceType),
                  width: '100%',
                }}>
            <TouchableOpacity 
              onPress={() => setMentorMode('login')}
                    style={{
                      flex: 1,
                      backgroundColor: mentorMode === 'login' ? '#FFFFFF' : 'transparent',
                  borderRadius: getBorderRadius(10, deviceType),
                  padding: getSpacing(12, deviceType),
                      alignItems: 'center',
                      ...(mentorMode === 'login' ? ApexTheme2025.shadows.sm : {}),
                    }}
                  >
                    <Text style={{
                      fontSize: getFontSize(15, deviceType),
                      fontWeight: mentorMode === 'login' ? '700' : '500',
                      color: mentorMode === 'login' ? ApexTheme2025.colors.success : ApexTheme2025.colors.gray600,
                    }}>
                      {t('auth.mentor_login')}
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              onPress={() => setMentorMode('signup')}
                    style={{
                      flex: 1,
                      backgroundColor: mentorMode === 'signup' ? '#FFFFFF' : 'transparent',
                  borderRadius: getBorderRadius(10, deviceType),
                  padding: getSpacing(12, deviceType),
                      alignItems: 'center',
                      ...(mentorMode === 'signup' ? ApexTheme2025.shadows.sm : {}),
                    }}
                  >
                    <Text style={{
                      fontSize: getFontSize(15, deviceType),
                      fontWeight: mentorMode === 'signup' ? '700' : '500',
                      color: mentorMode === 'signup' ? ApexTheme2025.colors.success : ApexTheme2025.colors.gray600,
                    }}>
                      {t('auth.mentor_signup')}
              </Text>
            </TouchableOpacity>
          </View>

                {/* Form Card */}
                <View style={{
                  backgroundColor: ApexTheme2025.colors.white,
                  borderRadius: getBorderRadius(16, deviceType),
                  padding: getSpacing(24, deviceType),
                  ...ApexTheme2025.shadows.lg,
                  width: '100%',
                  marginBottom: getSpacing(24, deviceType),
                }}>
                  {mentorMode === 'login' ? (
              // CONNEXION
              <>
                      <View style={{ marginBottom: getSpacing(16, deviceType) }}>
                        <Text style={{
                          fontSize: getFontSize(14, deviceType),
                          fontWeight: '600',
                          color: ApexTheme2025.colors.gray900,
                          marginBottom: 8,
                        }}>
                          {t('auth.mentor_email')}
                        </Text>
                <TextInput
                          style={{
                            backgroundColor: ApexTheme2025.colors.gray100,
                            borderRadius: getBorderRadius(12, deviceType),
                            padding: getSpacing(14, deviceType),
                            fontSize: getFontSize(16, deviceType),
                            color: ApexTheme2025.colors.gray900,
                            borderWidth: 2,
                            borderColor: 'transparent',
                          }}
                          placeholder={t('auth.mentor_email_placeholder')}
                  value={mentorEmail}
                  onChangeText={setMentorEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                          placeholderTextColor={ApexTheme2025.colors.gray400}
                  editable={!loading}
                />
                      </View>

                      <View style={{ marginBottom: getSpacing(18, deviceType) }}>
                        <Text style={{
                          fontSize: getFontSize(14, deviceType),
                          fontWeight: '600',
                          color: ApexTheme2025.colors.gray900,
                          marginBottom: 8,
                        }}>
                          {t('auth.mentor_password')}
                        </Text>
                <TextInput
                          style={{
                            backgroundColor: ApexTheme2025.colors.gray100,
                            borderRadius: getBorderRadius(12, deviceType),
                            padding: getSpacing(14, deviceType),
                            fontSize: getFontSize(16, deviceType),
                            color: ApexTheme2025.colors.gray900,
                            borderWidth: 2,
                            borderColor: 'transparent',
                          }}
                          placeholder={t('auth.mentor_password_placeholder')}
                  value={mentorPassword}
                  onChangeText={setMentorPassword}
                  secureTextEntry
                          placeholderTextColor={ApexTheme2025.colors.gray400}
                  editable={!loading}
                />
                      </View>

                      <TouchableOpacity
                    onPress={handleMentorLogin}
                    disabled={loading}
                        style={{ opacity: loading ? 0.6 : 1 }}
                      >
                        <LinearGradient
                          colors={[ApexTheme2025.colors.success, ApexTheme2025.colors.successDark || ApexTheme2025.colors.success]}
                          style={{
                            borderRadius: getBorderRadius(12, deviceType),
                            padding: getSpacing(16, deviceType),
                            alignItems: 'center',
                            ...ApexTheme2025.shadows.colored(ApexTheme2025.colors.success),
                          }}
                        >
                          <Text style={{
                            fontSize: getFontSize(17, deviceType),
                            fontWeight: '700',
                            color: '#FFFFFF',
                          }}>
                            {loading ? "Connexion..." : t('auth.mentor_connect')}
                          </Text>
                        </LinearGradient>
                      </TouchableOpacity>
              </>
            ) : (
              // INSCRIPTION
              <>
                      <View style={{ marginBottom: getSpacing(16, deviceType) }}>
                        <Text style={{
                          fontSize: getFontSize(14, deviceType),
                          fontWeight: '600',
                          color: ApexTheme2025.colors.gray900,
                          marginBottom: 8,
                        }}>
                          {t('auth.mentor_name_label')}
                        </Text>
                <TextInput
                          style={{
                            backgroundColor: ApexTheme2025.colors.gray100,
                            borderRadius: getBorderRadius(12, deviceType),
                            padding: getSpacing(14, deviceType),
                            fontSize: getFontSize(16, deviceType),
                            color: ApexTheme2025.colors.gray900,
                            borderWidth: 2,
                            borderColor: 'transparent',
                          }}
                          placeholder={t('auth.mentor_name_placeholder')}
                  value={mentorName}
                  onChangeText={setMentorName}
                          placeholderTextColor={ApexTheme2025.colors.gray400}
                  editable={!loading}
                  autoFocus
                />
                      </View>

                      <View style={{ marginBottom: getSpacing(16, deviceType) }}>
                        <Text style={{
                          fontSize: getFontSize(14, deviceType),
                          fontWeight: '600',
                          color: ApexTheme2025.colors.gray900,
                          marginBottom: 8,
                        }}>
                          {t('auth.mentor_email')}
                        </Text>
                <TextInput
                          style={{
                            backgroundColor: ApexTheme2025.colors.gray100,
                            borderRadius: getBorderRadius(12, deviceType),
                            padding: getSpacing(14, deviceType),
                            fontSize: getFontSize(16, deviceType),
                            color: ApexTheme2025.colors.gray900,
                            borderWidth: 2,
                            borderColor: 'transparent',
                          }}
                          placeholder={t('auth.mentor_email_placeholder')}
                  value={mentorEmail}
                  onChangeText={setMentorEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                          placeholderTextColor={ApexTheme2025.colors.gray400}
                  editable={!loading}
                />
                      </View>

                      <View style={{ marginBottom: getSpacing(16, deviceType) }}>
                        <Text style={{
                          fontSize: getFontSize(14, deviceType),
                          fontWeight: '600',
                          color: ApexTheme2025.colors.gray900,
                          marginBottom: 8,
                        }}>
                          {t('auth.mentor_password')}
                        </Text>
                <TextInput
                          style={{
                            backgroundColor: ApexTheme2025.colors.gray100,
                            borderRadius: getBorderRadius(12, deviceType),
                            padding: getSpacing(14, deviceType),
                            fontSize: getFontSize(16, deviceType),
                            color: ApexTheme2025.colors.gray900,
                            borderWidth: 2,
                            borderColor: 'transparent',
                          }}
                          placeholder={t('auth.mentor_password_placeholder')}
                  value={mentorPassword}
                  onChangeText={setMentorPassword}
                  secureTextEntry
                          placeholderTextColor={ApexTheme2025.colors.gray400}
                  editable={!loading}
                />
                      </View>

                      {/* RGPD Consent Checkbox - Mobile */}
                      <TouchableOpacity 
                        onPress={() => setPrivacyConsent(!privacyConsent)}
                        style={{
                          flexDirection: 'row',
                          alignItems: 'flex-start',
                          marginBottom: getSpacing(16, deviceType),
                          gap: 10,
                        }}
                      >
                        <View style={{
                          width: 22,
                          height: 22,
                          borderRadius: 5,
                          borderWidth: 2,
                          borderColor: privacyConsent ? ApexTheme2025.colors.success : ApexTheme2025.colors.gray300,
                          backgroundColor: privacyConsent ? ApexTheme2025.colors.success : '#FFFFFF',
                          alignItems: 'center',
                          justifyContent: 'center',
                          marginTop: 2,
                        }}>
                          {privacyConsent && <Text style={{ color: '#FFFFFF', fontSize: 12, fontWeight: '700' }}>✓</Text>}
                        </View>
                        <Text style={{
                          flex: 1,
                          fontSize: getFontSize(12, deviceType),
                          color: ApexTheme2025.colors.gray700,
                          lineHeight: 17,
                        }}>
                          {t('privacy.consent_checkbox')}
                        </Text>
                      </TouchableOpacity>

                      <TouchableOpacity
                    onPress={handleMentorSignup}
                    disabled={loading || !privacyConsent}
                        style={{ opacity: (loading || !privacyConsent) ? 0.6 : 1 }}
                      >
                        <LinearGradient
                          colors={[ApexTheme2025.colors.success, ApexTheme2025.colors.successDark || ApexTheme2025.colors.success]}
                          style={{
                            borderRadius: getBorderRadius(12, deviceType),
                            padding: getSpacing(16, deviceType),
                            alignItems: 'center',
                            ...ApexTheme2025.shadows.colored(ApexTheme2025.colors.success),
                          }}
                        >
                          <Text style={{
                            fontSize: getFontSize(17, deviceType),
                            fontWeight: '700',
                            color: '#FFFFFF',
                          }}>
                            {loading ? "Création..." : t('auth.mentor_create_account')}
                          </Text>
                        </LinearGradient>
                      </TouchableOpacity>
                    </>
                  )}
                </View>
          </View>
              )}
            </KeyboardAwareScrollView>
          </SafeAreaView>
        </LinearGradient>
        </View>
    );
  }

  return null;
};

const styles = StyleSheet.create({
  safeArea: { 
    flex: 1, 
    backgroundColor: 'transparent',
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: isWeb ? 40 : 20,
    paddingTop: isWeb ? 80 : 20,
    paddingBottom: isWeb ? 40 : 20,
    alignItems: 'center',
  },
  container: {
    width: '100%',
    maxWidth: isWeb ? 600 : MAX_WIDTH,
    alignItems: 'center',
  },
  header: {
    fontSize: isWeb ? 42 : 36,
    fontWeight: '900',
    color: '#6366F1',
    marginBottom: 6,
    textAlign: 'center',
    letterSpacing: 2,
  },
  subtitle: {
    fontSize: isWeb ? 18 : 16,
    color: '#6B7280',
    marginBottom: isWeb ? 48 : 32,
    textAlign: 'center',
    fontWeight: '500',
  },
  footer: {
    marginTop: isWeb ? 40 : 30,
    fontSize: 13,
    color: '#9CA3AF',
    textAlign: 'center',
  },
  
  // CHOIX DU RÔLE
  roleChoiceContainer: {
    width: '100%',
    maxWidth: isWeb ? 500 : 400,
  },
  roleTitle: {
    fontSize: isWeb ? 26 : 22,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: isWeb ? 32 : 20,
    textAlign: 'center',
  },
  roleButton: {
    position: 'relative',
    overflow: 'hidden',
    borderRadius: 15,
    marginBottom: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  explorerButton: {
    backgroundColor: '#EFF6FF',
    borderWidth: 2,
    borderColor: '#3B82F6',
  },
  mentorButton: {
    backgroundColor: '#F0FDF4',
    borderWidth: 2,
    borderColor: '#10B981',
  },
  roleButtonIcon: {
    fontSize: 48,
    marginBottom: 10,
  },
  roleButtonText: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 5,
  },
  roleButtonSubtext: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
  },
});

export default AuthScreen;
