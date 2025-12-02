// /App.tsx (Le Point d'Entrée)

import React, { useEffect, useState, useCallback } from 'react';
import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, View, Text, TouchableOpacity, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as SplashScreen from 'expo-splash-screen';
import {
  useFonts,
  PlusJakartaSans_400Regular,
  PlusJakartaSans_500Medium,
  PlusJakartaSans_600SemiBold,
  PlusJakartaSans_700Bold,
  PlusJakartaSans_800ExtraBold,
} from '@expo-google-fonts/plus-jakarta-sans';

// Empêcher le splash screen de se cacher automatiquement
SplashScreen.preventAutoHideAsync();
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';

// Imports de Configuration, Hooks et Composants
import i18n from './config/i18n'; 
import { AuthProvider, useAuth } from './hooks/useAuth';
import { useResponsive } from './hooks/useResponsive';
import LanguageSwitcher from './components/LanguageSwitcher'; 

// Imports des écrans
import AuthScreen from './screens/AuthScreen';
import ExplorerDashboardScreen from './screens/ExplorerDashboardScreen';
import MentorDashboardScreen from './screens/MentorDashboardScreen';
import AdvancedSettingsScreen from './screens/AdvancedSettingsScreen';
import CreateDailyChallengeScreen from './screens/CreateDailyChallengeScreen';
import ParentQuestionnaireScreen from './screens/ParentQuestionnaireScreen';
import DefiListScreen from './screens/DefiListScreen';
import DefiListDesktopScreen from './screens/DefiListDesktopScreen';
import DefiScreen from './screens/DefiScreen';
import DefiScreenDesktop from './screens/DefiScreenDesktop';
import BadgesScreen from './screens/BadgesScreen';
import HallOfFameScreen from './screens/HallOfFameScreen';
import DailyChallengeScreen from './screens/DailyChallengeScreen';
import DailyChallengeScreenDesktop from './screens/DailyChallengeScreenDesktop';
import DailyReportScreen from './screens/DailyReportScreen';
import DailyReportScreenDesktop from './screens/DailyReportScreenDesktop';
import DailyFeedbackScreen from './screens/DailyFeedbackScreen';
import DailyFeedbackScreenDesktop from './screens/DailyFeedbackScreenDesktop';
import DailyRewardScreen from './screens/DailyRewardScreen'; 
import DailyRewardScreenDesktop from './screens/DailyRewardScreenDesktop';
import ExplorerSettingsScreen from './screens/ExplorerSettingsScreen'; 
import PrivacyPolicyScreen from './screens/PrivacyPolicyScreen';
import AdminDashboardScreen from './screens/AdminDashboardScreen';

const Stack = createNativeStackNavigator();

