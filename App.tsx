// /App.tsx (Le Point d'Entrée)

import React, { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, View, Text, TouchableOpacity } from 'react-native';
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
import DefiScreen from './screens/DefiScreen';
import SpeedDrillScreen from './screens/SpeedDrillScreen'; 
import SpeedDrillStatsScreen from './screens/SpeedDrillStatsScreen';
import BadgesScreen from './screens/BadgesScreen';
import HallOfFameScreen from './screens/HallOfFameScreen';
import DailyChallengeScreen from './screens/DailyChallengeScreen';
import DailyReportScreen from './screens/DailyReportScreen';
import DailyFeedbackScreen from './screens/DailyFeedbackScreen';
import DailyRewardScreen from './screens/DailyRewardScreen'; 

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
  const userRole = user?.role; 

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#3B82F6" />
        <Text style={{ marginTop: 10 }}>{t('global.loading')}</Text>
      </View>
    );
  }

  return (
    <Stack.Navigator 
      screenOptions={{ 
        headerShown: true,
        headerBackVisible: true,
        headerBackTitle: t('global.back') || 'Retour',
        headerTitle: userRole === 'mentor' ? "Apex Mentor" : "Apex Junior Explorer", 
        headerTitleStyle: { fontWeight: 'bold' },
        // NOUVEAU: Animations de transition premium
        animation: 'slide_from_right',
        animationDuration: 300,
        presentation: 'card',
        gestureEnabled: true,
        gestureDirection: 'horizontal',
      }}
    >
      {!user ? (
        <Stack.Screen 
          name="Auth" 
          component={AuthScreen} 
          options={{ 
            headerTitle: t('global.welcome'),
            headerBackVisible: false,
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
              headerRight: () => <HeaderRightExplorer logout={logout} i18n={i18n} />
            }}
          /> 
          <Stack.Screen 
            name="Defi" 
            component={DefiScreen as any}
            options={{ 
              headerTitle: t('defi.title'),
              headerBackVisible: true,
              // Pas de boutons langue/déconnexion pendant un exercice pour éviter les distractions
            }}
          />
          <Stack.Screen 
            name="SpeedDrill" 
            component={SpeedDrillScreen as any}
            options={{ 
              headerTitle: t('speed_drills.title'),
              headerBackVisible: true,
              // Pas de boutons langue/déconnexion pendant un exercice pour éviter les distractions
              animation: 'slide_from_bottom',
              presentation: 'modal',
            }}
          />
          <Stack.Screen 
            name="SpeedDrillStats" 
            component={SpeedDrillStatsScreen as any}
            options={{ 
              headerShown: false,
              presentation: 'fullScreenModal',
              animation: 'slide_from_right',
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
            component={DailyChallengeScreen as any}
            options={{ 
              headerTitle: t('daily_challenge.title'),
              headerBackVisible: true,
              // Pas de boutons langue/déconnexion pendant un exercice pour éviter les distractions
              animation: 'slide_from_right',
            }}
          />
          <Stack.Screen 
            name="DailyReport" 
            component={DailyReportScreen as any}
            options={{ 
              headerTitle: t('daily_challenge.report_header'),
              headerBackVisible: true,
              // Pas de boutons langue/déconnexion pendant un exercice
              animation: 'slide_from_right',
            }}
          />
          <Stack.Screen 
            name="DailyFeedback" 
            component={DailyFeedbackScreen as any}
            options={{ 
              headerTitle: t('daily_challenge.ai_feedback'),
              headerBackVisible: false,
              // Pas de boutons langue/déconnexion pendant un exercice
              animation: 'slide_from_bottom',
              presentation: 'modal',
            }}
          />
          <Stack.Screen 
            name="DailyReward" 
            component={DailyRewardScreen as any}
            options={{ 
              headerShown: false,
              animation: 'fade',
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
              headerShown: false, // Masqué car on a une sidebar sur iPad
              animation: 'slide_from_bottom',
            }}
          />
          <Stack.Screen 
            name="AdvancedSettings" 
            component={AdvancedSettingsScreen} 
            options={{ 
              headerTitle: t('mentor.advanced_settings'),
              headerBackVisible: true,
              headerRight: isLargeScreen ? undefined : () => <HeaderRightMentor logout={logout} t={t} />,
              animation: 'slide_from_right',
            }}
          />
          <Stack.Screen 
            name="CreateDailyChallenge" 
            component={CreateDailyChallengeScreen} 
            options={{ 
              headerTitle: t('mentor.create_daily_challenge'),
              headerBackVisible: true,
              headerRight: () => <HeaderRightMentor logout={logout} t={t} />,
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
        </>
      )}
    </Stack.Navigator>
  );
};
// --------------------------------------------------------

export default function App() {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Simule la fin de l'initialisation après un court délai
    setTimeout(() => setIsReady(true), 50); 
  }, []);

  if (!isReady) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F0F9FF' }}>
        <ActivityIndicator size="large" color="#6366F1" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <AuthProvider> 
        <AppContent />
      </AuthProvider>
      <StatusBar style="auto" />
    </NavigationContainer>
  );
}

