// /screens/ExplorerSettingsScreen.tsx

import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, Alert, ActivityIndicator, Platform, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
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
  const { width, height } = useWindowDimensions();
  const isIPadLandscape = Platform.OS === 'ios' && width > 900 && width > height;
  const isIPadPortrait = Platform.OS === 'ios' && width >= 768 && height > width && !isIPadLandscape;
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

  // Rendu du contenu âge (utilisé dans les deux layouts)
  const renderAgeContent = () => (
    <>
      <Text style={[styles.ageLevelIntro, isIPadLandscape && { fontSize: 17, lineHeight: 26, fontFamily: 'PlusJakartaSans_400Regular' }]}>
        {t('settings.age_level_intro') || 'Choisis ton niveau pour avoir des défis adaptés à toi :'}
      </Text>
      
      <View style={[styles.ageLevelGrid, isIPadLandscape && { gap: 16, marginBottom: 20 }]}>
        {AGE_LEVELS.map((level) => (
          <TouchableOpacity
            key={level.value}
            style={[
              styles.ageLevelCard,
              isIPadLandscape && { 
                padding: 24, 
                borderRadius: 20,
                minHeight: 160
              },
              ageLevel === level.value && styles.ageLevelCardSelected,
            ]}
            onPress={() => handleAgeLevelChange(level.value)}
            disabled={saving}
            activeOpacity={0.7}
          >
            {isIPadLandscape ? (
              <View style={{ 
                width: 56, 
                height: 56, 
                borderRadius: 28, 
                backgroundColor: ageLevel === level.value ? '#7C3AED' : '#E5E7EB',
                justifyContent: 'center',
                alignItems: 'center',
                marginBottom: 12
              }}>
                <Ionicons 
                  name={level.value === 'explorer' ? 'leaf' : level.value === 'challenger' ? 'flash' : 'rocket'} 
                  size={28} 
                  color={ageLevel === level.value ? '#FFFFFF' : '#6B7280'} 
                />
              </View>
            ) : (
              <Text style={styles.ageLevelEmoji}>{level.emoji}</Text>
            )}
            <Text style={[
              styles.ageLevelName,
              isIPadLandscape && { fontSize: 18, fontFamily: 'PlusJakartaSans_700Bold' },
              ageLevel === level.value && styles.ageLevelNameSelected,
            ]}>
              {t(level.nameKey)}
            </Text>
            <Text style={[
              styles.ageLevelAge,
              isIPadLandscape && { fontSize: 15, fontFamily: 'PlusJakartaSans_500Medium' },
              ageLevel === level.value && styles.ageLevelAgeSelected,
            ]}>
              {t(level.ageKey)}
            </Text>
            {ageLevel === level.value && (
              <View style={[
                isIPadLandscape ? {
                  position: 'absolute',
                  top: 12,
                  right: 12,
                  width: 28,
                  height: 28,
                  borderRadius: 14,
                  backgroundColor: '#7C3AED',
                  justifyContent: 'center',
                  alignItems: 'center'
                } : { position: 'absolute', top: 8, right: 8 }
              ]}>
                {isIPadLandscape ? (
                  <Ionicons name="checkmark" size={18} color="#FFFFFF" />
                ) : (
                  <Text style={styles.ageLevelCheck}>✓</Text>
                )}
              </View>
            )}
          </TouchableOpacity>
        ))}
      </View>

      <View style={[styles.ageLevelInfo, isIPadLandscape && { padding: 18, borderRadius: 16 }]}>
        <Text style={[styles.ageLevelInfoText, isIPadLandscape && { fontSize: 16, lineHeight: 24, fontFamily: 'PlusJakartaSans_500Medium' }]}>
          {ageLevel === 'explorer' && (t('age_level.explorer_desc') || 'Défis ludiques et guidés pour bien démarrer')}
          {ageLevel === 'challenger' && (t('age_level.challenger_desc') || 'Défis plus profonds pour développer ton autonomie')}
          {ageLevel === 'leader' && (t('age_level.leader_desc') || 'Défis ambitieux pour te préparer au monde adulte')}
        </Text>
      </View>
    </>
  );

  // Rendu du contenu Live Show
  const renderLiveShowContent = () => (
    <>
      <View style={[styles.settingRow, isIPadLandscape && { marginBottom: 20 }]}>
        <View style={styles.settingContent}>
          <Text style={[styles.settingLabel, isIPadLandscape && { fontSize: 20, fontFamily: 'PlusJakartaSans_700Bold' }]}>
            {t('settings.participate_in_live_show') || 'Participer au Live Show'}
          </Text>
          <Text style={[styles.settingDescription, isIPadLandscape && { fontSize: 16, lineHeight: 24, fontFamily: 'PlusJakartaSans_400Regular' }]}>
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
          style={isIPadLandscape ? { transform: [{ scaleX: 1.2 }, { scaleY: 1.2 }] } : undefined}
        />
      </View>

      {participateInLiveShow ? (
        <View style={[styles.infoBox, isIPadLandscape && { padding: 20, borderRadius: 16 }]}>
          {isIPadLandscape ? (
            <View style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: '#E9D5FF', justifyContent: 'center', alignItems: 'center', marginRight: 16 }}>
              <Ionicons name="sparkles" size={24} color="#7C3AED" />
            </View>
          ) : (
            <Text style={styles.infoIcon}>✨</Text>
          )}
          <View style={styles.infoContent}>
            <Text style={[styles.infoTitle, isIPadLandscape && { fontSize: 18, fontFamily: 'PlusJakartaSans_700Bold' }]}>
              {t('settings.live_show_active_title') || 'Live Show activé !'}
            </Text>
            <Text style={[styles.infoText, isIPadLandscape && { fontSize: 16, lineHeight: 24, fontFamily: 'PlusJakartaSans_400Regular' }]}>
              {t('settings.live_show_active_text') || 
                'Tu verras un défi spécial chaque semaine avec un badge 🎬 et plus d\'XP !'}
            </Text>
          </View>
        </View>
      ) : (
        <View style={[styles.infoBox, styles.infoBoxWarning, isIPadLandscape && { padding: 20, borderRadius: 16 }]}>
          {isIPadLandscape ? (
            <View style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: '#FEF3C7', justifyContent: 'center', alignItems: 'center', marginRight: 16 }}>
              <Ionicons name="moon" size={24} color="#D97706" />
            </View>
          ) : (
            <Text style={styles.infoIcon}>💤</Text>
          )}
          <View style={styles.infoContent}>
            <Text style={[styles.infoTitle, { color: '#92400E' }, isIPadLandscape && { fontSize: 18, fontFamily: 'PlusJakartaSans_700Bold' }]}>
              {t('settings.live_show_inactive_title') || 'Live Show désactivé'}
            </Text>
            <Text style={[styles.infoText, { color: '#B45309' }, isIPadLandscape && { fontSize: 16, lineHeight: 24, fontFamily: 'PlusJakartaSans_400Regular' }]}>
              {t('settings.live_show_inactive_text') || 
                'Tu recevras uniquement les défis normaux. Tu peux réactiver à tout moment !'}
            </Text>
          </View>
        </View>
      )}
    </>
  );

  // LAYOUT iPad (PAYSAGE + PORTRAIT)
  const isIPad = isIPadLandscape || isIPadPortrait;
  if (isIPad) {
    return (
      <SafeAreaView style={[styles.safeArea, { backgroundColor: '#F8FAFC' }]}>
        <ScrollView 
          style={{ flex: 1 }} 
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ minHeight: height - 100 }}
        >
          {/* Header pleine largeur */}
          <LinearGradient
            colors={['#7C3AED', '#6D28D9', '#5B21B6']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{ 
              paddingVertical: 28, 
              paddingHorizontal: 48,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <View style={{ 
                width: 64, 
                height: 64, 
                borderRadius: 20, 
                backgroundColor: 'rgba(255,255,255,0.15)', 
                justifyContent: 'center', 
                alignItems: 'center', 
                marginRight: 20,
                borderWidth: 2,
                borderColor: 'rgba(255,255,255,0.2)'
              }}>
                <Ionicons name="settings" size={34} color="#FFFFFF" />
              </View>
              <View>
                <Text style={{ fontSize: 34, fontFamily: 'PlusJakartaSans_800ExtraBold', color: '#FFFFFF', letterSpacing: -0.5 }}>
                  {t('settings.title') || 'Mes Paramètres'}
                </Text>
                <Text style={{ fontSize: 18, fontFamily: 'PlusJakartaSans_500Medium', color: 'rgba(255,255,255,0.8)', marginTop: 4 }}>
                  {t('settings.subtitle') || 'Personnalise ton expérience'}
                </Text>
              </View>
            </View>
            
            {/* Badge décoratif */}
            <View style={{ 
              backgroundColor: 'rgba(255,255,255,0.15)', 
              paddingHorizontal: 20, 
              paddingVertical: 10, 
              borderRadius: 30,
              flexDirection: 'row',
              alignItems: 'center'
            }}>
              <Ionicons name="person" size={20} color="#FFFFFF" />
              <Text style={{ fontSize: 16, fontFamily: 'PlusJakartaSans_600SemiBold', color: '#FFFFFF', marginLeft: 8 }}>
                Explorer
              </Text>
            </View>
          </LinearGradient>

          {/* Contenu - Carte unique avec 2 sections */}
          <View style={{ 
            flex: 1,
            padding: 40,
            paddingTop: 32
          }}>
            <View style={{ 
              backgroundColor: '#FFFFFF',
              borderRadius: 32,
              padding: 0,
              shadowColor: '#7C3AED',
              shadowOffset: { width: 0, height: 12 },
              shadowOpacity: 0.08,
              shadowRadius: 32,
              elevation: 8,
              overflow: 'hidden'
            }}>
              {/* Contenu 2 colonnes (paysage) ou 1 colonne (portrait) */}
              <View style={{ flexDirection: isIPadLandscape ? 'row' : 'column' }}>
                
                {/* Section Âge */}
                <View style={{ 
                  flex: isIPadLandscape ? 1 : undefined, 
                  padding: 36,
                  borderRightWidth: isIPadLandscape ? 1 : 0,
                  borderRightColor: '#F1F5F9',
                  borderBottomWidth: isIPadPortrait ? 1 : 0,
                  borderBottomColor: '#F1F5F9'
                }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 28 }}>
                    <View style={{ 
                      width: 52, 
                      height: 52, 
                      borderRadius: 16, 
                      backgroundColor: '#FEF3C7', 
                      justifyContent: 'center', 
                      alignItems: 'center', 
                      marginRight: 16 
                    }}>
                      <Ionicons name="flag" size={26} color="#D97706" />
                    </View>
                    <Text style={{ fontSize: 26, fontFamily: 'PlusJakartaSans_700Bold', color: '#1F2937' }}>
                      {t('age_level.title') || 'Quel âge as-tu ?'}
                    </Text>
                  </View>
                  
                  {/* Grille des âges - version améliorée */}
                  <Text style={{ fontSize: 17, lineHeight: 26, fontFamily: 'PlusJakartaSans_400Regular', color: '#64748B', marginBottom: 24 }}>
                    {t('settings.age_level_intro') || 'Choisis ton niveau pour avoir des défis adaptés à toi :'}
                  </Text>
                  
                  <View style={{ flexDirection: 'row', gap: 16, marginBottom: 24 }}>
                    {AGE_LEVELS.map((level) => (
                      <TouchableOpacity
                        key={level.value}
                        style={[
                          {
                            flex: 1,
                            backgroundColor: ageLevel === level.value ? '#F3E8FF' : '#F8FAFC',
                            borderRadius: 24,
                            padding: 24,
                            alignItems: 'center',
                            borderWidth: 3,
                            borderColor: ageLevel === level.value ? '#7C3AED' : '#E2E8F0',
                            minHeight: 180,
                            justifyContent: 'center'
                          }
                        ]}
                        onPress={() => handleAgeLevelChange(level.value)}
                        disabled={saving}
                        activeOpacity={0.7}
                      >
                        <View style={{ 
                          width: 72, 
                          height: 72, 
                          borderRadius: 36, 
                          backgroundColor: ageLevel === level.value ? '#7C3AED' : '#E2E8F0',
                          justifyContent: 'center',
                          alignItems: 'center',
                          marginBottom: 16
                        }}>
                          <Ionicons 
                            name={level.value === 'explorer' ? 'leaf' : level.value === 'challenger' ? 'flash' : 'rocket'} 
                            size={36} 
                            color={ageLevel === level.value ? '#FFFFFF' : '#64748B'} 
                          />
                        </View>
                        <Text style={{ 
                          fontSize: 20, 
                          fontFamily: 'PlusJakartaSans_700Bold',
                          color: ageLevel === level.value ? '#5B21B6' : '#374151',
                          marginBottom: 6
                        }}>
                          {t(level.nameKey)}
                        </Text>
                        <Text style={{ 
                          fontSize: 15, 
                          fontFamily: 'PlusJakartaSans_500Medium',
                          color: ageLevel === level.value ? '#7C3AED' : '#94A3B8'
                        }}>
                          {t(level.ageKey)}
                        </Text>
                        {ageLevel === level.value && (
                          <View style={{
                            position: 'absolute',
                            top: 14,
                            right: 14,
                            width: 32,
                            height: 32,
                            borderRadius: 16,
                            backgroundColor: '#7C3AED',
                            justifyContent: 'center',
                            alignItems: 'center'
                          }}>
                            <Ionicons name="checkmark" size={20} color="#FFFFFF" />
                          </View>
                        )}
                      </TouchableOpacity>
                    ))}
                  </View>

                  {/* Description du niveau */}
                  <View style={{ 
                    backgroundColor: '#F0FDF4', 
                    borderRadius: 16, 
                    padding: 20,
                    borderLeftWidth: 4,
                    borderLeftColor: '#10B981'
                  }}>
                    <Text style={{ fontSize: 17, lineHeight: 26, fontFamily: 'PlusJakartaSans_500Medium', color: '#166534', textAlign: 'center' }}>
                      {ageLevel === 'explorer' && (t('age_level.explorer_desc') || 'Défis ludiques et guidés pour bien démarrer')}
                      {ageLevel === 'challenger' && (t('age_level.challenger_desc') || 'Défis plus profonds pour développer ton autonomie')}
                      {ageLevel === 'leader' && (t('age_level.leader_desc') || 'Défis ambitieux pour te préparer au monde adulte')}
                    </Text>
                  </View>
                </View>

                {/* Section Live Show */}
                <View style={{ 
                  flex: isIPadLandscape ? 1 : undefined, 
                  padding: 36,
                  justifyContent: 'space-between'
                }}>
                  <View>
                    <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 28 }}>
                      <View style={{ 
                        width: 52, 
                        height: 52, 
                        borderRadius: 16, 
                        backgroundColor: '#F3E8FF', 
                        justifyContent: 'center', 
                        alignItems: 'center', 
                        marginRight: 16 
                      }}>
                        <Ionicons name="videocam" size={26} color="#7C3AED" />
                      </View>
                      <Text style={{ fontSize: 26, fontFamily: 'PlusJakartaSans_700Bold', color: '#1F2937' }}>
                        {t('settings.live_show_title') || 'Défis Live Show'}
                      </Text>
                    </View>
                    
                    {/* Toggle Live Show */}
                    <View style={{ 
                      backgroundColor: '#F8FAFC', 
                      borderRadius: 20, 
                      padding: 24,
                      marginBottom: 20
                    }}>
                      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                        <View style={{ flex: 1, marginRight: 20 }}>
                          <Text style={{ fontSize: 20, fontFamily: 'PlusJakartaSans_700Bold', color: '#1F2937', marginBottom: 8 }}>
                            {t('settings.participate_in_live_show') || 'Participer au Live Show'}
                          </Text>
                          <Text style={{ fontSize: 16, lineHeight: 24, fontFamily: 'PlusJakartaSans_400Regular', color: '#64748B' }}>
                            {t('settings.live_show_description') || 
                              'Chaque semaine, reçois un défi spécial Live Show avec des récompenses bonus !'}
                          </Text>
                        </View>
                        <Switch
                          value={participateInLiveShow}
                          onValueChange={handleToggleLiveShow}
                          disabled={saving}
                          trackColor={{ false: '#CBD5E1', true: '#A78BFA' }}
                          thumbColor={participateInLiveShow ? '#7C3AED' : '#F1F5F9'}
                          ios_backgroundColor="#CBD5E1"
                          style={{ transform: [{ scaleX: 1.3 }, { scaleY: 1.3 }] }}
                        />
                      </View>
                    </View>

                    {/* Status box */}
                    {participateInLiveShow ? (
                      <View style={{ 
                        flexDirection: 'row', 
                        backgroundColor: '#F3E8FF', 
                        borderRadius: 20, 
                        padding: 24,
                        borderWidth: 2,
                        borderColor: '#E9D5FF'
                      }}>
                        <View style={{ width: 52, height: 52, borderRadius: 26, backgroundColor: '#E9D5FF', justifyContent: 'center', alignItems: 'center', marginRight: 18 }}>
                          <Ionicons name="sparkles" size={28} color="#7C3AED" />
                        </View>
                        <View style={{ flex: 1 }}>
                          <Text style={{ fontSize: 19, fontFamily: 'PlusJakartaSans_700Bold', color: '#5B21B6', marginBottom: 6 }}>
                            {t('settings.live_show_active_title') || 'Live Show activé !'}
                          </Text>
                          <Text style={{ fontSize: 16, lineHeight: 24, fontFamily: 'PlusJakartaSans_400Regular', color: '#7C3AED' }}>
                            {t('settings.live_show_active_text') || 
                              'Tu verras un défi spécial chaque semaine avec un badge 🎬 et plus d\'XP !'}
                          </Text>
                        </View>
                      </View>
                    ) : (
                      <View style={{ 
                        flexDirection: 'row', 
                        backgroundColor: '#FEF3C7', 
                        borderRadius: 20, 
                        padding: 24,
                        borderWidth: 2,
                        borderColor: '#FDE68A'
                      }}>
                        <View style={{ width: 52, height: 52, borderRadius: 26, backgroundColor: '#FDE68A', justifyContent: 'center', alignItems: 'center', marginRight: 18 }}>
                          <Ionicons name="moon" size={28} color="#D97706" />
                        </View>
                        <View style={{ flex: 1 }}>
                          <Text style={{ fontSize: 19, fontFamily: 'PlusJakartaSans_700Bold', color: '#92400E', marginBottom: 6 }}>
                            {t('settings.live_show_inactive_title') || 'Live Show désactivé'}
                          </Text>
                          <Text style={{ fontSize: 16, lineHeight: 24, fontFamily: 'PlusJakartaSans_400Regular', color: '#B45309' }}>
                            {t('settings.live_show_inactive_text') || 
                              'Tu recevras uniquement les défis normaux. Tu peux réactiver à tout moment !'}
                          </Text>
                        </View>
                      </View>
                    )}
                  </View>

                  {/* Note importante - en bas */}
                  <View style={{ 
                    flexDirection: 'row', 
                    backgroundColor: '#EFF6FF', 
                    borderRadius: 16, 
                    padding: 20,
                    marginTop: 20,
                    borderLeftWidth: 4,
                    borderLeftColor: '#3B82F6'
                  }}>
                    <Ionicons name="information-circle" size={24} color="#3B82F6" style={{ marginRight: 14, marginTop: 2 }} />
                    <Text style={{ flex: 1, fontSize: 15, fontFamily: 'PlusJakartaSans_500Medium', color: '#1E40AF', lineHeight: 22 }}>
                      {t('settings.parent_priority_note') || 
                        'Si ton parent crée un défi prioritaire pour toi, il sera affiché même si tu as désactivé le Live Show.'}
                    </Text>
                  </View>

                  {/* Lien Politique de Confidentialité - iPad */}
                  <TouchableOpacity
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'center',
                      paddingVertical: 16,
                      marginTop: 24,
                      backgroundColor: '#F9FAFB',
                      borderRadius: 12,
                      borderWidth: 1,
                      borderColor: '#E5E7EB',
                    }}
                    onPress={() => navigation.navigate('PrivacyPolicy' as never)}
                    activeOpacity={0.7}
                  >
                    <Ionicons name="shield-checkmark" size={20} color="#6B7280" style={{ marginRight: 8 }} />
                    <Text style={{ fontSize: 15, fontFamily: 'PlusJakartaSans_600SemiBold', color: '#6B7280' }}>
                      {t('privacy.title') || 'Politique de Confidentialité'}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  // LAYOUT MOBILE (original)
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
            {renderAgeContent()}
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
            {renderLiveShowContent()}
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

        {/* Section RGPD / Confidentialité */}
        <TouchableOpacity
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            paddingVertical: 16,
            marginHorizontal: 20,
            marginBottom: 16,
            backgroundColor: '#F9FAFB',
            borderRadius: 12,
            borderWidth: 1,
            borderColor: '#E5E7EB',
          }}
          onPress={() => navigation.navigate('PrivacyPolicy' as never)}
          activeOpacity={0.7}
        >
          <Ionicons name="shield-checkmark" size={20} color="#6B7280" style={{ marginRight: 8 }} />
          <Text style={{ fontSize: 15, fontWeight: '600', color: '#6B7280' }}>
            {t('privacy.title') || 'Politique de Confidentialité'}
          </Text>
        </TouchableOpacity>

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

