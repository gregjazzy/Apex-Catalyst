// /screens/AuthScreen.tsx
// 🎨 Premium Design 2025

import React, { useState, useEffect } from 'react';
import { View, Text, Button, StyleSheet, Platform, Dimensions, TextInput, Alert, ActivityIndicator, TouchableOpacity, ScrollView, Image, Animated, KeyboardAvoidingView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../hooks/useAuth'; 
import { useResponsive } from '../hooks/useResponsive';
import { ApexTheme2025 } from '../config/premiumTheme2025';
import { getSpacing, getFontSize, getBorderRadius } from '../config/responsive';

const isWeb = Platform.OS === 'web';
const MAX_WIDTH = 550; 

const AuthScreen: React.FC<NativeStackScreenProps<any, 'Auth'>> = ({ navigation }) => {
  const { t, i18n } = useTranslation();
  const { login, signUpMentor, loading } = useAuth();
  const { deviceType, isTablet, isPhone, isDesktop, width } = useResponsive();
  
  // État pour les dimensions dynamiques
  const [dimensions, setDimensions] = useState(Dimensions.get('window'));
  const screenWidth = dimensions.width;
  const screenHeight = dimensions.height;
  const isPortrait = screenHeight > screenWidth;
  
  // Pour la page d'accueil, on considère iPad et Desktop comme "large screen"
  // MAIS en mode portrait sur iPad, on utilise le layout vertical comme sur mobile
  const isLargeScreen = (isTablet || isDesktop) && !isPortrait;
  
  // Image de fond : toujours visible sur iPad/Desktop (même en portrait)
  const showBackgroundImage = isTablet || isDesktop;
  
  // États
  const [step, setStep] = useState<'role_choice' | 'explorer' | 'mentor'>('role_choice');
  const [mentorMode, setMentorMode] = useState<'login' | 'signup'>('login');
  
  const [explorerName, setExplorerName] = useState('');
  const [explorerPin, setExplorerPin] = useState('');
  const [mentorEmail, setMentorEmail] = useState('');
  const [mentorPassword, setMentorPassword] = useState('');
  const [mentorName, setMentorName] = useState('');
  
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
      // Sur iPad/Desktop : masquer complètement le header
      navigation.setOptions({
        headerShown: false,
      });
    } else if (step === 'explorer' || step === 'mentor') {
      // Sur mobile : montrer le bouton back
      navigation.setOptions({
        headerShown: true,
        headerLeft: () => (
          <TouchableOpacity 
            onPress={() => setStep('role_choice')}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              paddingLeft: 10,
            }}
          >
            <Text style={{ fontSize: 24, marginRight: 4 }}>←</Text>
            <Text style={{ fontSize: 16, color: ApexTheme2025.colors.gray700, fontWeight: '600' }}>
              {t('auth.back_button')}
            </Text>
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
    login(explorerName, explorerPin, 'explorer_solo');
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
    signUpMentor(mentorName, mentorEmail, mentorPassword);
  };

  // --- ÉTAPE 1 : CHOIX DU RÔLE ---
  if (step === 'role_choice') {
    return (
      <View style={{ flex: 1, backgroundColor: ApexTheme2025.colors.background }}>
        <LinearGradient
          colors={[
            '#F0F9FF', // Bleu ciel très pâle
            '#FCE7F3', // Rose très pâle
            '#FEF9C3', // Jaune très pâle
            '#FFFFFF', // Blanc
          ]}
          locations={[0, 0.3, 0.7, 1]}
          style={{ flex: 1 }}
        >
          {/* Background image UNIQUEMENT sur iPad/Desktop (même en portrait) */}
          {showBackgroundImage && (
            <Image 
              source={require('../assets/auth-background.jpg')}
              style={{
                position: 'absolute',
                width: isPortrait ? '250%' : '100%',  // Large pour permettre le décalage
                height: isPortrait ? '110%' : '110%',  // Plus haute pour cacher le watermark
                top: isPortrait ? '-5%' : '-5%',  // Décalée vers le haut
                left: isPortrait ? '-150%' : '0%',  // Décalage maximum vers la gauche
                opacity: 0.85,
                resizeMode: 'cover',
              }}
            />
          )}
          
      <SafeAreaView style={styles.safeArea}>
            {/* Bouton langue en haut à droite */}
            <TouchableOpacity 
              onPress={() => {
                const currentLang = i18n.language.substring(0, 2);
                const nextLang = currentLang === 'fr' ? 'en' : 'fr';
                i18n.changeLanguage(nextLang);
              }}
              style={{
                position: 'absolute',
                top: isLargeScreen ? 50 : 40,
                right: isLargeScreen ? 30 : 20,
                width: isLargeScreen ? 50 : 44,
                height: isLargeScreen ? 50 : 44,
                borderRadius: isLargeScreen ? 25 : 22,
                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                justifyContent: 'center',
                alignItems: 'center',
                zIndex: 10,
                ...ApexTheme2025.shadows.sm,
              }}
            >
              <Text style={{ fontSize: isLargeScreen ? 28 : 24 }}>
                {i18n.language.substring(0, 2) === 'fr' ? '🇫🇷' : '🇬🇧'}
              </Text>
            </TouchableOpacity>

            <ScrollView 
              contentContainerStyle={{
                flexGrow: 1,
                paddingHorizontal: isLargeScreen ? 80 : (isWeb ? 40 : 20),
                paddingTop: isLargeScreen ? 50 : (isWeb ? 80 : 20),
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
                <Text style={{
                  fontSize: isLargeScreen ? 56 : (isWeb ? 42 : 36),
                  fontWeight: '900',
                  color: showBackgroundImage ? '#FFFFFF' : '#6366F1',
                  marginBottom: isLargeScreen ? 12 : 6,
                  textAlign: 'center',
                  letterSpacing: 2,
                  marginTop: isLargeScreen ? 20 : 0,
                  textShadowColor: showBackgroundImage ? 'rgba(0, 0, 0, 0.8)' : 'transparent',
                  textShadowOffset: showBackgroundImage ? { width: 0, height: 3 } : { width: 0, height: 0 },
                  textShadowRadius: showBackgroundImage ? 8 : 0,
                }}>APEX JUNIOR</Text>
                <Text style={{
                  fontSize: isLargeScreen ? 24 : (isWeb ? 18 : 16),
                  color: showBackgroundImage ? '#FFFFFF' : '#6B7280',
                  marginBottom: isLargeScreen ? 48 : (isWeb ? 48 : 32),
                  textAlign: 'center',
                  fontWeight: isLargeScreen ? '600' : '500',
                  textShadowColor: showBackgroundImage ? 'rgba(0, 0, 0, 0.7)' : 'transparent',
                  textShadowOffset: showBackgroundImage ? { width: 1, height: 1 } : { width: 0, height: 0 },
                  textShadowRadius: showBackgroundImage ? 4 : 0,
                }}>{t('auth.welcome_title')}</Text>

                <View style={{
                  width: '100%',
                  maxWidth: isLargeScreen ? 900 : (isWeb ? 500 : 400),
                }}>
                  <Text style={{
                    fontSize: isLargeScreen ? 32 : (isWeb ? 26 : 22),
                    fontWeight: '800',
                    color: showBackgroundImage ? '#FFFFFF' : '#1F2937',
                    marginBottom: isLargeScreen ? 40 : (isWeb ? 32 : 20),
                    textAlign: 'center',
                    textShadowColor: showBackgroundImage ? 'rgba(0, 0, 0, 0.8)' : 'transparent',
                    textShadowOffset: showBackgroundImage ? { width: 0, height: 2 } : { width: 0, height: 0 },
                    textShadowRadius: showBackgroundImage ? 6 : 0,
                  }}>{t('auth.who_are_you')}</Text>
                  <View style={{ 
                    flexDirection: isLargeScreen ? 'row' : 'column',
                    justifyContent: isLargeScreen ? 'space-between' : 'flex-start',
                    alignItems: isLargeScreen ? 'flex-end' : 'stretch',
                    gap: isLargeScreen ? 60 : 0,
                    width: '100%',
                    minHeight: isLargeScreen ? 400 : (showBackgroundImage && isPortrait ? 700 : undefined),
                    paddingHorizontal: isLargeScreen ? '5%' : 0,
                    position: showBackgroundImage && isPortrait ? 'relative' : undefined,
                  }}>
                  <TouchableOpacity 
                    activeOpacity={0.9}
                    onPress={() => setStep('explorer')}
                    style={{ 
                      marginBottom: isLargeScreen ? 0 : 20,
                      flex: showBackgroundImage && isPortrait ? 0 : 1,
                      alignItems: 'center',
                      justifyContent: 'flex-end',
                      paddingBottom: isLargeScreen ? 60 : 0,
                      position: showBackgroundImage && isPortrait ? 'absolute' : undefined,
                      top: showBackgroundImage && isPortrait ? 100 : undefined,
                      left: showBackgroundImage && isPortrait ? '-30%' : undefined,  // Beaucoup plus vers la gauche
                      width: showBackgroundImage && isPortrait ? '65%' : undefined,
                    }}
                  >
                    {showBackgroundImage ? (
                      // iPad/Desktop : Badge glassmorphism avec pulsation (paysage ET portrait)
                      <Animated.View style={{
                        backgroundColor: 'rgba(118, 75, 162, 0.35)',
                        borderRadius: 20,
                        padding: 28,
                        borderWidth: 3,
                        borderColor: 'rgba(255, 255, 255, 0.85)',
                        shadowColor: '#000',
                        shadowOffset: { width: 0, height: 4 },
                        shadowOpacity: 0.3,
                        shadowRadius: 12,
                        elevation: 8,
                        transform: [{ scale: pulseAnim }],
                      }}>
                        <Text style={{ 
                          fontSize: 32,
                          color: '#FFFFFF',
                          fontWeight: '900',
                          marginBottom: 8,
                          textAlign: 'center',
                          textShadowColor: 'rgba(0, 0, 0, 0.9)',
                          textShadowOffset: { width: 0, height: 2 },
                          textShadowRadius: 8,
                        }}>
                          {t('auth.explorer_button')}
                        </Text>
                        <Text style={{ 
                          fontSize: 17,
                          color: '#FFFFFF',
                          textAlign: 'center',
                          textShadowColor: 'rgba(0, 0, 0, 0.8)',
                          textShadowOffset: { width: 0, height: 1 },
                          textShadowRadius: 6,
                        }}>
                          {t('auth.explorer_subtitle')}
                        </Text>
                      </Animated.View>
                    ) : (
                      // Mobile : Carte classique avec mascotte
                    <View style={[
                      styles.roleButton,
                      {
                        backgroundColor: '#FFFFFF',
                          borderRadius: getBorderRadius(20, deviceType),
                          padding: getSpacing(24, deviceType),
                          borderWidth: 3,
                          borderColor: ApexTheme2025.colors.primary + '30',
                        ...ApexTheme2025.shadows.lg,
                      }
                    ]}>
                      <LinearGradient
                          colors={['#F0F0FF', '#FAFAFE']}
                          style={[StyleSheet.absoluteFill, { 
                            borderRadius: getBorderRadius(20, deviceType),
                            opacity: 0.95,
                          }]}
                        />
                        <View style={{ 
                          position: 'relative', 
                          zIndex: 1, 
                          alignItems: 'center',
                          justifyContent: 'flex-start',
                          flex: 1,
                        }}>
                        <Image 
                          source={require('../assets/explorer-mascot.png')}
                          style={{
                              width: 100,
                              height: 100,
                            resizeMode: 'contain',
                              marginBottom: 12,
                          }}
                        />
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
                  <TouchableOpacity 
                    activeOpacity={0.9}
                    onPress={() => setStep('mentor')}
                    style={{ 
                      flex: showBackgroundImage && isPortrait ? 0 : 1,
                      alignItems: 'center',
                      justifyContent: 'flex-end',
                      paddingBottom: isLargeScreen ? 60 : 0,
                      position: showBackgroundImage && isPortrait ? 'absolute' : undefined,
                      top: showBackgroundImage && isPortrait ? 450 : undefined,
                      right: showBackgroundImage && isPortrait ? '-30%' : undefined,  // Beaucoup plus vers la droite
                      width: showBackgroundImage && isPortrait ? '65%' : undefined,
                    }}
                  >
                    {showBackgroundImage ? (
                      // iPad/Desktop : Badge glassmorphism avec pulsation (paysage ET portrait)
                      <Animated.View style={{
                        backgroundColor: 'rgba(17, 153, 142, 0.35)',
                        borderRadius: 20,
                        padding: 28,
                        borderWidth: 3,
                        borderColor: 'rgba(255, 255, 255, 0.85)',
                        shadowColor: '#000',
                        shadowOffset: { width: 0, height: 4 },
                        shadowOpacity: 0.3,
                        shadowRadius: 12,
                        elevation: 8,
                        transform: [{ scale: pulseAnim }],
                      }}>
                        <Text style={{ 
                          fontSize: 32,
                          color: '#FFFFFF',
                          fontWeight: '900',
                          marginBottom: 8,
                          textAlign: 'center',
                          textShadowColor: 'rgba(0, 0, 0, 0.9)',
                          textShadowOffset: { width: 0, height: 2 },
                          textShadowRadius: 8,
                        }}>
                          {t('auth.mentor_button')}
                        </Text>
                        <Text style={{ 
                          fontSize: 17,
                          color: '#FFFFFF',
                          textAlign: 'center',
                          textShadowColor: 'rgba(0, 0, 0, 0.8)',
                          textShadowOffset: { width: 0, height: 1 },
                          textShadowRadius: 6,
                        }}>
                          {t('auth.mentor_subtitle')}
                        </Text>
                      </Animated.View>
                    ) : (
                      // Mobile : Carte classique avec mascotte
                    <View style={[
                      styles.roleButton,
                      {
                        backgroundColor: '#FFFFFF',
                          borderRadius: getBorderRadius(20, deviceType),
                          padding: getSpacing(24, deviceType),
                          borderWidth: 3,
                          borderColor: ApexTheme2025.colors.success + '30',
                        ...ApexTheme2025.shadows.lg,
                      }
                    ]}>
                      <LinearGradient
                          colors={['#F0FFF4', '#FAFEFE']}
                          style={[StyleSheet.absoluteFill, { 
                            borderRadius: getBorderRadius(20, deviceType),
                            opacity: 0.95,
                          }]}
                        />
                        <View style={{ 
                          position: 'relative', 
                          zIndex: 1, 
                          alignItems: 'center',
                          justifyContent: 'flex-start',
                          flex: 1,
                        }}>
                        <Image 
                          source={require('../assets/mascot-pointing.png')}
                          style={{
                              width: 100,
                              height: 100,
                            resizeMode: 'contain',
                              marginBottom: 12,
                          }}
                        />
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

                <Text style={[styles.footer, { 
                  color: isLargeScreen ? '#FFFFFF' : ApexTheme2025.colors.gray500,
                  fontSize: getFontSize(isLargeScreen ? 14 : 12, deviceType),
                  marginTop: getSpacing(isLargeScreen ? 24 : 24, deviceType),
                  textShadowColor: isLargeScreen ? 'rgba(0, 0, 0, 0.7)' : 'transparent',
                  textShadowOffset: isLargeScreen ? { width: 0, height: 1 } : { width: 0, height: 0 },
                  textShadowRadius: isLargeScreen ? 4 : 0,
                }]}>
                  {t('auth.choose_role')}
                </Text>
        </View>
            </ScrollView>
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
              source={require('../assets/auth-background.jpg')}
              blurRadius={3}
              style={{
                width: isPortrait ? '250%' : '100%',
                height: '100%',
                left: isPortrait ? '-150%' : '0%',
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
            {/* Bouton Retour pour iPad */}
            {isLargeScreen && (
              <TouchableOpacity 
                onPress={() => setStep('role_choice')}
                style={{
                  position: 'absolute',
                  top: 20,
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
            
            <ScrollView 
              contentContainerStyle={[styles.scrollContent, { 
                paddingTop: isLargeScreen ? 40 : 5,
                paddingHorizontal: isLargeScreen ? 80 : 20,
                justifyContent: isLargeScreen ? 'center' : 'flex-start',
              }]}
              showsVerticalScrollIndicator={false}
            >
              {isLargeScreen ? (
                // iPad : Layout Horizontal Split
                <View style={{ 
                  flexDirection: 'row', 
                  gap: 60,
                  maxWidth: 1200,
                  width: '100%',
                  alignSelf: 'center',
                  alignItems: 'center',
                  minHeight: 500,
                }}>
                  {/* Partie Gauche : Mascotte + Texte */}
                  <View style={{ 
                    flex: 1,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    <Image 
                      source={require('../assets/explorer-mascot.png')}
                      style={{
                        width: 280,
                        height: 280,
                        resizeMode: 'contain',
                        marginBottom: 24,
                      }}
                    />
                    <Text style={{
                      fontSize: 42,
                      fontWeight: '900',
                      color: '#FFFFFF',
                      marginBottom: 12,
                      textAlign: 'center',
                      textShadowColor: 'rgba(0, 0, 0, 0.8)',
                      textShadowOffset: { width: 0, height: 3 },
                      textShadowRadius: 8,
                    }}>
                      {t('auth.explorer_space')}
                    </Text>
                    <Text style={{
                      fontSize: 20,
                      color: '#FFFFFF',
                      textAlign: 'center',
                      lineHeight: 28,
                      paddingHorizontal: 20,
                      textShadowColor: 'rgba(0, 0, 0, 0.7)',
                      textShadowOffset: { width: 0, height: 2 },
                      textShadowRadius: 6,
                    }}>
                      {t('auth.explorer_instructions')}
                    </Text>
                  </View>

                  {/* Partie Droite : Formulaire - DESCENDU */}
                  <View style={{ 
                    flex: 1,
                    maxWidth: 500,
                    marginTop: 80, // Descendu pour éviter superposition
                  }}>
                    <View style={{
                      backgroundColor: 'rgba(255, 255, 255, 0.98)',
                      borderRadius: 28,
                      padding: 40,
                      ...ApexTheme2025.shadows.xl,
                      borderWidth: 1,
                      borderColor: 'rgba(99, 102, 241, 0.15)',
                      shadowColor: '#000',
                      shadowOffset: { width: 0, height: 10 },
                      shadowOpacity: 0.25,
                      shadowRadius: 20,
                    }}>
                      {/* Info text - simple et élégant */}
                      <Text style={{
                        fontSize: 14,
                        color: ApexTheme2025.colors.gray600,
                        marginBottom: 32,
                        textAlign: 'center',
                        lineHeight: 20,
                      }}>
                        Déjà inscrit ? Tu seras connecté • Première fois ? Ton compte sera créé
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
                          onChangeText={setExplorerPin}
                          keyboardType="numeric"
                          maxLength={4}
                          placeholderTextColor={ApexTheme2025.colors.gray400}
                          editable={!loading}
                          secureTextEntry
                        />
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
                // Mobile : Layout Vertical (original)
                <View style={[styles.container, { maxWidth: MAX_WIDTH }]}>
                {/* Header */}
                  <View style={{ alignItems: 'center', marginBottom: getSpacing(24, deviceType), width: '100%' }}>
                  <Image 
                    source={require('../assets/explorer-mascot.png')}
                    style={{
                        width: 140,
                        height: 140,
                      resizeMode: 'contain',
                        marginBottom: 12,
                    }}
                  />
                  <Text style={{
                      fontSize: showBackgroundImage && isPortrait ? 38 : getFontSize(26, deviceType),
                    fontWeight: '800',
                    color: showBackgroundImage && isPortrait ? '#FFFFFF' : ApexTheme2025.colors.primary,
                      marginBottom: 6,
                    textShadowColor: showBackgroundImage && isPortrait ? 'rgba(0, 0, 0, 0.8)' : 'transparent',
                    textShadowOffset: showBackgroundImage && isPortrait ? { width: 0, height: 2 } : { width: 0, height: 0 },
                    textShadowRadius: showBackgroundImage && isPortrait ? 6 : 0,
                  }}>
                    {t('auth.explorer_space')}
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
                    {t('auth.explorer_instructions')}
            </Text>
                </View>

                {/* Form Card */}
                <View style={{
                  backgroundColor: '#FFFFFF',
                    borderRadius: getBorderRadius(20, deviceType),
                    padding: getSpacing(24, deviceType),
                  ...ApexTheme2025.shadows.lg,
                  borderWidth: 2,
                  borderColor: ApexTheme2025.colors.primary + '20',
                  width: '100%',
                }}>
                  {/* Info box */}
                  <View style={{
                    backgroundColor: ApexTheme2025.colors.primaryLight + '15',
                      borderRadius: getBorderRadius(12, deviceType),
                      padding: getSpacing(14, deviceType),
                      marginBottom: getSpacing(18, deviceType),
                    borderLeftWidth: 4,
                    borderLeftColor: ApexTheme2025.colors.primary,
                  }}>
                    <Text style={{
                        fontSize: getFontSize(14, deviceType),
                      color: ApexTheme2025.colors.gray700,
                        lineHeight: 20,
                    }}>
                      💡 <Text style={{ fontWeight: '600' }}>{t('auth.explorer_tip_title')}</Text>{'\n\n'}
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
            </ScrollView>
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
              source={require('../assets/auth-background.jpg')}
              blurRadius={6}
              style={{
                width: isPortrait ? '250%' : '100%',
                height: '100%',
                left: isPortrait ? '-150%' : '0%',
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
            {/* Bouton Retour pour iPad */}
            {isLargeScreen && (
              <TouchableOpacity 
                onPress={() => setStep('role_choice')}
                style={{
                  position: 'absolute',
                  top: 20,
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
            
            <ScrollView 
              contentContainerStyle={[styles.scrollContent, { 
                paddingTop: isLargeScreen ? 40 : 8,
                paddingHorizontal: isLargeScreen ? 80 : 20,
                justifyContent: isLargeScreen ? 'center' : 'flex-start',
              }]}
              showsVerticalScrollIndicator={false}
            >
              {isLargeScreen ? (
                // iPad : Layout Horizontal Split
                <View style={{ 
                  flexDirection: 'row', 
                  gap: 60,
                  maxWidth: 1200,
                  width: '100%',
                  alignSelf: 'center',
                  alignItems: 'center',
                  minHeight: 500,
                }}>
                  {/* Partie Gauche : Mascotte + Texte */}
                  <View style={{ 
                    flex: 1,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    <Image 
                      source={require('../assets/mascot-pointing.png')}
                      style={{
                        width: 280,
                        height: 280,
                        resizeMode: 'contain',
                        marginBottom: 24,
                      }}
                    />
                    <Text style={{
                      fontSize: 42,
                      fontWeight: '900',
                      color: '#FFFFFF',
                      marginBottom: 12,
                      textAlign: 'center',
                      textShadowColor: 'rgba(0, 0, 0, 0.8)',
                      textShadowOffset: { width: 0, height: 3 },
                      textShadowRadius: 8,
                    }}>
                      {t('auth.mentor_space')}
                    </Text>
                    <Text style={{
                      fontSize: 20,
                      color: '#FFFFFF',
                      textAlign: 'center',
                      lineHeight: 28,
                      paddingHorizontal: 20,
                      textShadowColor: 'rgba(0, 0, 0, 0.7)',
                      textShadowOffset: { width: 0, height: 2 },
                      textShadowRadius: 6,
                    }}>
                      {t('auth.mentor_subtitle')}
                    </Text>
                  </View>

                  {/* Partie Droite : Formulaire */}
                  <View style={{ 
                    flex: 1,
                    maxWidth: 500,
                  }}>
                    <View style={{
                      backgroundColor: 'rgba(255, 255, 255, 0.98)',
                      borderRadius: 28,
                      padding: 40,
                      ...ApexTheme2025.shadows.xl,
                      borderWidth: 1,
                      borderColor: 'rgba(16, 185, 129, 0.15)',
                      shadowColor: '#000',
                      shadowOffset: { width: 0, height: 10 },
                      shadowOpacity: 0.25,
                      shadowRadius: 20,
                    }}>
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
                            onPress={handleMentorSignup}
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
                // Mobile : Layout Vertical (inchangé)
                <View style={[styles.container, { maxWidth: MAX_WIDTH }]}>

                {/* Header */}
                <View style={{ alignItems: 'center', marginBottom: getSpacing(16, deviceType), width: '100%' }}>
                  <Image 
                    source={require('../assets/mascot-pointing.png')}
                    style={{
                      width: 130,
                      height: 130,
                      resizeMode: 'contain',
                      marginBottom: 8,
                    }}
                  />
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
                    onPress={handleMentorSignup}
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
                            {loading ? "Création..." : t('auth.mentor_create_account')}
                          </Text>
                        </LinearGradient>
                      </TouchableOpacity>
                    </>
                  )}
                </View>
          </View>
              )}
            </ScrollView>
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
    marginBottom: 20,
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