// Header DISCRET pour les explorateurs (enfants)
const HeaderRightExplorer: React.FC<{ logout: () => void; i18n: any }> = ({ logout, i18n }) => {
  const { user } = useAuth(); // Pour avoir l'ID de l'explorateur
  
  const toggleLanguage = async () => {
    try {
      const currentLang = i18n.language.substring(0, 2);
      const nextLang = currentLang === 'fr' ? 'en' : 'fr';
      
      console.log('🌐 [Explorer] Changement de langue:', currentLang, '→', nextLang);
      
      // Sauvegarder la langue (supporte web et mobile)
      const AsyncStorage = require('@react-native-async-storage/async-storage').default;
      await AsyncStorage.setItem('user-language', nextLang);
      console.log('💾 [Explorer] Langue sauvegardée:', nextLang);
      
      // NOUVEAU : Sauvegarder aussi dans la base de données pour l'IA
      if (user?.id) {
        const { supabase } = require('./config/supabase');
        await supabase
          .from('explorers')
          .update({ preferred_language: nextLang })
          .eq('explorer_uuid', user.id);
        console.log('💾 [Explorer] Langue mise à jour en base:', nextLang);
      }
      
      // Changer la langue
      await i18n.changeLanguage(nextLang);
      console.log('✅ [Explorer] Langue changée vers:', nextLang);
    } catch (error) {
      console.error("❌ [Explorer] Erreur changement de langue:", error);
    }
  };

  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', marginRight: 10, gap: 8 }}>
      <TouchableOpacity 
        onPress={toggleLanguage}
        style={{ 
          width: 36,
          height: 36,
          borderRadius: 18,
          backgroundColor: 'rgba(0, 0, 0, 0.05)',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Text style={{ fontSize: 16 }}>🌐</Text>
      </TouchableOpacity>
      <TouchableOpacity 
        onPress={logout} 
        style={{ 
          width: 36,
          height: 36,
          borderRadius: 18,
          backgroundColor: 'rgba(239, 68, 68, 0.1)',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Text style={{ fontSize: 16 }}>🚪</Text>
      </TouchableOpacity>
    </View>
  );
};

// Header VISIBLE pour les mentors (adultes)
const HeaderRightMentor: React.FC<{ logout: () => void; t: any }> = ({ logout, t }) => (
  <View style={{ flexDirection: 'row', alignItems: 'center', marginRight: 10 }}>
    <LanguageSwitcher />
    <TouchableOpacity 
      onPress={logout} 
      style={{ 
        marginLeft: 10, 
        paddingHorizontal: 12, 
        paddingVertical: 6, 
        borderRadius: 5, 
        backgroundColor: '#EF4444' 
      }}
    >
      <Text style={{ color: 'white', fontWeight: 'bold' }}>
        {t('global.logout')}
      </Text>
    </TouchableOpacity>
  </View>
);

// --- Composant qui gère la navigation conditionnelle ---
const AppContent: React.FC = () => {
  const { user, loading, logout } = useAuth();
  const { t, i18n } = useTranslation();
  const { isTablet, isDesktop } = useResponsive();
  const isLargeScreen = isTablet || isDesktop;
  const isWebDesktop = Platform.OS === 'web' && isLargeScreen;
  const userRole = user?.role; 

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#3B82F6" />
        <Text style={{ marginTop: 10 }}>{t('global.loading')}</Text>
      </View>
    );
  }

  // Android mobile : bouton retour simple (juste flèche)
  const isAndroidMobile = Platform.OS === 'android' && !isLargeScreen;

  return (
    <Stack.Navigator 
      screenOptions={({ navigation }) => ({ 
        headerShown: true,
        headerBackVisible: false,
        headerBackTitleVisible: false,
        headerTitle: userRole === 'mentor' ? "Apex Mentor" : "Apex Junior Explorer", 
        headerTitleStyle: { fontWeight: 'bold' },
        headerLeft: ({ canGoBack }) => 
          canGoBack && !isLargeScreen ? (
            <TouchableOpacity 
              onPress={() => navigation.goBack()}
              style={{ 
                marginLeft: 16, 
                flexDirection: 'row', 
                alignItems: 'center', 
                gap: isAndroidMobile ? 0 : 8,
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                paddingHorizontal: isAndroidMobile ? 12 : 16,
                paddingVertical: 10,
                borderRadius: 12,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.15,
                shadowRadius: 4,
              }}
            >
              <Text style={{ fontSize: 20, color: '#1F2937' }}>←</Text>
              {!isAndroidMobile && (
                <Text style={{ fontSize: 15, color: '#1F2937', fontWeight: '600' }}>
                  {t('global.back')}
                </Text>
              )}
            </TouchableOpacity>
          ) : canGoBack ? (
            <TouchableOpacity 
              onPress={() => navigation.goBack()}
              style={{ marginLeft: 16 }}
            >
              <Text style={{ fontSize: 17, color: '#3B82F6', fontWeight: '500' }}>
                ← {t('global.back')}
              </Text>
            </TouchableOpacity>
          ) : null,
        // NOUVEAU: Animations de transition premium
        animation: 'slide_from_right',
        animationDuration: 300,
        presentation: 'card',
        gestureEnabled: true,
        gestureDirection: 'horizontal',
      })}
    >
      {!user ? (
        <Stack.Screen 
          name="Auth" 
          component={AuthScreen} 
          options={{ 
            headerTitle: t('global.welcome'),
            headerBackVisible: false,
            headerRight: (!isLargeScreen || isWebDesktop) ? () => (
              <TouchableOpacity 
                onPress={() => {
                  const currentLang = i18n.language.substring(0, 2);
                  const nextLang = currentLang === 'fr' ? 'en' : 'fr';
                  i18n.changeLanguage(nextLang);
                }}
                style={{ 
                  marginRight: 0,
                  padding: 6,
                  backgroundColor: 'transparent',
                }}
              >
                <Text style={{ fontSize: 28 }}>
                  {i18n.language.substring(0, 2) === 'fr' ? '🇫🇷' : '🇬🇧'}
                </Text>
              </TouchableOpacity>
            ) : undefined,
            animation: 'fade',
          }}
        />
      ) : userRole === 'explorer' ? (
        <> 
          <Stack.Screen 
            name="Explorer" 
            component={ExplorerDashboardScreen} 
            options={{ 
              headerShown: false,
              animation: 'slide_from_bottom',
            }}
          />
          <Stack.Screen 
            name="DefiList" 
            component={DefiListScreen as any}
            options={{ 
              headerTitle: t('defi.title'),
              headerBackVisible: true,
              headerLeft: undefined, // Désactive le bouton custom, garde le natif
              // Sur Desktop web : masquer le header car le bouton retour est dans le contenu de l'écran
              headerShown: !isWebDesktop,
            }}
          /> 
          <Stack.Screen 
            name="Defi" 
            component={(isLargeScreen ? DefiScreenDesktop : DefiScreen) as any}
            options={{ 
              headerTitle: t('defi.title'),
              headerBackVisible: true,
              headerLeft: undefined, // Désactive le bouton custom, garde le natif
              // Pas de boutons langue/déconnexion pendant un exercice pour éviter les distractions
            }}
          />
          <Stack.Screen 
            name="Badges" 
            component={BadgesScreen as any}
            options={{ 
              headerShown: false,
              animation: 'slide_from_bottom',
              presentation: 'modal',
            }}
          />
          <Stack.Screen 
            name="HallOfFame" 
            component={HallOfFameScreen as any}
            options={{ 
              headerShown: false,
              animation: 'slide_from_bottom',
              presentation: 'modal',
            }}
          />
          <Stack.Screen 
            name="DailyChallenge" 
            component={(isWebDesktop ? DailyChallengeScreenDesktop : DailyChallengeScreen) as any}
            options={{ 
              headerTitle: t('daily_challenge.title'),
              headerBackVisible: true,
              headerBackTitle: ' ',
              headerLeft: undefined, // Désactive le bouton custom, garde uniquement la flèche native iOS
              // Pas de boutons langue/déconnexion pendant un exercice pour éviter les distractions
              animation: 'slide_from_right',
            }}
          />
          <Stack.Screen 
            name="DailyReport" 
            component={(isWebDesktop ? DailyReportScreenDesktop : DailyReportScreen) as any}
            options={({ navigation }) => ({ 
              headerTitle: t('daily_challenge.report_header'),
              headerBackVisible: false,
              headerStyle: { backgroundColor: '#F9FAFB' },
              headerShadowVisible: false,
              headerTintColor: '#1F2937',
              headerLeft: () => (
                <TouchableOpacity 
                  onPress={() => navigation.goBack()} 
                  style={{ padding: 8, marginLeft: -4 }}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                >
                  <Ionicons name="chevron-back" size={28} color="#1F2937" />
                </TouchableOpacity>
              ),
              // Sur Desktop web : masquer le header car le bouton retour est dans le contenu
              headerShown: !isWebDesktop,
              animation: 'slide_from_right',
            })}
          />
          <Stack.Screen 
            name="DailyFeedback" 
            component={(isWebDesktop ? DailyFeedbackScreenDesktop : DailyFeedbackScreen) as any}
            options={({ navigation }) => ({ 
              headerTitle: t('daily_challenge.ai_feedback'),
              headerBackVisible: false,
              headerStyle: { backgroundColor: '#F0F4FF' },
              headerShadowVisible: false,
              headerLeft: () => (
                <TouchableOpacity 
                  onPress={() => navigation.goBack()} 
                  style={{ padding: 8, marginLeft: -4 }}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                >
                  <Ionicons name="chevron-back" size={28} color="#1F2937" />
                </TouchableOpacity>
              ),
              // Sur Desktop web : masquer le header car le bouton retour est dans le contenu
              headerShown: !isWebDesktop,
              animation: 'slide_from_bottom',
              presentation: 'modal',
            })}
          />
          <Stack.Screen 
            name="DailyReward" 
            component={(isWebDesktop ? DailyRewardScreenDesktop : DailyRewardScreen) as any}
            options={{ 
              headerShown: false,
              animation: 'fade',
              presentation: 'modal',
            }}
          />
          <Stack.Screen 
            name="ExplorerSettings" 
            component={ExplorerSettingsScreen}
            options={{ 
              headerTitle: t('settings.title'),
              headerBackVisible: true,
              headerLeft: undefined,
              animation: 'slide_from_right',
            }}
          />
          <Stack.Screen 
            name="PrivacyPolicy" 
            component={PrivacyPolicyScreen}
            options={{ 
              headerShown: false,
              animation: 'slide_from_bottom',
              presentation: 'modal',
            }}
          />
        </>
      ) : (
        <>
          <Stack.Screen 
            name="Mentor" 
            component={MentorDashboardScreen} 
            options={{ 
              headerShown: !isLargeScreen, // Masqué uniquement sur iPad (car sidebar)
              headerTitle: '', // Pas de titre sur iPhone
              headerBackVisible: false,
              headerRight: !isLargeScreen ? () => (
                <TouchableOpacity 
                  onPress={logout}
                  style={{ 
                    marginRight: 0,
                    paddingRight: 8,
                    paddingVertical: 6,
                    paddingHorizontal: 10,
                  }}
                >
                  <Text style={{ fontSize: 14, color: '#1F2937', fontWeight: '500' }}>
                    {t('global.logout')}
                  </Text>
                </TouchableOpacity>
              ) : undefined,
              animation: 'slide_from_bottom',
            }}
          />
          <Stack.Screen 
            name="AdvancedSettings" 
            component={AdvancedSettingsScreen} 
            options={{ 
              headerTitle: t('mentor.advanced_settings'),
              headerBackVisible: true,
              // Android mobile : désactiver le bouton personnalisé, garder la flèche native
              headerLeft: isAndroidMobile ? () => null : undefined,
              // Android mobile : pas de headerRight (trop encombré)
              headerRight: (isLargeScreen || isAndroidMobile) ? undefined : () => <HeaderRightMentor logout={logout} t={t} />,
              animation: 'slide_from_right',
            }}
          />
          <Stack.Screen 
            name="CreateDailyChallenge" 
            component={CreateDailyChallengeScreen} 
            options={{ 
              headerTitle: t('mentor.create_daily_challenge'),
              headerBackVisible: true,
              // Android mobile : désactiver le bouton personnalisé, garder la flèche native
              headerLeft: isAndroidMobile ? () => null : undefined,
              // Android mobile : pas de headerRight (trop encombré)
              headerRight: isAndroidMobile ? undefined : () => <HeaderRightMentor logout={logout} t={t} />,
              animation: 'slide_from_right',
            }}
          />
          <Stack.Screen 
            name="ParentQuestionnaire" 
            component={ParentQuestionnaireScreen} 
            options={{ 
              headerShown: false,
              animation: 'slide_from_bottom',
              presentation: 'modal',
            }}
          />
          <Stack.Screen 
            name="PrivacyPolicy" 
            component={PrivacyPolicyScreen}
            options={{ 
              headerShown: false,
              animation: 'slide_from_bottom',
              presentation: 'modal',
            }}
          />
          <Stack.Screen 
            name="AdminDashboard" 
            component={AdminDashboardScreen}
            options={{ 
              headerShown: false,
              animation: 'slide_from_right',
            }}
          />
        </>
      )}
    </Stack.Navigator>
  );
};
// --------------------------------------------------------

export default function App() {
  const [isReady, setIsReady] = useState(false);
  
  // Chargement des polices Plus Jakarta Sans
  const [fontsLoaded] = useFonts({
    PlusJakartaSans_400Regular,
    PlusJakartaSans_500Medium,
    PlusJakartaSans_600SemiBold,
    PlusJakartaSans_700Bold,
    PlusJakartaSans_800ExtraBold,
  });

  useEffect(() => {
    // Simule la fin de l'initialisation après un court délai
    setTimeout(() => setIsReady(true), 50); 
  }, []);

  // Cacher le splash screen quand tout est prêt
  const onLayoutRootView = useCallback(async () => {
    if (fontsLoaded && isReady) {
      await SplashScreen.hideAsync();
    }
  }, [fontsLoaded, isReady]);

  if (!fontsLoaded || !isReady) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F0F9FF' }}>
        <ActivityIndicator size="large" color="#6366F1" />
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }} onLayout={onLayoutRootView}>
      <NavigationContainer>
        <AuthProvider> 
          <AppContent />
        </AuthProvider>
        <StatusBar style="auto" />
      </NavigationContainer>
    </View>
  );
}

