// /components/ImageUploadButton.tsx
// Composant pour uploader une image pour un défi

import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  Alert,
  ActivityIndicator,
  Modal,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import {
  pickImage,
  takePhoto,
  uploadDefiImage,
  deleteDefiImage,
  analyzeImageWithAI,
  UploadedImage,
  ImageAnalysis,
} from '../services/imageUploadService';

interface ImageUploadButtonProps {
  userId: string;
  moduleId: string;
  defiId: string;
  defiContext: string; // Description du défi pour l'analyse IA
  existingImage?: UploadedImage | null;
  onImageUploaded?: (image: UploadedImage, analysis?: ImageAnalysis) => void;
  onImageDeleted?: () => void;
  disabled?: boolean;
}

const ImageUploadButton: React.FC<ImageUploadButtonProps> = ({
  userId,
  moduleId,
  defiId,
  defiContext,
  existingImage,
  onImageUploaded,
  onImageDeleted,
  disabled = false,
}) => {
  const { t } = useTranslation();
  const [uploading, setUploading] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [currentImage, setCurrentImage] = useState<UploadedImage | null>(existingImage || null);
  const [analysis, setAnalysis] = useState<ImageAnalysis | null>(null);
  const [showOptions, setShowOptions] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const handlePickImage = async (fromCamera: boolean) => {
    setShowOptions(false);
    
    try {
      const imageUri = fromCamera ? await takePhoto() : await pickImage();
      
      if (!imageUri) {
        // L'utilisateur a annulé ou la permission a été refusée
        // Pas besoin d'afficher une erreur, c'est un comportement normal
        console.log('Aucune image sélectionnée');
        return;
      }

      setUploading(true);

      // Upload l'image
      const uploadedImage = await uploadDefiImage(imageUri, userId, moduleId, defiId);
      setCurrentImage(uploadedImage);

      // Analyser avec l'IA
      setAnalyzing(true);
      const imageAnalysis = await analyzeImageWithAI(uploadedImage.url, defiContext);
      setAnalysis(imageAnalysis);
      setAnalyzing(false);

      // Callback
      onImageUploaded?.(uploadedImage, imageAnalysis);

    } catch (error: any) {
      console.error('Erreur upload:', error);
      Alert.alert(
        t('global.error') || 'Erreur',
        t('defi.upload_error') || 'Impossible d\'uploader l\'image. Vérifie ta connexion.'
      );
    } finally {
      setUploading(false);
      setAnalyzing(false);
    }
  };

  const handleDeleteImage = async () => {
    if (!currentImage) return;

    Alert.alert(
      t('defi.delete_image_title') || 'Supprimer l\'image',
      t('defi.delete_image_confirm') || 'Voulez-vous vraiment supprimer cette image ?',
      [
        { text: t('global.cancel') || 'Annuler', style: 'cancel' },
        {
          text: t('global.delete') || 'Supprimer',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteDefiImage(currentImage.path);
              setCurrentImage(null);
              setAnalysis(null);
              onImageDeleted?.();
            } catch (error) {
              console.error('Erreur suppression:', error);
            }
          },
        },
      ]
    );
  };

  // Si une image existe, afficher l'aperçu
  if (currentImage) {
    return (
      <View style={styles.container}>
        <View style={styles.imagePreviewContainer}>
          <TouchableOpacity onPress={() => setShowPreview(true)}>
            <Image source={{ uri: currentImage.url }} style={styles.thumbnail} />
          </TouchableOpacity>
          
          <View style={styles.imageInfo}>
            <Text style={styles.imageLabel}>
              {t('defi.image_attached') || 'Image jointe'} 📸
            </Text>
            {analysis && (
              <Text style={styles.analysisFeedback} numberOfLines={2}>
                {analysis.feedback}
              </Text>
            )}
            {analyzing && (
              <View style={styles.analyzingContainer}>
                <ActivityIndicator size="small" color="#6366F1" />
                <Text style={styles.analyzingText}>
                  {t('defi.analyzing_image') || 'Analyse en cours...'}
                </Text>
              </View>
            )}
          </View>

          {!disabled && (
            <TouchableOpacity onPress={handleDeleteImage} style={styles.deleteButton}>
              <Ionicons name="trash-outline" size={20} color="#EF4444" />
            </TouchableOpacity>
          )}
        </View>

        {/* Modal de prévisualisation */}
        <Modal visible={showPreview} transparent animationType="fade">
          <TouchableOpacity 
            style={styles.previewOverlay} 
            activeOpacity={1} 
            onPress={() => setShowPreview(false)}
          >
            <Image source={{ uri: currentImage.url }} style={styles.previewImage} />
            <TouchableOpacity 
              style={styles.closePreview}
              onPress={() => setShowPreview(false)}
            >
              <Ionicons name="close-circle" size={36} color="#FFFFFF" />
            </TouchableOpacity>
          </TouchableOpacity>
        </Modal>
      </View>
    );
  }

  // Bouton pour ajouter une image
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.uploadButton, disabled && styles.uploadButtonDisabled]}
        onPress={() => setShowOptions(true)}
        disabled={disabled || uploading}
      >
        {uploading ? (
          <ActivityIndicator size="small" color="#6366F1" />
        ) : (
          <>
            <Ionicons name="camera-outline" size={20} color="#6366F1" />
            <Text style={styles.uploadButtonText}>
              {t('defi.add_photo') || 'Ajouter une photo'}
            </Text>
          </>
        )}
      </TouchableOpacity>

      {/* Modal de choix source */}
      <Modal visible={showOptions} transparent animationType="fade">
        <View style={styles.optionsOverlay}>
          <TouchableOpacity 
            style={{ flex: 1 }} 
            activeOpacity={1} 
            onPress={() => setShowOptions(false)}
          />
          <View style={styles.optionsContainer} onStartShouldSetResponder={() => true}>
            <Text style={styles.optionsTitle}>
              {t('defi.choose_source') || 'Choisir une source'}
            </Text>
            
            <TouchableOpacity 
              style={styles.optionButton}
              onPress={() => {
                console.log('📷 Bouton caméra cliqué');
                handlePickImage(true);
              }}
            >
              <Ionicons name="camera" size={24} color="#6366F1" />
              <Text style={styles.optionText}>
                {t('defi.take_photo') || 'Prendre une photo'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.optionButton}
              onPress={() => {
                console.log('🖼️ Bouton galerie cliqué');
                handlePickImage(false);
              }}
            >
              <Ionicons name="images" size={24} color="#6366F1" />
              <Text style={styles.optionText}>
                {t('defi.choose_gallery') || 'Choisir dans la galerie'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.cancelButton}
              onPress={() => setShowOptions(false)}
            >
              <Text style={styles.cancelText}>
                {t('global.cancel') || 'Annuler'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 12,
  },
  uploadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#6366F1',
    borderStyle: 'dashed',
    backgroundColor: '#F5F3FF',
    gap: 8,
  },
  uploadButtonDisabled: {
    opacity: 0.5,
  },
  uploadButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6366F1',
  },
  imagePreviewContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#F0FDF4',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#10B981',
    gap: 12,
  },
  thumbnail: {
    width: 60,
    height: 60,
    borderRadius: 8,
    backgroundColor: '#E5E7EB',
  },
  imageInfo: {
    flex: 1,
  },
  imageLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#10B981',
  },
  analysisFeedback: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
    lineHeight: 16,
  },
  analyzingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
  },
  analyzingText: {
    fontSize: 12,
    color: '#6366F1',
    fontStyle: 'italic',
  },
  deleteButton: {
    padding: 8,
  },
  previewOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  previewImage: {
    width: '90%',
    height: '70%',
    resizeMode: 'contain',
  },
  closePreview: {
    position: 'absolute',
    top: 50,
    right: 20,
  },
  optionsOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  optionsContainer: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    paddingBottom: Platform.OS === 'ios' ? 40 : 20,
  },
  optionsTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
    textAlign: 'center',
    marginBottom: 20,
  },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#F5F3FF',
    marginBottom: 12,
    gap: 12,
  },
  optionText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  cancelButton: {
    padding: 16,
    alignItems: 'center',
  },
  cancelText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6B7280',
  },
});

export default ImageUploadButton;

