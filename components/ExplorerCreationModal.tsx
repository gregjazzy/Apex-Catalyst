// /components/ExplorerCreationModal.tsx

import React, { useState } from 'react';
import { View, Text, Modal, StyleSheet, TextInput, Alert, Dimensions, Platform, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../hooks/useAuth';
import { createExplorerProfile, linkExistingExplorer } from '../services/dataService';

const { width } = Dimensions.get('window');
const isWeb = Platform.OS === 'web';
const MAX_WIDTH = 520; 

interface CreationModalProps {
  isVisible: boolean;
  onClose: (profileCreated?: boolean) => void;
  onProfileCreated: () => void;
}

export const ExplorerCreationModal: React.FC<CreationModalProps> = ({ isVisible, onClose, onProfileCreated }) => {
  const { t } = useTranslation();
  const { user } = useAuth();
  
  // Mode : 'create' ou 'link'
  const [mode, setMode] = useState<'create' | 'link'>('create');
  
  // États pour créer un nouveau
  const [explorerName, setExplorerName] = useState('');
  
  // États pour lier un existant
  const [linkName, setLinkName] = useState('');
  const [linkPin, setLinkPin] = useState('');
  
  const [loading, setLoading] = useState(false);

  const handleCreate = async () => {
    if (!explorerName || explorerName.length < 2) {
      Alert.alert(t('global.error'), t('mentor.error_name_length') || "Le nom doit contenir au moins 2 caractères.");
      return;
    }
    if (!user || user.role !== 'mentor') {
      Alert.alert(t('global.error'), "Seul un Mentor peut créer un Explorateur.");
      return;
    }

    setLoading(true);
    try {
      const newProfile = await createExplorerProfile(user.id, explorerName);
      
      Alert.alert(
        t('mentor.creation_success_title') || "Succès!",
        t('mentor.creation_success_message', { name: newProfile.name, pin: newProfile.pin_code }) || 
        `Le profil de ${newProfile.name} a été créé.\n\nCode PIN: ${newProfile.pin_code}\n\nNotez ce PIN pour la connexion !`
      );
      
      setExplorerName('');
      onProfileCreated();
      onClose(true);

    } catch (error) {
      console.error(error);
      Alert.alert(t('global.error'), t('mentor.creation_error') || "Échec de la création du profil.");
    } finally {
      setLoading(false);
    }
  };
  
  const handleLink = async () => {
    if (!linkName || linkName.length < 2) {
      Alert.alert(t('global.error'), "Veuillez entrer le nom de l'explorateur.");
      return;
    }
    if (!linkPin || linkPin.length !== 4) {
      Alert.alert(t('global.error'), "Le code PIN doit contenir 4 chiffres.");
      return;
    }
    if (!user || user.role !== 'mentor') {
      Alert.alert(t('global.error'), "Seul un Mentor peut lier un Explorateur.");
      return;
    }

    setLoading(true);
    try {
      const linkedProfile = await linkExistingExplorer(linkName, linkPin, user.id);
      
      if (!linkedProfile) {
        Alert.alert(
          t('global.error'),
          "Explorateur non trouvé, PIN incorrect, ou déjà lié à un autre mentor."
        );
        return;
      }
      
      Alert.alert(
        "Explorateur lié !",
        `${linkedProfile.name} est maintenant lié à votre compte.\n\nSa progression a été conservée !`
      );
      
      setLinkName('');
      setLinkPin('');
      onProfileCreated();
      onClose(true);

    } catch (error) {
      console.error(error);
      Alert.alert(t('global.error'), "Échec de la liaison de l'explorateur.");
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setExplorerName('');
    setLinkName('');
    setLinkPin('');
    onClose(false);
  };

  return (
    <Modal animationType="fade" transparent={true} visible={isVisible} onRequestClose={handleClose}>
      <View style={styles.modalOverlay}>
        <View style={styles.modalView}>
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.headerIcon}>
              <Ionicons name="person-add" size={28} color="#4F46E5" />
            </View>
            <Text style={styles.title}>Nouvel Explorateur</Text>
            <Text style={styles.subtitle}>
              {mode === 'create' 
                ? "Créez un profil pour votre enfant"
                : "Liez un explorateur existant"}
            </Text>
          </View>
          
          {/* Onglets */}
          <View style={styles.tabContainer}>
            <TouchableOpacity 
              style={[styles.tab, mode === 'create' && styles.tabActive]}
              onPress={() => setMode('create')}
              activeOpacity={0.7}
            >
              <Ionicons 
                name="add-circle" 
                size={20} 
                color={mode === 'create' ? '#4F46E5' : '#64748B'} 
              />
              <Text style={[styles.tabText, mode === 'create' && styles.tabTextActive]}>
                Créer nouveau
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.tab, mode === 'link' && styles.tabActive]}
              onPress={() => setMode('link')}
              activeOpacity={0.7}
            >
              <Ionicons 
                name="link" 
                size={20} 
                color={mode === 'link' ? '#4F46E5' : '#64748B'} 
              />
              <Text style={[styles.tabText, mode === 'link' && styles.tabTextActive]}>
                Lier existant
              </Text>
            </TouchableOpacity>
          </View>
          
          {/* Mode Création */}
          {mode === 'create' && (
            <View style={styles.formContainer}>
              <View style={styles.infoBox}>
                <Ionicons name="information-circle" size={20} color="#4F46E5" />
                <Text style={styles.infoText}>
                  Un code PIN sera généré automatiquement pour la connexion de l'enfant.
                </Text>
              </View>

              <Text style={styles.inputLabel}>Prénom de l'enfant</Text>
              <View style={styles.inputContainer}>
                <Ionicons name="person-outline" size={20} color="#94A3B8" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Ex: Lucas, Emma..."
                  value={explorerName}
                  onChangeText={setExplorerName}
                  placeholderTextColor="#CBD5E1"
                  editable={!loading}
                  autoCapitalize="words"
                />
              </View>
            </View>
          )}
          
          {/* Mode Liaison */}
          {mode === 'link' && (
            <View style={styles.formContainer}>
              <View style={[styles.infoBox, { backgroundColor: '#FEF3C7', borderColor: '#FDE68A' }]}>
                <Ionicons name="flash" size={20} color="#D97706" />
                <Text style={[styles.infoText, { color: '#92400E' }]}>
                  L'enfant doit vous donner son nom et code PIN affichés sur son écran.
                </Text>
              </View>

              <Text style={styles.inputLabel}>Nom de l'explorateur</Text>
              <View style={styles.inputContainer}>
                <Ionicons name="person-outline" size={20} color="#94A3B8" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Nom exact de l'enfant"
                  value={linkName}
                  onChangeText={setLinkName}
                  placeholderTextColor="#CBD5E1"
                  editable={!loading}
                  autoCapitalize="words"
                />
              </View>
              
              <Text style={styles.inputLabel}>Code PIN</Text>
              <View style={styles.inputContainer}>
                <Ionicons name="keypad-outline" size={20} color="#94A3B8" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="4 chiffres"
                  value={linkPin}
                  onChangeText={setLinkPin}
                  keyboardType="numeric"
                  maxLength={4}
                  placeholderTextColor="#CBD5E1"
                  editable={!loading}
                />
              </View>
            </View>
          )}
          
          {/* Boutons */}
          <View style={styles.buttonContainer}>
            <TouchableOpacity 
              style={styles.cancelButton}
              onPress={handleClose}
              disabled={loading}
              activeOpacity={0.7}
            >
              <Text style={styles.cancelButtonText}>Annuler</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[
                styles.submitButton, 
                mode === 'link' && styles.submitButtonLink,
                loading && styles.submitButtonDisabled
              ]}
              onPress={mode === 'create' ? handleCreate : handleLink}
              disabled={loading}
              activeOpacity={0.7}
            >
              {loading ? (
                <ActivityIndicator size="small" color="#FFFFFF" />
              ) : (
                <>
                  <Ionicons 
                    name={mode === 'create' ? 'checkmark-circle' : 'link'} 
                    size={20} 
                    color="#FFFFFF" 
                  />
                  <Text style={styles.submitButtonText}>
                    {mode === 'create' ? 'Créer le profil' : 'Lier'}
                  </Text>
                </>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    backgroundColor: 'rgba(15, 23, 42, 0.6)',
  },
  modalView: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 28,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.25,
    shadowRadius: 40,
    elevation: 20,
    width: isWeb ? Math.min(width * 0.9, MAX_WIDTH) : width * 0.92,
    maxWidth: MAX_WIDTH,
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
  },
  headerIcon: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: '#EEF2FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: { 
    fontSize: 24, 
    fontFamily: 'PlusJakartaSans_700Bold',
    color: '#1F2937', 
    textAlign: 'center',
    marginBottom: 6,
  },
  subtitle: { 
    fontSize: 15, 
    fontFamily: 'PlusJakartaSans_500Medium',
    color: '#64748B', 
    textAlign: 'center',
  },
  // Onglets
  tabContainer: {
    flexDirection: 'row',
    marginBottom: 24,
    borderRadius: 14,
    backgroundColor: '#F1F5F9',
    padding: 4,
    gap: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    gap: 8,
  },
  tabActive: {
    backgroundColor: '#FFFFFF',
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  tabText: {
    fontSize: 14,
    fontFamily: 'PlusJakartaSans_600SemiBold',
    color: '#64748B',
  },
  tabTextActive: {
    color: '#4F46E5',
  },
  // Formulaire
  formContainer: {
    marginBottom: 8,
  },
  infoBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#EEF2FF',
    borderRadius: 12,
    padding: 14,
    marginBottom: 20,
    gap: 10,
    borderWidth: 1,
    borderColor: '#E0E7FF',
  },
  infoText: {
    flex: 1,
    fontSize: 13,
    fontFamily: 'PlusJakartaSans_500Medium',
    color: '#4338CA',
    lineHeight: 18,
  },
  inputLabel: {
    fontSize: 13,
    fontFamily: 'PlusJakartaSans_600SemiBold',
    color: '#475569',
    marginBottom: 8,
    marginLeft: 4,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    marginBottom: 16,
    overflow: 'hidden',
  },
  inputIcon: {
    marginLeft: 14,
  },
  input: {
    flex: 1,
    height: 52,
    paddingHorizontal: 12,
    fontSize: 16,
    fontFamily: 'PlusJakartaSans_500Medium',
    color: '#1F2937',
  },
  // Boutons
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 14,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  cancelButtonText: {
    fontSize: 15,
    fontFamily: 'PlusJakartaSans_600SemiBold',
    color: '#64748B',
  },
  submitButton: {
    flex: 1.5,
    paddingVertical: 16,
    borderRadius: 14,
    backgroundColor: '#4F46E5',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    shadowColor: '#4F46E5',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  submitButtonLink: {
    backgroundColor: '#0EA5E9',
    shadowColor: '#0EA5E9',
  },
  submitButtonDisabled: {
    opacity: 0.7,
  },
  submitButtonText: {
    fontSize: 15,
    fontFamily: 'PlusJakartaSans_700Bold',
    color: '#FFFFFF',
  },
});
