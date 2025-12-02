// /screens/AdminDashboardScreen.tsx
// 📊 Dashboard Admin - Analytics et statistiques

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
  Alert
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
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchAnalytics();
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
});

export default AdminDashboardScreen;

