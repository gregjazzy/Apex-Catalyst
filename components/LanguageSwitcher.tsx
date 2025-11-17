// /components/LanguageSwitcher.tsx

import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, Text, StyleSheet, Platform, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const LanguageSwitcher: React.FC = () => {
  const { i18n } = useTranslation();
  const [isChanging, setIsChanging] = useState(false);
  
  const currentLanguage = i18n.language.substring(0, 2); 
  const nextLanguage = currentLanguage === 'fr' ? 'en' : 'fr';
  const displayNextLanguage = nextLanguage.toUpperCase();

  const toggleLanguage = async () => {
    if (isChanging) return;
    
    try {
      setIsChanging(true);
      console.log('🌐 [AVANT] Langue actuelle:', i18n.language);
      console.log('🌐 Changement vers:', nextLanguage);
      
      // Sauvegarder dans AsyncStorage (mobile) ou localStorage (web)
      if (Platform.OS === 'web') {
        localStorage.setItem('user-language', nextLanguage);
        console.log('💾 Langue sauvegardée dans localStorage:', nextLanguage);
      } else {
        await AsyncStorage.setItem('user-language', nextLanguage);
        console.log('💾 Langue sauvegardée dans AsyncStorage:', nextLanguage);
      }
      
      // Changer la langue dans i18n
      await i18n.changeLanguage(nextLanguage);
      console.log('✅ [APRÈS] Langue changée vers:', i18n.language);
      
      // Sur web, recharger la page
      if (Platform.OS === 'web') {
        console.log('🔄 Rechargement de la page (web)...');
        window.location.reload();
      } else {
        // Sur mobile, le changement est automatique grâce à react-i18next
        console.log('✅ Langue mise à jour (mobile)');
        setIsChanging(false);
      }
    } catch (error) {
      console.error("❌ Erreur lors du changement de langue:", error);
      setIsChanging(false);
    }
  };

  return (
    <TouchableOpacity 
      onPress={toggleLanguage} 
      style={styles.button}
      disabled={isChanging}
    >
      {isChanging ? (
        <ActivityIndicator size="small" color="white" />
      ) : (
        <Text style={styles.text}>
          {displayNextLanguage}
        </Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 5,
    backgroundColor: '#6B7280', 
    marginRight: 10, 
  },
  text: {
    color: 'white',
    fontWeight: 'bold',
  },
});

export default LanguageSwitcher;

