// /screens/ExplorerSettingsScreen.tsx

import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, Alert, ActivityIndicator, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import { LinearGradient } from 'expo-linear-gradient';
import { supabase } from '../config/supabase';
import { useAuth } from '../hooks/useAuth';

type Props = NativeStackScreenProps<any, 'ExplorerSettings'>;

const ExplorerSettingsScreen: React.FC<Props> = ({ navigation }) => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [participateInLiveShow, setParticipateInLiveShow] = useState(true);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Charger la préférence actuelle
  useEffect(() => {
    loadPreference();
  }, [user]);

  const loadPreference = async () => {
    if (!user?.id) return;

    try {
      const { data, error } = await supabase
        .from('explorers')
        .select('participate_in_live_show')
        .eq('explorer_uuid', user.id)
        .single();

      if (error) {
        console.error('❌ Erreur chargement préférence:', error);
      } else if (data) {
        setParticipateInLiveShow(data.participate_in_live_show ?? true);
      }
    } catch (error) {
      console.error('❌ Erreur:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleLiveShow = async (value: boolean) => {
    if (!user?.id) return;

    setSaving(true);
    try {
      const { error } = await supabase
        .from('explorers')
        .update({ participate_in_live_show: value })
        .eq('explorer_uuid', user.id);

      if (error) {
        console.error('❌ Erreur sauvegarde:', error);
        Alert.alert(
          t('global.error') || 'Erreur',
          t('settings.save_error') || 'Impossible de sauvegarder vos préférences'
        );
        return;
      }

      setParticipateInLiveShow(value);
      
      Alert.alert(
        t('global.success') || 'Succès',
        value
          ? t('settings.live_show_enabled') || 'Vous recevrez les défis Live Show !'
          : t('settings.live_show_disabled') || 'Vous ne verrez plus les défis Live Show'
      );
    } catch (error) {
      console.error('❌ Erreur:', error);
      Alert.alert(
        t('global.error') || 'Erreur',
        t('settings.save_error') || 'Impossible de sauvegarder vos préférences'
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#7C3AED" />
          <Text style={styles.loadingText}>
            {t('global.loading') || 'Chargement...'}
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={Platform.OS === 'web' ? styles.webContainer : { flex: 1 }}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header avec gradient */}
        <LinearGradient
          colors={['#7C3AED', '#5B21B6']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.headerGradient}
        >
          <Text style={styles.headerIcon}>⚙️</Text>
          <Text style={styles.title}>
            {t('settings.title') || 'Mes Paramètres'}
          </Text>
          <Text style={styles.subtitle}>
            {t('settings.subtitle') || 'Personnalise ton expérience'}
          </Text>
        </LinearGradient>

        {/* Section Live Show */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionIcon}>🎬</Text>
            <Text style={styles.sectionTitle}>
              {t('settings.live_show_title') || 'Défis Live Show'}
            </Text>
          </View>

          <View style={styles.card}>
            <View style={styles.settingRow}>
              <View style={styles.settingContent}>
                <Text style={styles.settingLabel}>
                  {t('settings.participate_in_live_show') || 'Participer au Live Show'}
                </Text>
                <Text style={styles.settingDescription}>
                  {t('settings.live_show_description') || 
                    'Chaque semaine, reçois un défi spécial Live Show avec des récompenses bonus !'}
                </Text>
              </View>
              <Switch
                value={participateInLiveShow}
                onValueChange={handleToggleLiveShow}
                disabled={saving}
                trackColor={{ false: '#D1D5DB', true: '#A78BFA' }}
                thumbColor={participateInLiveShow ? '#7C3AED' : '#F3F4F6'}
                ios_backgroundColor="#D1D5DB"
              />
            </View>

            {/* Info box */}
            {participateInLiveShow ? (
              <View style={styles.infoBox}>
                <Text style={styles.infoIcon}>✨</Text>
                <View style={styles.infoContent}>
                  <Text style={styles.infoTitle}>
                    {t('settings.live_show_active_title') || 'Live Show activé !'}
                  </Text>
                  <Text style={styles.infoText}>
                    {t('settings.live_show_active_text') || 
                      'Tu verras un défi spécial chaque semaine avec un badge 🎬 et plus d\'XP !'}
                  </Text>
                </View>
              </View>
            ) : (
              <View style={[styles.infoBox, styles.infoBoxWarning]}>
                <Text style={styles.infoIcon}>💤</Text>
                <View style={styles.infoContent}>
                  <Text style={styles.infoTitle}>
                    {t('settings.live_show_inactive_title') || 'Live Show désactivé'}
                  </Text>
                  <Text style={styles.infoText}>
                    {t('settings.live_show_inactive_text') || 
                      'Tu recevras uniquement les défis normaux. Tu peux réactiver à tout moment !'}
                  </Text>
                </View>
              </View>
            )}
          </View>
        </View>

        {/* Note importante */}
        <View style={styles.noteCard}>
          <Text style={styles.noteIcon}>📌</Text>
          <Text style={styles.noteText}>
            {t('settings.parent_priority_note') || 
              'Si ton parent crée un défi prioritaire pour toi, il sera affiché même si tu as désactivé le Live Show.'}
          </Text>
        </View>

        {/* Bouton retour */}
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}
        >
          <Text style={styles.backButtonText}>
            {t('global.back') || 'Retour'}
          </Text>
        </TouchableOpacity>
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
  webContainer: {
    flex: 1,
    width: '100%',
    maxWidth: 800,
    alignSelf: 'center',
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 15,
  },
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#6B7280',
  },
  headerGradient: {
    paddingTop: 40,
    paddingBottom: 30,
    paddingHorizontal: 24,
    alignItems: 'center',
    marginBottom: 24,
  },
  headerIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#E9D5FF',
    textAlign: 'center',
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionIcon: {
    fontSize: 24,
    marginRight: 10,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  settingContent: {
    flex: 1,
    marginRight: 16,
  },
  settingLabel: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 6,
  },
  settingDescription: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
  },
  infoBox: {
    flexDirection: 'row',
    backgroundColor: '#F3E8FF',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E9D5FF',
  },
  infoBoxWarning: {
    backgroundColor: '#FEF3C7',
    borderColor: '#FDE68A',
  },
  infoIcon: {
    fontSize: 24,
    marginRight: 12,
    marginTop: 2,
  },
  infoContent: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#5B21B6',
    marginBottom: 4,
  },
  infoText: {
    fontSize: 14,
    color: '#7C3AED',
    lineHeight: 20,
  },
  noteCard: {
    flexDirection: 'row',
    backgroundColor: '#DBEAFE',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 20,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#BFDBFE',
  },
  noteIcon: {
    fontSize: 20,
    marginRight: 12,
    marginTop: 2,
  },
  noteText: {
    flex: 1,
    fontSize: 14,
    color: '#1E40AF',
    lineHeight: 20,
  },
  backButton: {
    backgroundColor: '#F3F4F6',
    borderRadius: 14,
    paddingVertical: 16,
    marginHorizontal: 20,
    marginBottom: 40,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  backButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#6B7280',
  },
});

export default ExplorerSettingsScreen;

