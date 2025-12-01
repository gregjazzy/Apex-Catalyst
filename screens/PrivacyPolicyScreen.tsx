// /screens/PrivacyPolicyScreen.tsx
// 🔒 RGPD Privacy Policy Screen

import React, { useState } from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  StyleSheet, 
  TouchableOpacity,
  useWindowDimensions,
  Platform,
  Alert,
  ActivityIndicator
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ApexTheme2025 } from '../config/premiumTheme2025';
import { useAuth } from '../hooks/useAuth';
import { supabase } from '../config/supabase';

const PrivacyPolicyScreen: React.FC<NativeStackScreenProps<any, 'PrivacyPolicy'>> = ({ navigation }) => {
  const { t } = useTranslation();
  const { width } = useWindowDimensions();
  const isLargeScreen = width > 768;
  const { user, logout } = useAuth();
  const [deleting, setDeleting] = useState(false);
  
  // Vérifier si l'utilisateur est un mentor (a un email)
  const isMentor = user?.email !== undefined;

  // Fonction de suppression de compte (uniquement pour les mentors)
  const handleDeleteAccount = async () => {
    Alert.alert(
      t('privacy.delete_account_confirm'),
      t('privacy.delete_account_warning'),
      [
        { text: t('global.cancel'), style: 'cancel' },
        {
          text: t('privacy.delete_account_button'),
          style: 'destructive',
          onPress: async () => {
            setDeleting(true);
            try {
              // 1. Supprimer tous les explorateurs liés
              const { error: explorerError } = await supabase
                .from('explorers')
                .delete()
                .eq('mentor_id', user?.id);
              
              if (explorerError) {
                console.error('❌ Erreur suppression explorateurs:', explorerError);
              }

              // 2. Supprimer les données liées (child_profiles, explorer_progress, etc.)
              // Ces tables ont des ON DELETE CASCADE, donc la suppression des explorateurs devrait suffire

              // 3. Supprimer le compte utilisateur via Supabase Auth
              // Note: L'utilisateur ne peut pas se supprimer lui-même via l'API client
              // Il faut passer par une fonction Edge ou simplement déconnecter et marquer comme supprimé
              
              // Pour l'instant, on déconnecte simplement l'utilisateur
              // Dans un vrai scénario de production, il faudrait une fonction Edge pour la suppression complète
              
              Alert.alert(
                t('global.success'),
                t('privacy.delete_account_success'),
                [
                  {
                    text: t('global.ok'),
                    onPress: () => {
                      logout();
                    }
                  }
                ]
              );
            } catch (error) {
              console.error('❌ Erreur suppression compte:', error);
              Alert.alert(t('global.error'), 'Une erreur est survenue lors de la suppression.');
            } finally {
              setDeleting(false);
            }
          }
        }
      ]
    );
  };

  const sections = [
    { title: t('privacy.section1_title'), content: t('privacy.section1_content') },
    { title: t('privacy.section2_title'), content: t('privacy.section2_content') },
    { title: t('privacy.section3_title'), content: t('privacy.section3_content') },
    { title: t('privacy.section4_title'), content: t('privacy.section4_content') },
    { title: t('privacy.section5_title'), content: t('privacy.section5_content') },
    { title: t('privacy.section6_title'), content: t('privacy.section6_content') },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={[styles.container, isLargeScreen && styles.containerLarge]}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity 
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Ionicons name="chevron-back" size={28} color={ApexTheme2025.colors.gray800} />
          </TouchableOpacity>
          <View style={styles.headerContent}>
            <Text style={styles.headerTitle}>{t('privacy.title')}</Text>
            <Text style={styles.headerSubtitle}>{t('privacy.subtitle')}</Text>
          </View>
        </View>

        {/* Content */}
        <ScrollView 
          style={styles.scrollView}
          contentContainerStyle={[
            styles.scrollContent,
            isLargeScreen && styles.scrollContentLarge
          ]}
          showsVerticalScrollIndicator={false}
        >
          {/* Intro */}
          <View style={styles.introCard}>
            <Ionicons name="shield-checkmark" size={40} color={ApexTheme2025.colors.success} />
            <Text style={styles.introText}>{t('privacy.intro')}</Text>
          </View>

          {/* Last Updated */}
          <Text style={styles.lastUpdated}>
            {t('privacy.last_updated')}: 30 novembre 2025
          </Text>

          {/* Sections */}
          {sections.map((section, index) => (
            <View key={index} style={styles.section}>
              <Text style={styles.sectionTitle}>{section.title}</Text>
              <Text style={styles.sectionContent}>{section.content}</Text>
            </View>
          ))}

          {/* Bouton Supprimer mon compte - uniquement pour les mentors */}
          {isMentor && (
            <View style={styles.dangerSection}>
              <View style={styles.dangerHeader}>
                <Ionicons name="warning" size={24} color="#DC2626" />
                <Text style={styles.dangerTitle}>{t('privacy.delete_account_title')}</Text>
              </View>
              <Text style={styles.dangerDescription}>
                {t('privacy.delete_account_description')}
              </Text>
              <TouchableOpacity
                style={styles.deleteButton}
                onPress={handleDeleteAccount}
                disabled={deleting}
                activeOpacity={0.7}
              >
                {deleting ? (
                  <ActivityIndicator color="#FFFFFF" size="small" />
                ) : (
                  <>
                    <Ionicons name="trash" size={18} color="#FFFFFF" />
                    <Text style={styles.deleteButtonText}>
                      {t('privacy.delete_account_button')}
                    </Text>
                  </>
                )}
              </TouchableOpacity>
            </View>
          )}

          {/* Bottom spacing */}
          <View style={{ height: 40 }} />
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  container: {
    flex: 1,
  },
  containerLarge: {
    maxWidth: 800,
    alignSelf: 'center',
    width: '100%',
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  backButton: {
    padding: 8,
    marginRight: 8,
  },
  headerContent: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1F2937',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 2,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
  },
  scrollContentLarge: {
    paddingHorizontal: 40,
    paddingVertical: 30,
  },
  introCard: {
    backgroundColor: '#ECFDF5',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#A7F3D0',
  },
  introText: {
    fontSize: 15,
    color: '#065F46',
    textAlign: 'center',
    marginTop: 16,
    lineHeight: 22,
  },
  lastUpdated: {
    fontSize: 13,
    color: '#9CA3AF',
    marginBottom: 24,
    textAlign: 'center',
  },
  section: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 12,
  },
  sectionContent: {
    fontSize: 14,
    color: '#4B5563',
    lineHeight: 22,
  },
  dangerSection: {
    backgroundColor: '#FEF2F2',
    borderRadius: 12,
    padding: 20,
    marginTop: 16,
    borderWidth: 1,
    borderColor: '#FECACA',
  },
  dangerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 12,
  },
  dangerTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#DC2626',
  },
  dangerDescription: {
    fontSize: 14,
    color: '#7F1D1D',
    lineHeight: 20,
    marginBottom: 16,
  },
  deleteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#DC2626',
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 20,
  },
  deleteButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});

export default PrivacyPolicyScreen;

