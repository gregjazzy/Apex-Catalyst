// /screens/AdminDashboardScreen.tsx
// 📊 Dashboard Admin - Analytics et statistiques + Gestion Défi Show

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
  useWindowDimensions,
  Platform,
  TextInput,
  Alert,
  Modal,
  Linking
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { supabase } from '../config/supabase';
import { useAuth } from '../hooks/useAuth';

// 🔐 Configuration Admin
const ADMIN_EMAIL = 'gregjazzy@gmail.com';
const ADMIN_PIN = '2803';

interface AnalyticsData {
  totalMentors: number;
  totalExplorers: number;
  newMentorsWeek: number;
  newExplorersWeek: number;
  newMentorsMonth: number;
  newExplorersMonth: number;
  premiumCount: number;
  trialCount: number;
  freeCount: number;
  challengesWeek: number;
  connections24h: number;
}

// 🎬 Interface pour les défis
interface ChallengeTemplate {
  id: string;
  titre: string;
  instruction: string;
  theme: string;
  language: string;
  is_priority: boolean;
  priority_start_date: string | null;
  priority_end_date: string | null;
  show_episode: string | null;
  video_url: string | null;
}

interface ActivePriorityChallenge {
  id: string;
  titre: string;
  show_episode: string | null;
  video_url: string | null;
  priority_start_date: string;
  priority_end_date: string;
}

