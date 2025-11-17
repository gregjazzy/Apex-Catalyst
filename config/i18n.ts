// /config/i18n.ts

import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { getLocales } from 'expo-localization';
import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Import des fichiers de traduction
import fr from '../translations/fr.json';
import en from '../translations/en.json';

// Détermination de la locale par défaut (utilisateur)
const locales = getLocales();
const systemLocale = locales.length > 0 ? locales[0].languageCode : 'fr';
const fallback = 'fr'; 

// Les ressources de traduction
const resources = {
  fr: { translation: fr },
  en: { translation: en },
};

// Initialisation asynchrone pour supporter mobile et web
const initI18n = async () => {
  let savedLanguage = null;

  // Récupérer la langue sauvegardée
  try {
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      savedLanguage = localStorage.getItem('user-language');
      console.log('📖 Langue sauvegardée trouvée (localStorage):', savedLanguage);
    } else {
      savedLanguage = await AsyncStorage.getItem('user-language');
      console.log('📖 Langue sauvegardée trouvée (AsyncStorage):', savedLanguage);
    }
  } catch (error) {
    console.log('⚠️ Erreur lors de la lecture de la langue sauvegardée:', error);
  }

  const initialLanguage = savedLanguage || systemLocale || fallback;
  console.log('🌐 Initialisation i18n avec langue:', initialLanguage);

  await i18n
    .use(initReactI18next)
    .init({
      compatibilityJSON: 'v3',
      resources,
      lng: initialLanguage,
      fallbackLng: fallback,
      interpolation: {
        escapeValue: false,
      },
      ns: ['translation'],
      defaultNS: 'translation',
      react: {
        useSuspense: false,
      },
    });
};

// Lancer l'initialisation
initI18n();

export default i18n;

