// /screens/AuthScreen.tsx
// 🎨 Premium Design 2025

import React, { useState, useEffect } from 'react';
import { View, Text, Button, StyleSheet, Platform, Dimensions, TextInput, Alert, ActivityIndicator, TouchableOpacity, ScrollView, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../hooks/useAuth'; 
import { useResponsive } from '../hooks/useResponsive';
import { ApexTheme2025 } from '../config/premiumTheme2025';
import { getSpacing, getFontSize, getBorderRadius } from '../config/responsive';

const { width } = Dimensions.get('window');
const isWeb = Platform.OS === 'web';
const MAX_WIDTH = 550; 

const AuthScreen: React.FC<NativeStackScreenProps<any, 'Auth'>> = ({ navigation }) => {
  const { t, i18n } = useTranslation();
  const { login, signUpMentor, loading } = useAuth();
  const { deviceType, isTablet, isPhone } = useResponsive();
  
  // États
  const [step, setStep] = useState<'role_choice' | 'explorer' | 'mentor'>('role_choice');
  const [mentorMode, setMentorMode] = useState<'login' | 'signup'>('login');
  
  const [explorerName, setExplorerName] = useState('');
  const [explorerPin, setExplorerPin] = useState('');
  const [mentorEmail, setMentorEmail] = useState('');
  const [mentorPassword, setMentorPassword] = useState('');
  const [mentorName, setMentorName] = useState('');

  // Configuration du header selon l'étape
  useEffect(() => {
    if (step === 'explorer' || step === 'mentor') {
      navigation.setOptions({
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
      navigation.setOptions({
        headerLeft: undefined,
      });
    }
  }, [step, navigation, t]);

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
                top: isTablet ? 50 : 40,
                right: isTablet ? 30 : 20,
                width: isTablet ? 50 : 44,
                height: isTablet ? 50 : 44,
                borderRadius: isTablet ? 25 : 22,
                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                justifyContent: 'center',
                alignItems: 'center',
                zIndex: 10,
                ...ApexTheme2025.shadows.sm,
              }}
            >
              <Text style={{ fontSize: isTablet ? 24 : 20 }}>🌐</Text>
            </TouchableOpacity>

            <ScrollView 
              contentContainerStyle={[styles.scrollContent]}
              showsVerticalScrollIndicator={false}
            >
              <View style={styles.container}>
                <Text style={styles.header}>APEX</Text>
                <Text style={styles.subtitle}>{t('auth.welcome_title')}</Text>

                <View style={styles.roleChoiceContainer}>
                  <Text style={styles.roleTitle}>{t('auth.who_are_you')}</Text>
                  
                  {/* Carte Explorateur avec image */}
                  <TouchableOpacity 
                    activeOpacity={0.9}
                    onPress={() => setStep('explorer')}
                    style={{ marginBottom: isTablet ? 24 : 20 }}
                  >
                    <View style={[
                      styles.roleButton,
                      {
                        backgroundColor: '#FFFFFF',
                        borderRadius: getBorderRadius(isTablet ? 24 : 20, deviceType),
                        padding: getSpacing(isTablet ? 28 : 24, deviceType),
                        ...ApexTheme2025.shadows.lg,
                        borderWidth: 2,
                        borderColor: ApexTheme2025.colors.primary + '20',
                      }
                    ]}>
                      <LinearGradient
                        colors={['#F0F0FF', '#FFFFFF']}
                        style={[StyleSheet.absoluteFill, { borderRadius: getBorderRadius(isTablet ? 24 : 20, deviceType) }]}
                      />
                      <View style={{ position: 'relative', zIndex: 1, alignItems: 'center' }}>
                        <Image 
                          source={require('../assets/explorer-mascot.png')}
                          style={{
                            width: isTablet ? 120 : 100,
                            height: isTablet ? 120 : 100,
                            resizeMode: 'contain',
                            marginBottom: isTablet ? 16 : 12,
                          }}
                        />
                        <Text style={[styles.roleButtonText, { 
                          fontSize: getFontSize(isTablet ? 24 : 22, deviceType),
                          color: ApexTheme2025.colors.gray900,
                          fontWeight: '700',
                          marginBottom: isTablet ? 8 : 6,
                        }]}>
                          {t('auth.explorer_title')}
                        </Text>
                        <Text style={[styles.roleButtonSubtext, { 
                          fontSize: getFontSize(isTablet ? 16 : 14, deviceType),
                          color: ApexTheme2025.colors.gray600,
                          textAlign: 'center',
                          lineHeight: isTablet ? 22 : 20,
                        }]}>
                          {t('auth.explorer_subtitle')}
                        </Text>
                      </View>
                    </View>
                  </TouchableOpacity>

                  {/* Carte Mentor avec image */}
            <TouchableOpacity 
                    activeOpacity={0.9}
              onPress={() => setStep('mentor')}
            >
                    <View style={[
                      styles.roleButton,
                      {
                        backgroundColor: '#FFFFFF',
                        borderRadius: getBorderRadius(isTablet ? 24 : 20, deviceType),
                        padding: getSpacing(isTablet ? 28 : 24, deviceType),
                        ...ApexTheme2025.shadows.lg,
                        borderWidth: 2,
                        borderColor: ApexTheme2025.colors.success + '20',
                      }
                    ]}>
                      <LinearGradient
                        colors={['#F0FFF4', '#FFFFFF']}
                        style={[StyleSheet.absoluteFill, { borderRadius: getBorderRadius(isTablet ? 24 : 20, deviceType) }]}
                      />
                      <View style={{ position: 'relative', zIndex: 1, alignItems: 'center' }}>
                        <Image 
                          source={require('../assets/mascot-pointing.png')}
                          style={{
                            width: isTablet ? 120 : 100,
                            height: isTablet ? 120 : 100,
                            resizeMode: 'contain',
                            marginBottom: isTablet ? 16 : 12,
                          }}
                        />
                        <Text style={[styles.roleButtonText, { 
                          fontSize: getFontSize(isTablet ? 24 : 22, deviceType),
                          color: ApexTheme2025.colors.gray900,
                          fontWeight: '700',
                          marginBottom: isTablet ? 8 : 6,
                        }]}>
                          {t('auth.mentor_title')}
                        </Text>
                        <Text style={[styles.roleButtonSubtext, { 
                          fontSize: getFontSize(isTablet ? 16 : 14, deviceType),
                          color: ApexTheme2025.colors.gray600,
                          textAlign: 'center',
                          lineHeight: isTablet ? 22 : 20,
                        }]}>
                          {t('auth.mentor_subtitle')}
                        </Text>
                      </View>
                    </View>
            </TouchableOpacity>
          </View>

                <Text style={[styles.footer, { 
                  color: ApexTheme2025.colors.gray500,
                  fontSize: getFontSize(isTablet ? 14 : 12, deviceType),
                  marginTop: getSpacing(isTablet ? 32 : 24, deviceType),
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
      <SafeAreaView style={styles.safeArea}>
            <ScrollView 
              contentContainerStyle={[styles.scrollContent, { paddingTop: isTablet ? 40 : 5 }]}
              showsVerticalScrollIndicator={false}
            >
              <View style={[styles.container, { maxWidth: isTablet ? 600 : MAX_WIDTH }]}>

                {/* Header */}
                <View style={{ alignItems: 'center', marginBottom: getSpacing(isTablet ? 28 : 24, deviceType), width: '100%' }}>
                  <Image 
                    source={require('../assets/explorer-mascot.png')}
                    style={{
                      width: isTablet ? 160 : 140,
                      height: isTablet ? 160 : 140,
                      resizeMode: 'contain',
                      marginBottom: isTablet ? 16 : 12,
                    }}
                  />
                  <Text style={{
                    fontSize: getFontSize(isTablet ? 28 : 26, deviceType),
                    fontWeight: '800',
                    color: ApexTheme2025.colors.primary,
                    marginBottom: isTablet ? 8 : 6,
                  }}>
                    {t('auth.explorer_space')}
                  </Text>
                  <Text style={{
                    fontSize: getFontSize(isTablet ? 16 : 15, deviceType),
                    color: ApexTheme2025.colors.gray600,
                    textAlign: 'center',
                    paddingHorizontal: 20,
                  }}>
                    {t('auth.explorer_instructions')}
            </Text>
                </View>

                {/* Form Card */}
                <View style={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: getBorderRadius(isTablet ? 24 : 20, deviceType),
                  padding: getSpacing(isTablet ? 32 : 24, deviceType),
                  ...ApexTheme2025.shadows.lg,
                  borderWidth: 2,
                  borderColor: ApexTheme2025.colors.primary + '20',
                  width: '100%',
                }}>
                  
                  {/* Info box */}
                  <View style={{
                    backgroundColor: ApexTheme2025.colors.primaryLight + '15',
                    borderRadius: getBorderRadius(isTablet ? 14 : 12, deviceType),
                    padding: getSpacing(isTablet ? 16 : 14, deviceType),
                    marginBottom: getSpacing(isTablet ? 20 : 18, deviceType),
                    borderLeftWidth: 4,
                    borderLeftColor: ApexTheme2025.colors.primary,
                  }}>
                    <Text style={{
                      fontSize: getFontSize(isTablet ? 15 : 14, deviceType),
                      color: ApexTheme2025.colors.gray700,
                      lineHeight: isTablet ? 22 : 20,
                    }}>
                      💡 <Text style={{ fontWeight: '600' }}>{t('auth.explorer_tip_title')}</Text>{'\n\n'}
                      • {t('auth.explorer_tip_returning')}{'\n'}
                      • {t('auth.explorer_tip_new')}
                    </Text>
                  </View>

                  {/* Name Input */}
                  <View style={{ marginBottom: getSpacing(isTablet ? 18 : 16, deviceType) }}>
                    <Text style={{
                      fontSize: getFontSize(isTablet ? 15 : 14, deviceType),
                      fontWeight: '600',
                      color: ApexTheme2025.colors.gray900,
                      marginBottom: 8,
                    }}>
                      {t('auth.explorer_name_label')}
                    </Text>
            <TextInput
                      style={{
                        backgroundColor: ApexTheme2025.colors.gray100,
                        borderRadius: getBorderRadius(isTablet ? 14 : 12, deviceType),
                        padding: getSpacing(isTablet ? 16 : 14, deviceType),
                        fontSize: getFontSize(isTablet ? 17 : 16, deviceType),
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
                  <View style={{ marginBottom: getSpacing(isTablet ? 20 : 18, deviceType) }}>
                    <Text style={{
                      fontSize: getFontSize(isTablet ? 15 : 14, deviceType),
                      fontWeight: '600',
                      color: ApexTheme2025.colors.gray900,
                      marginBottom: 8,
                    }}>
                      {t('auth.explorer_pin_label')}
                    </Text>
            <TextInput
                      style={{
                        backgroundColor: ApexTheme2025.colors.gray100,
                        borderRadius: getBorderRadius(isTablet ? 14 : 12, deviceType),
                        padding: getSpacing(isTablet ? 16 : 14, deviceType),
                        fontSize: getFontSize(isTablet ? 17 : 16, deviceType),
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
                      colors={ApexTheme2025.gradients.primary}
                      start={ApexTheme2025.gradients.start}
                      end={ApexTheme2025.gradients.end}
                      style={{
                        borderRadius: getBorderRadius(isTablet ? 14 : 12, deviceType),
                        padding: getSpacing(isTablet ? 18 : 16, deviceType),
                        alignItems: 'center',
                        ...ApexTheme2025.shadows.colored(ApexTheme2025.colors.primary),
                      }}
                    >
                      <Text style={{
                        fontSize: getFontSize(isTablet ? 18 : 17, deviceType),
                        fontWeight: '700',
                        color: '#FFFFFF',
                      }}>
                        {loading ? "Chargement..." : t('auth.explorer_submit')}
                      </Text>
                    </LinearGradient>
                  </TouchableOpacity>
          </View>
        </View>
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
      <SafeAreaView style={styles.safeArea}>
            <ScrollView 
              contentContainerStyle={[styles.scrollContent, { paddingTop: isTablet ? 40 : 8 }]}
              showsVerticalScrollIndicator={false}
            >
              <View style={[styles.container, { maxWidth: isTablet ? 600 : MAX_WIDTH }]}>

                {/* Header */}
                <View style={{ alignItems: 'center', marginBottom: getSpacing(isTablet ? 24 : 16, deviceType), width: '100%' }}>
                  <Image 
                    source={require('../assets/mascot-pointing.png')}
                    style={{
                      width: isTablet ? 160 : 130,
                      height: isTablet ? 160 : 130,
                      resizeMode: 'contain',
                      marginBottom: isTablet ? 16 : 8,
                    }}
                  />
                  <Text style={{
                    fontSize: getFontSize(isTablet ? 28 : 26, deviceType),
                    fontWeight: '800',
                    color: ApexTheme2025.colors.success,
                    marginBottom: isTablet ? 8 : 6,
                  }}>
                    {t('auth.mentor_space')}
                  </Text>
                  <Text style={{
                    fontSize: getFontSize(isTablet ? 16 : 15, deviceType),
                    color: ApexTheme2025.colors.gray600,
                    textAlign: 'center',
                    paddingHorizontal: 20,
                  }}>
                    {t('auth.mentor_subtitle')}
                  </Text>
                </View>

                {/* Tabs */}
                <View style={{
                  flexDirection: 'row',
                  backgroundColor: ApexTheme2025.colors.gray100,
                  borderRadius: getBorderRadius(isTablet ? 14 : 12, deviceType),
                  padding: 4,
                  marginBottom: getSpacing(isTablet ? 24 : 20, deviceType),
                  width: '100%',
                }}>
            <TouchableOpacity 
              onPress={() => setMentorMode('login')}
                    style={{
                      flex: 1,
                      backgroundColor: mentorMode === 'login' ? '#FFFFFF' : 'transparent',
                      borderRadius: getBorderRadius(isTablet ? 12 : 10, deviceType),
                      padding: getSpacing(isTablet ? 14 : 12, deviceType),
                      alignItems: 'center',
                      ...(mentorMode === 'login' ? ApexTheme2025.shadows.sm : {}),
                    }}
                  >
                    <Text style={{
                      fontSize: getFontSize(isTablet ? 16 : 15, deviceType),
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
                      borderRadius: getBorderRadius(isTablet ? 12 : 10, deviceType),
                      padding: getSpacing(isTablet ? 14 : 12, deviceType),
                      alignItems: 'center',
                      ...(mentorMode === 'signup' ? ApexTheme2025.shadows.sm : {}),
                    }}
                  >
                    <Text style={{
                      fontSize: getFontSize(isTablet ? 16 : 15, deviceType),
                      fontWeight: mentorMode === 'signup' ? '700' : '500',
                      color: mentorMode === 'signup' ? ApexTheme2025.colors.success : ApexTheme2025.colors.gray600,
                    }}>
                      {t('auth.mentor_signup')}
              </Text>
            </TouchableOpacity>
          </View>

                {/* Form Card */}
                <View style={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: getBorderRadius(isTablet ? 24 : 20, deviceType),
                  padding: getSpacing(isTablet ? 32 : 24, deviceType),
                  ...ApexTheme2025.shadows.lg,
                  borderWidth: 2,
                  borderColor: ApexTheme2025.colors.success + '20',
                  width: '100%',
                }}>
                  
            {mentorMode === 'login' ? (
              // CONNEXION
              <>
                      <View style={{ marginBottom: getSpacing(isTablet ? 18 : 16, deviceType) }}>
                        <Text style={{
                          fontSize: getFontSize(isTablet ? 15 : 14, deviceType),
                          fontWeight: '600',
                          color: ApexTheme2025.colors.gray900,
                          marginBottom: 8,
                        }}>
                          {t('auth.mentor_email')}
                        </Text>
                <TextInput
                          style={{
                            backgroundColor: ApexTheme2025.colors.gray100,
                            borderRadius: getBorderRadius(isTablet ? 14 : 12, deviceType),
                            padding: getSpacing(isTablet ? 16 : 14, deviceType),
                            fontSize: getFontSize(isTablet ? 17 : 16, deviceType),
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
                  autoFocus
                />
                      </View>

                      <View style={{ marginBottom: getSpacing(isTablet ? 20 : 18, deviceType) }}>
                        <Text style={{
                          fontSize: getFontSize(isTablet ? 15 : 14, deviceType),
                          fontWeight: '600',
                          color: ApexTheme2025.colors.gray900,
                          marginBottom: 8,
                        }}>
                          {t('auth.mentor_password')}
                        </Text>
                <TextInput
                          style={{
                            backgroundColor: ApexTheme2025.colors.gray100,
                            borderRadius: getBorderRadius(isTablet ? 14 : 12, deviceType),
                            padding: getSpacing(isTablet ? 16 : 14, deviceType),
                            fontSize: getFontSize(isTablet ? 17 : 16, deviceType),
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
                          start={ApexTheme2025.gradients.start}
                          end={ApexTheme2025.gradients.end}
                          style={{
                            borderRadius: getBorderRadius(isTablet ? 14 : 12, deviceType),
                            padding: getSpacing(isTablet ? 18 : 16, deviceType),
                            alignItems: 'center',
                            ...ApexTheme2025.shadows.colored(ApexTheme2025.colors.success),
                          }}
                        >
                          <Text style={{
                            fontSize: getFontSize(isTablet ? 18 : 17, deviceType),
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
                      <View style={{ marginBottom: getSpacing(isTablet ? 18 : 16, deviceType) }}>
                        <Text style={{
                          fontSize: getFontSize(isTablet ? 15 : 14, deviceType),
                          fontWeight: '600',
                          color: ApexTheme2025.colors.gray900,
                          marginBottom: 8,
                        }}>
                          {t('auth.mentor_name_label')}
                        </Text>
                <TextInput
                          style={{
                            backgroundColor: ApexTheme2025.colors.gray100,
                            borderRadius: getBorderRadius(isTablet ? 14 : 12, deviceType),
                            padding: getSpacing(isTablet ? 16 : 14, deviceType),
                            fontSize: getFontSize(isTablet ? 17 : 16, deviceType),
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

                      <View style={{ marginBottom: getSpacing(isTablet ? 18 : 16, deviceType) }}>
                        <Text style={{
                          fontSize: getFontSize(isTablet ? 15 : 14, deviceType),
                          fontWeight: '600',
                          color: ApexTheme2025.colors.gray900,
                          marginBottom: 8,
                        }}>
                          {t('auth.mentor_email')}
                        </Text>
                <TextInput
                          style={{
                            backgroundColor: ApexTheme2025.colors.gray100,
                            borderRadius: getBorderRadius(isTablet ? 14 : 12, deviceType),
                            padding: getSpacing(isTablet ? 16 : 14, deviceType),
                            fontSize: getFontSize(isTablet ? 17 : 16, deviceType),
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

                      <View style={{ marginBottom: getSpacing(isTablet ? 20 : 18, deviceType) }}>
                        <Text style={{
                          fontSize: getFontSize(isTablet ? 15 : 14, deviceType),
                          fontWeight: '600',
                          color: ApexTheme2025.colors.gray900,
                          marginBottom: 8,
                        }}>
                          {t('auth.mentor_password')}
                        </Text>
                <TextInput
                          style={{
                            backgroundColor: ApexTheme2025.colors.gray100,
                            borderRadius: getBorderRadius(isTablet ? 14 : 12, deviceType),
                            padding: getSpacing(isTablet ? 16 : 14, deviceType),
                            fontSize: getFontSize(isTablet ? 17 : 16, deviceType),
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
                          start={ApexTheme2025.gradients.start}
                          end={ApexTheme2025.gradients.end}
                          style={{
                            borderRadius: getBorderRadius(isTablet ? 14 : 12, deviceType),
                            padding: getSpacing(isTablet ? 18 : 16, deviceType),
                            alignItems: 'center',
                            ...ApexTheme2025.shadows.colored(ApexTheme2025.colors.success),
                          }}
                        >
                          <Text style={{
                            fontSize: getFontSize(isTablet ? 18 : 17, deviceType),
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