const AdminDashboardScreen: React.FC<NativeStackScreenProps<any, 'AdminDashboard'>> = ({ navigation }) => {
  const { width } = useWindowDimensions();
  const isLargeScreen = width > 768;
  const { user } = useAuth();
  
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [error, setError] = useState<string | null>(null);
  
  // 🔐 Protection Admin
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);
  
  // 🎬 Défi Show
  const [showDefiModal, setShowDefiModal] = useState(false);
  const [challengeTemplates, setChallengeTemplates] = useState<ChallengeTemplate[]>([]);
  const [activePriority, setActivePriority] = useState<ActivePriorityChallenge | null>(null);
  const [selectedTemplate, setSelectedTemplate] = useState<ChallengeTemplate | null>(null);
  const [videoUrl, setVideoUrl] = useState('');
  const [episodeName, setEpisodeName] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [savingDefi, setSavingDefi] = useState(false);
  
  // Vérifier si l'utilisateur est l'admin
  const isAdminEmail = user?.email === ADMIN_EMAIL;
  
  const handlePinSubmit = () => {
    if (pinInput === ADMIN_PIN) {
      setIsAuthorized(true);
      setPinError(false);
    } else {
      setPinError(true);
      setPinInput('');
    }
  };
  
  // 🎬 Charger les templates de défis et le défi prioritaire actif
  const fetchDefiShowData = async () => {
    try {
      // Charger tous les templates français
      const { data: templates, error: templatesError } = await supabase
        .from('daily_challenge_templates')
        .select('id, titre, instruction, theme, language, is_priority, priority_start_date, priority_end_date, show_episode, video_url')
        .eq('language', 'fr')
        .order('theme', { ascending: true });
      
      if (templatesError) throw templatesError;
      setChallengeTemplates(templates || []);
      
      // Trouver le défi prioritaire actif
      const active = templates?.find(t => 
        t.is_priority && 
        t.priority_start_date && 
        t.priority_end_date &&
        new Date() >= new Date(t.priority_start_date) &&
        new Date() <= new Date(t.priority_end_date)
      );
      
      if (active) {
        setActivePriority({
          id: active.id,
          titre: active.titre,
          show_episode: active.show_episode,
          video_url: active.video_url,
          priority_start_date: active.priority_start_date!,
          priority_end_date: active.priority_end_date!,
        });
      } else {
        setActivePriority(null);
      }
    } catch (err) {
      console.error('❌ Erreur chargement défis:', err);
    }
  };
  
  // 🎬 Activer un défi prioritaire
  const activatePriorityChallenge = async () => {
    if (!selectedTemplate) {
      Alert.alert('Erreur', 'Veuillez sélectionner un défi');
      return;
    }
    if (!startDate || !endDate) {
      Alert.alert('Erreur', 'Veuillez définir les dates de début et fin');
      return;
    }
    
    setSavingDefi(true);
    try {
      // Désactiver tous les défis prioritaires existants
      await supabase
        .from('daily_challenge_templates')
        .update({ is_priority: false })
        .eq('is_priority', true);
      
      // Activer le nouveau défi prioritaire
      const { error } = await supabase
        .from('daily_challenge_templates')
        .update({
          is_priority: true,
          priority_start_date: new Date(startDate).toISOString(),
          priority_end_date: new Date(endDate + 'T23:59:59').toISOString(),
          show_episode: episodeName || null,
          video_url: videoUrl || null,
          should_blink: true,
          blink_duration_seconds: 4,
        })
        .eq('id', selectedTemplate.id);
      
      if (error) throw error;
      
      Alert.alert('✅ Succès', `Défi "${selectedTemplate.titre}" activé pour le Défi Show !`);
      setShowDefiModal(false);
      resetDefiForm();
      fetchDefiShowData();
    } catch (err) {
      console.error('❌ Erreur activation défi:', err);
      Alert.alert('Erreur', 'Impossible d\'activer le défi prioritaire');
    } finally {
      setSavingDefi(false);
    }
  };
  
  // 🎬 Désactiver le défi prioritaire actif
  const deactivatePriorityChallenge = async () => {
    Alert.alert(
      'Désactiver le Défi Show',
      'Voulez-vous vraiment désactiver le défi prioritaire actuel ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Désactiver',
          style: 'destructive',
          onPress: async () => {
            try {
              await supabase
                .from('daily_challenge_templates')
                .update({ is_priority: false })
                .eq('is_priority', true);
              
              Alert.alert('✅', 'Défi Show désactivé');
              setActivePriority(null);
              fetchDefiShowData();
            } catch (err) {
              console.error('❌ Erreur désactivation:', err);
            }
          }
        }
      ]
    );
  };
  
  // Réinitialiser le formulaire
  const resetDefiForm = () => {
    setSelectedTemplate(null);
    setVideoUrl('');
    setEpisodeName('');
    setStartDate('');
    setEndDate('');
  };
  
  // Obtenir le prochain dimanche
  const getNextSunday = () => {
    const today = new Date();
    const dayOfWeek = today.getDay();
    const daysUntilSunday = dayOfWeek === 0 ? 0 : 7 - dayOfWeek;
    const nextSunday = new Date(today);
    nextSunday.setDate(today.getDate() + daysUntilSunday);
    return nextSunday.toISOString().split('T')[0];
  };
  
  // Obtenir le samedi suivant
  const getNextSaturday = (fromDate: string) => {
    const date = new Date(fromDate);
    date.setDate(date.getDate() + 6);
    return date.toISOString().split('T')[0];
  };

  const fetchAnalytics = async () => {
    try {
      // Total mentors
      const { count: totalMentors } = await supabase
        .from('explorers')
        .select('mentor_id', { count: 'exact', head: true });

      // En fait, on compte les users distincts
      const { data: mentorsData } = await supabase
        .rpc('get_mentor_count');
      
      // Total explorateurs
      const { count: totalExplorers } = await supabase
        .from('explorers')
        .select('*', { count: 'exact', head: true });

      // Nouveaux explorateurs cette semaine
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      const { count: newExplorersWeek } = await supabase
        .from('explorers')
        .select('*', { count: 'exact', head: true })
        .gte('created_at', weekAgo.toISOString());

      // Nouveaux ce mois
      const monthAgo = new Date();
      monthAgo.setDate(monthAgo.getDate() - 30);
      const { count: newExplorersMonth } = await supabase
        .from('explorers')
        .select('*', { count: 'exact', head: true })
        .gte('created_at', monthAgo.toISOString());

      // Abonnements
      const { count: premiumCount } = await supabase
        .from('explorers')
        .select('*', { count: 'exact', head: true })
        .eq('subscription_status', 'premium');

      const { count: trialCount } = await supabase
        .from('explorers')
        .select('*', { count: 'exact', head: true })
        .eq('subscription_status', 'trial');

      // Défis complétés cette semaine
      const { count: challengesWeek } = await supabase
        .from('explorer_progress')
        .select('*', { count: 'exact', head: true })
        .gte('completed_at', weekAgo.toISOString());

      setData({
        totalMentors: mentorsData || 0,
        totalExplorers: totalExplorers || 0,
        newMentorsWeek: 0, // À calculer via auth.users (nécessite fonction RPC)
        newExplorersWeek: newExplorersWeek || 0,
        newMentorsMonth: 0,
        newExplorersMonth: newExplorersMonth || 0,
        premiumCount: premiumCount || 0,
        trialCount: trialCount || 0,
        freeCount: (totalExplorers || 0) - (premiumCount || 0) - (trialCount || 0),
        challengesWeek: challengesWeek || 0,
        connections24h: 0, // Nécessite accès à auth.users
      });
      
      setError(null);
    } catch (err) {
      console.error('❌ Erreur analytics:', err);
      setError('Erreur lors du chargement des statistiques');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
    fetchDefiShowData();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchAnalytics();
    fetchDefiShowData();
  };

  const StatCard = ({ 
    title, 
    value, 
    icon, 
    color, 
    subtitle 
  }: { 
    title: string; 
    value: number; 
    icon: string; 
    color: string;
    subtitle?: string;
  }) => (
    <View style={[styles.statCard, { borderLeftColor: color }]}>
      <View style={[styles.statIcon, { backgroundColor: color + '20' }]}>
        <Ionicons name={icon as any} size={24} color={color} />
      </View>
      <View style={styles.statContent}>
        <Text style={styles.statValue}>{value}</Text>
        <Text style={styles.statTitle}>{title}</Text>
        {subtitle && <Text style={styles.statSubtitle}>{subtitle}</Text>}
      </View>
    </View>
  );

  // 🔐 Écran de refus si pas le bon email
  if (!isAdminEmail) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.accessDeniedContainer}>
          <Ionicons name="lock-closed" size={64} color="#DC2626" />
          <Text style={styles.accessDeniedTitle}>Accès refusé</Text>
          <Text style={styles.accessDeniedText}>
            Cette page est réservée à l'administrateur.
          </Text>
          <TouchableOpacity 
            style={styles.backButtonLarge}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backButtonText}>Retour</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  // 🔐 Écran de saisie du PIN
  if (!isAuthorized) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.pinContainer}>
          <Ionicons name="shield-checkmark" size={64} color="#6366F1" />
          <Text style={styles.pinTitle}>Dashboard Admin</Text>
          <Text style={styles.pinSubtitle}>Entrez le code PIN pour accéder</Text>
          
          <TextInput
            style={[styles.pinInput, pinError && styles.pinInputError]}
            value={pinInput}
            onChangeText={setPinInput}
            placeholder="••••"
            placeholderTextColor="#9CA3AF"
            keyboardType="number-pad"
            maxLength={4}
            secureTextEntry
            autoFocus
          />
          
          {pinError && (
            <Text style={styles.pinErrorText}>Code incorrect</Text>
          )}
          
          <TouchableOpacity 
            style={styles.pinButton}
            onPress={handlePinSubmit}
          >
            <Text style={styles.pinButtonText}>Valider</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.pinCancelButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.pinCancelText}>Annuler</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#6366F1" />
          <Text style={styles.loadingText}>Chargement des statistiques...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="chevron-back" size={28} color="#1F2937" />
        </TouchableOpacity>
        <View>
          <Text style={styles.headerTitle}>📊 Dashboard Admin</Text>
          <Text style={styles.headerSubtitle}>Statistiques en temps réel</Text>
        </View>
        <TouchableOpacity onPress={onRefresh} style={styles.refreshButton}>
          <Ionicons name="refresh" size={24} color="#6366F1" />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          isLargeScreen && styles.scrollContentLarge
        ]}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {error ? (
          <View style={styles.errorCard}>
            <Ionicons name="warning" size={32} color="#DC2626" />
            <Text style={styles.errorText}>{error}</Text>
          </View>
        ) : data && (
          <>
            {/* Section Utilisateurs */}
            <Text style={styles.sectionTitle}>👥 Utilisateurs</Text>
            <View style={[styles.statsGrid, isLargeScreen && styles.statsGridLarge]}>
              <StatCard
                title="Explorateurs"
                value={data.totalExplorers}
                icon="people"
                color="#6366F1"
                subtitle="Total"
              />
              <StatCard
                title="Nouveaux (7j)"
                value={data.newExplorersWeek}
                icon="trending-up"
                color="#10B981"
                subtitle="Cette semaine"
              />
              <StatCard
                title="Nouveaux (30j)"
                value={data.newExplorersMonth}
                icon="calendar"
                color="#3B82F6"
                subtitle="Ce mois"
              />
            </View>

            {/* Section Abonnements */}
            <Text style={styles.sectionTitle}>💎 Abonnements</Text>
            <View style={[styles.statsGrid, isLargeScreen && styles.statsGridLarge]}>
              <StatCard
                title="Premium"
                value={data.premiumCount}
                icon="diamond"
                color="#8B5CF6"
                subtitle="Payants"
              />
              <StatCard
                title="Trial"
                value={data.trialCount}
                icon="time"
                color="#F59E0B"
                subtitle="En essai"
              />
              <StatCard
                title="Gratuit"
                value={data.freeCount}
                icon="gift"
                color="#6B7280"
                subtitle="Free"
              />
            </View>

            {/* Taux de conversion */}
            <View style={styles.conversionCard}>
              <Text style={styles.conversionTitle}>📈 Taux de conversion</Text>
              <Text style={styles.conversionValue}>
                {data.totalExplorers > 0 
                  ? ((data.premiumCount / data.totalExplorers) * 100).toFixed(1)
                  : 0}%
              </Text>
              <Text style={styles.conversionSubtitle}>
                {data.premiumCount} premium sur {data.totalExplorers} explorateurs
              </Text>
            </View>

            {/* Section Activité */}
            <Text style={styles.sectionTitle}>🎯 Activité</Text>
            <View style={[styles.statsGrid, isLargeScreen && styles.statsGridLarge]}>
              <StatCard
                title="Défis complétés"
                value={data.challengesWeek}
                icon="checkmark-circle"
                color="#10B981"
                subtitle="Cette semaine"
              />
            </View>

            {/* 🎬 Section Défi Show */}
            <Text style={styles.sectionTitle}>🎬 Défi Show (Hebdomadaire)</Text>
            
            {/* Défi actif */}
            {activePriority ? (
              <View style={styles.activeDefiCard}>
                <View style={styles.activeDefiHeader}>
                  <View style={styles.activeBadge}>
                    <Text style={styles.activeBadgeText}>🔴 EN COURS</Text>
                  </View>
                  <TouchableOpacity 
                    onPress={deactivatePriorityChallenge}
                    style={styles.deactivateButton}
                  >
                    <Ionicons name="close-circle" size={24} color="#DC2626" />
                  </TouchableOpacity>
                </View>
                
                <Text style={styles.activeDefiTitle}>{activePriority.titre}</Text>
                
                {activePriority.show_episode && (
                  <Text style={styles.activeDefiEpisode}>📺 {activePriority.show_episode}</Text>
                )}
                
                <Text style={styles.activeDefiDates}>
                  📅 {new Date(activePriority.priority_start_date).toLocaleDateString('fr-FR')} → {new Date(activePriority.priority_end_date).toLocaleDateString('fr-FR')}
                </Text>
                
                {activePriority.video_url && (
                  <TouchableOpacity 
                    style={styles.videoLinkButton}
                    onPress={() => Linking.openURL(activePriority.video_url!)}
                  >
                    <Ionicons name="play-circle" size={20} color="#FFFFFF" />
                    <Text style={styles.videoLinkText}>Voir la vidéo</Text>
                  </TouchableOpacity>
                )}
              </View>
            ) : (
              <View style={styles.noActiveDefiCard}>
                <Ionicons name="videocam-off" size={32} color="#9CA3AF" />
                <Text style={styles.noActiveDefiText}>Aucun Défi Show actif</Text>
              </View>
            )}
            
            {/* Bouton créer nouveau */}
            <TouchableOpacity 
              style={styles.createDefiButton}
              onPress={() => {
                setStartDate(getNextSunday());
                setEndDate(getNextSaturday(getNextSunday()));
                setShowDefiModal(true);
              }}
            >
              <Ionicons name="add-circle" size={24} color="#FFFFFF" />
              <Text style={styles.createDefiButtonText}>
                {activePriority ? 'Modifier / Remplacer' : 'Créer un Défi Show'}
              </Text>
            </TouchableOpacity>

            {/* Note */}
            <View style={styles.noteCard}>
              <Ionicons name="information-circle" size={20} color="#6366F1" />
              <Text style={styles.noteText}>
                Pour des statistiques plus détaillées, consultez le SQL Editor de Supabase.
              </Text>
            </View>
          </>
        )}
      </ScrollView>
      
      {/* 🎬 Modal création Défi Show */}
      <Modal
        visible={showDefiModal}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => { setShowDefiModal(false); resetDefiForm(); }}>
              <Ionicons name="close" size={28} color="#6B7280" />
            </TouchableOpacity>
            <Text style={styles.modalTitle}>🎬 Nouveau Défi Show</Text>
            <View style={{ width: 28 }} />
          </View>
          
          <ScrollView style={styles.modalContent}>
            {/* Sélection du défi */}
            <Text style={styles.modalLabel}>1. Choisir un défi</Text>
            <View style={styles.templateList}>
              {challengeTemplates.map((template) => (
                <TouchableOpacity
                  key={template.id}
                  style={[
                    styles.templateItem,
                    selectedTemplate?.id === template.id && styles.templateItemSelected
                  ]}
                  onPress={() => setSelectedTemplate(template)}
                >
                  <View style={styles.templateItemContent}>
                    <Text style={styles.templateTheme}>{template.theme}</Text>
                    <Text style={styles.templateTitle} numberOfLines={2}>{template.titre}</Text>
                  </View>
                  {selectedTemplate?.id === template.id && (
                    <Ionicons name="checkmark-circle" size={24} color="#10B981" />
                  )}
                </TouchableOpacity>
              ))}
            </View>
            
            {selectedTemplate && (
              <>
                {/* Nom de l'épisode */}
                <Text style={styles.modalLabel}>2. Nom de l'épisode (optionnel)</Text>
                <TextInput
                  style={styles.modalInput}
                  value={episodeName}
                  onChangeText={setEpisodeName}
                  placeholder="Ex: Episode 12 - Spécial Concentration"
                  placeholderTextColor="#9CA3AF"
                />
                
                {/* URL Vidéo */}
                <Text style={styles.modalLabel}>3. URL de la vidéo YouTube</Text>
                <TextInput
                  style={styles.modalInput}
                  value={videoUrl}
                  onChangeText={setVideoUrl}
                  placeholder="https://youtube.com/watch?v=..."
                  placeholderTextColor="#9CA3AF"
                  autoCapitalize="none"
                  keyboardType="url"
                />
                
                {/* Dates */}
                <Text style={styles.modalLabel}>4. Période d'activation</Text>
                <View style={styles.dateRow}>
                  <View style={styles.dateField}>
                    <Text style={styles.dateLabel}>Début (Dimanche)</Text>
                    <TextInput
                      style={styles.dateInput}
                      value={startDate}
                      onChangeText={(text) => {
                        setStartDate(text);
                        if (text.length === 10) {
                          setEndDate(getNextSaturday(text));
                        }
                      }}
                      placeholder="AAAA-MM-JJ"
                      placeholderTextColor="#9CA3AF"
                    />
                  </View>
                  <View style={styles.dateField}>
                    <Text style={styles.dateLabel}>Fin (Samedi)</Text>
                    <TextInput
                      style={styles.dateInput}
                      value={endDate}
                      onChangeText={setEndDate}
                      placeholder="AAAA-MM-JJ"
                      placeholderTextColor="#9CA3AF"
                    />
                  </View>
                </View>
                
                {/* Aperçu */}
                <View style={styles.previewCard}>
                  <Text style={styles.previewTitle}>📋 Aperçu</Text>
                  <Text style={styles.previewText}>
                    <Text style={{ fontWeight: '700' }}>Défi:</Text> {selectedTemplate.titre}
                  </Text>
                  {episodeName && (
                    <Text style={styles.previewText}>
                      <Text style={{ fontWeight: '700' }}>Épisode:</Text> {episodeName}
                    </Text>
                  )}
                  {videoUrl && (
                    <Text style={styles.previewText}>
                      <Text style={{ fontWeight: '700' }}>Vidéo:</Text> ✅ Configurée
                    </Text>
                  )}
                  <Text style={styles.previewText}>
                    <Text style={{ fontWeight: '700' }}>Période:</Text> {startDate} → {endDate}
                  </Text>
                </View>
              </>
            )}
          </ScrollView>
          
          {/* Bouton valider */}
          <View style={styles.modalFooter}>
            <TouchableOpacity
              style={[
                styles.validateButton,
                (!selectedTemplate || !startDate || !endDate) && styles.validateButtonDisabled
              ]}
              onPress={activatePriorityChallenge}
              disabled={!selectedTemplate || !startDate || !endDate || savingDefi}
            >
              {savingDefi ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <>
                  <Ionicons name="rocket" size={20} color="#FFFFFF" />
                  <Text style={styles.validateButtonText}>Activer le Défi Show</Text>
                </>
              )}
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
  },
  loadingText: {
    fontSize: 16,
    color: '#6B7280',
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
    marginRight: 12,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1F2937',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#6B7280',
  },
  refreshButton: {
    marginLeft: 'auto',
    padding: 8,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
  },
  scrollContentLarge: {
    maxWidth: 1000,
    alignSelf: 'center',
    width: '100%',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
    marginTop: 24,
    marginBottom: 16,
  },
  statsGrid: {
    gap: 12,
  },
  statsGridLarge: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  statCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
    flex: 1,
    minWidth: 150,
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  statContent: {
    flex: 1,
  },
  statValue: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1F2937',
  },
  statTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4B5563',
  },
  statSubtitle: {
    fontSize: 12,
    color: '#9CA3AF',
    marginTop: 2,
  },
  conversionCard: {
    backgroundColor: '#EEF2FF',
    borderRadius: 16,
    padding: 24,
    marginTop: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#C7D2FE',
  },
  conversionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4338CA',
    marginBottom: 8,
  },
  conversionValue: {
    fontSize: 48,
    fontWeight: '800',
    color: '#6366F1',
  },
  conversionSubtitle: {
    fontSize: 14,
    color: '#6366F1',
    marginTop: 8,
  },
  errorCard: {
    backgroundColor: '#FEF2F2',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    gap: 12,
  },
  errorText: {
    fontSize: 16,
    color: '#DC2626',
    textAlign: 'center',
  },
  noteCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EEF2FF',
    borderRadius: 10,
    padding: 14,
    marginTop: 24,
    gap: 10,
  },
  noteText: {
    flex: 1,
    fontSize: 13,
    color: '#4338CA',
    lineHeight: 18,
  },
  // 🔐 Styles Protection Admin
  accessDeniedContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
    gap: 16,
  },
  accessDeniedTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#DC2626',
    marginTop: 16,
  },
  accessDeniedText: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
  },
  backButtonLarge: {
    marginTop: 24,
    backgroundColor: '#F3F4F6',
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 12,
  },
  backButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
  },
  pinContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  pinTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1F2937',
    marginTop: 24,
  },
  pinSubtitle: {
    fontSize: 16,
    color: '#6B7280',
    marginTop: 8,
    marginBottom: 32,
  },
  pinInput: {
    width: 160,
    height: 60,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#E5E7EB',
    fontSize: 32,
    fontWeight: '700',
    textAlign: 'center',
    letterSpacing: 8,
    color: '#1F2937',
  },
  pinInputError: {
    borderColor: '#DC2626',
    backgroundColor: '#FEF2F2',
  },
  pinErrorText: {
    fontSize: 14,
    color: '#DC2626',
    marginTop: 12,
  },
  pinButton: {
    marginTop: 32,
    backgroundColor: '#6366F1',
    paddingVertical: 16,
    paddingHorizontal: 48,
    borderRadius: 14,
  },
  pinButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  pinCancelButton: {
    marginTop: 16,
    padding: 12,
  },
  pinCancelText: {
    fontSize: 16,
    color: '#6B7280',
  },
  // 🎬 Styles Défi Show
  activeDefiCard: {
    backgroundColor: '#FEF3C7',
    borderRadius: 16,
    padding: 20,
    borderWidth: 2,
    borderColor: '#F59E0B',
  },
  activeDefiHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  activeBadge: {
    backgroundColor: '#DC2626',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  activeBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  deactivateButton: {
    padding: 4,
  },
  activeDefiTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#92400E',
    marginBottom: 8,
  },
  activeDefiEpisode: {
    fontSize: 14,
    color: '#B45309',
    marginBottom: 4,
  },
  activeDefiDates: {
    fontSize: 13,
    color: '#92400E',
    marginBottom: 12,
  },
  videoLinkButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#DC2626',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
    alignSelf: 'flex-start',
    gap: 8,
  },
  videoLinkText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  noActiveDefiCard: {
    backgroundColor: '#F3F4F6',
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
    gap: 12,
  },
  noActiveDefiText: {
    fontSize: 16,
    color: '#6B7280',
  },
  createDefiButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#6366F1',
    paddingVertical: 16,
    borderRadius: 14,
    marginTop: 16,
    gap: 10,
  },
  createDefiButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  // Modal Défi Show
  modalContainer: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
  },
  modalContent: {
    flex: 1,
    padding: 20,
  },
  modalLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: '#374151',
    marginTop: 20,
    marginBottom: 12,
  },
  modalInput: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: '#1F2937',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  templateList: {
    gap: 10,
  },
  templateItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    borderWidth: 2,
    borderColor: '#E5E7EB',
  },
  templateItemSelected: {
    borderColor: '#10B981',
    backgroundColor: '#ECFDF5',
  },
  templateItemContent: {
    flex: 1,
  },
  templateTheme: {
    fontSize: 11,
    fontWeight: '600',
    color: '#6366F1',
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  templateTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
  },
  dateRow: {
    flexDirection: 'row',
    gap: 12,
  },
  dateField: {
    flex: 1,
  },
  dateLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 6,
  },
  dateInput: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: '#1F2937',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    textAlign: 'center',
  },
  previewCard: {
    backgroundColor: '#EEF2FF',
    borderRadius: 14,
    padding: 18,
    marginTop: 24,
    borderWidth: 1,
    borderColor: '#C7D2FE',
  },
  previewTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#4338CA',
    marginBottom: 12,
  },
  previewText: {
    fontSize: 14,
    color: '#4338CA',
    marginBottom: 6,
  },
  modalFooter: {
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  validateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#10B981',
    paddingVertical: 16,
    borderRadius: 14,
    gap: 10,
  },
  validateButtonDisabled: {
    backgroundColor: '#D1D5DB',
  },
  validateButtonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },
});

export default AdminDashboardScreen;

