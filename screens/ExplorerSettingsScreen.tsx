// /screens/ExplorerSettingsScreen.tsx

import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, Alert, ActivityIndicator, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import { LinearGradient } from 'expo-linear-gradient';
import { supabase } from '../config/supabase';
import { useAuth } from '../hooks/useAuth';
import { AgeLevel } from '../services/dataService';

type Props = NativeStackScreenProps<any, 'ExplorerSettings'>;

const AGE_LEVELS: { value: AgeLevel; nameKey: string; ageKey: string; emoji: string }[] = [
  { value: 'explorer', nameKey: 'age_level.explorer_name', ageKey: 'age_level.explorer_age', emoji: '🌱' },
  { value: 'challenger', nameKey: 'age_level.challenger_name', ageKey: 'age_level.challenger_age', emoji: '⚡' },
  { value: 'leader', nameKey: 'age_level.leader_name', ageKey: 'age_level.leader_age', emoji: '🚀' },
];

const ExplorerSettingsScreen: React.FC<Props> = ({ navigation }) => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [participateInLiveShow, setParticipateInLiveShow] = useState(true);
  const [ageLevel, setAgeLevel] = useState<AgeLevel>('explorer');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Charger les préférences actuelles
  useEffect(() => {
    loadPreferences();
  }, [user]);

  const loadPreferences = async () => {
    if (!user?.id) return;

    try {
      const { data, error } = await supabase
        .from('explorers')
        .select('participate_in_live_show, age_level')
        .eq('explorer_uuid', user.id)
        .single();

      if (error) {
        console.error('❌ Erreur chargement préférences:', error);
      } else if (data) {
        setParticipateInLiveShow(data.participate_in_live_show ?? true);
        setAgeLevel((data.age_level as AgeLevel) || 'explorer');
      }
    } catch (error) {
      console.error('❌ Erreur:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAgeLevelChange = async (newLevel: AgeLevel) => {
    if (!user?.id) return;

    setSaving(true);
    try {
      const { error } = await supabase
        .from('explorers')
        .update({ age_level: newLevel })
        .eq('explorer_uuid', user.id);

      if (error) {
        console.error('❌ Erreur sauvegarde niveau:', error);
        Alert.alert(
          t('global.error') || 'Erreur',
          t('settings.save_error') || 'Impossible de sauvegarder'
        );
        return;
      }

      setAgeLevel(newLevel);
      Alert.alert(
        t('global.success') || 'Succès',
        t('settings.age_level_saved') || 'Ton niveau a été mis à jour !'
      );
    } catch (error) {
      console.error('❌ Erreur:', error);
    } finally {
      setSaving(false);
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

        {/* Section Niveau d'âge */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionIcon}>🎯</Text>
            <Text style={styles.sectionTitle}>
              {t('age_level.title') || 'Quel âge as-tu ?'}
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.ageLevelIntro}>
              {t('settings.age_level_intro') || 'Choisis ton niveau pour avoir des défis adaptés à toi :'}
            </Text>
            
            <View style={styles.ageLevelGrid}>
              {AGE_LEVELS.map((level) => (
                <TouchableOpacity
                  key={level.value}
                  style={[
                    styles.ageLevelCard,
                    ageLevel === level.value && styles.ageLevelCardSelected,
                  ]}
                  onPress={() => handleAgeLevelChange(level.value)}
                  disabled={saving}
                  activeOpacity={0.7}
                >
                  <Text style={styles.ageLevelEmoji}>{level.emoji}</Text>
                  <Text style={[
                    styles.ageLevelName,
                    ageLevel === level.value && styles.ageLevelNameSelected,
                  ]}>
                    {t(level.nameKey)}
                  </Text>
                  <Text style={[
                    styles.ageLevelAge,
                    ageLevel === level.value && styles.ageLevelAgeSelected,
                  ]}>
                    {t(level.ageKey)}
                  </Text>
                  {ageLevel === level.value && (
                    <Text style={styles.ageLevelCheck}>✓</Text>
                  )}
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.ageLevelInfo}>
              <Text style={styles.ageLevelInfoText}>
                {ageLevel === 'explorer' && (t('age_level.explorer_desc') || 'Défis ludiques et guidés pour bien démarrer')}
                {ageLevel === 'challenger' && (t('age_level.challenger_desc') || 'Défis plus profonds pour développer ton autonomie')}
                {ageLevel === 'leader' && (t('age_level.leader_desc') || 'Défis ambitieux pour te préparer au monde adulte')}
              </Text>
            </View>
          </View>
        </View>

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
  // Styles pour la sélection de niveau d'âge
  ageLevelIntro: {
    fontSize: 15,
    color: '#6B7280',
    marginBottom: 16,
    lineHeight: 22,
  },
  ageLevelGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 16,
  },
  ageLevelCard: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E5E7EB',
    position: 'relative',
  },
  ageLevelCardSelected: {
    backgroundColor: '#F3E8FF',
    borderColor: '#7C3AED',
  },
  ageLevelEmoji: {
    fontSize: 32,
    marginBottom: 8,
  },
  ageLevelName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#374151',
    marginBottom: 4,
  },
  ageLevelNameSelected: {
    color: '#5B21B6',
  },
  ageLevelAge: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  ageLevelAgeSelected: {
    color: '#7C3AED',
  },
  ageLevelCheck: {
    position: 'absolute',
    top: 8,
    right: 8,
    fontSize: 14,
    color: '#7C3AED',
    fontWeight: '800',
  },
  ageLevelInfo: {
    backgroundColor: '#F0FDF4',
    borderRadius: 10,
    padding: 14,
    borderWidth: 1,
    borderColor: '#BBF7D0',
  },
  ageLevelInfoText: {
    fontSize: 14,
    color: '#166534',
    textAlign: 'center',
    lineHeight: 20,
  },
});

export default ExplorerSettingsScreen;

