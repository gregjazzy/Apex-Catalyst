// /services/imageUploadService.ts
// Service pour l'upload et l'analyse d'images de défis

import { supabase } from '../config/supabase';
import * as ImagePicker from 'expo-image-picker';
import * as ImageManipulator from 'expo-image-manipulator';
import * as FileSystem from 'expo-file-system/legacy';
import { Platform } from 'react-native';

// Fonction pour décoder base64 en ArrayBuffer (compatible React Native)
const base64ToArrayBuffer = (base64: string): ArrayBuffer => {
  const binaryString = atob(base64);
  const bytes = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes.buffer;
};

const BUCKET_NAME = 'defi-images';
const MAX_IMAGE_SIZE = 1024; // Max 1024px de large/haut
const JPEG_QUALITY = 0.7; // Compression 70%

// Types
export interface UploadedImage {
  url: string;
  path: string;
  uploadedAt: string;
}

export interface ImageAnalysis {
  description: string;
  feedback: string;
  isRelevant: boolean;
}

/**
 * Demande les permissions et ouvre le sélecteur d'image
 */
export const pickImage = async (): Promise<string | null> => {
  try {
    // Demander la permission
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    
    if (status !== 'granted') {
      // Retourner null au lieu de throw pour éviter l'erreur
      console.log('Permission galerie refusée');
      return null;
    }

    // Ouvrir le sélecteur
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: false,
      quality: 0.8,
    });

    console.log('Résultat pickImage:', result.canceled ? 'annulé' : 'image sélectionnée');

    if (result.canceled || !result.assets || !result.assets[0]) {
      return null;
    }

    return result.assets[0].uri;
  } catch (error) {
    console.error('Erreur pickImage:', error);
    return null;
  }
};

/**
 * Prendre une photo avec la caméra
 */
export const takePhoto = async (): Promise<string | null> => {
  try {
    // Demander la permission
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    
    if (status !== 'granted') {
      // Retourner null au lieu de throw pour éviter l'erreur
      console.log('Permission caméra refusée');
      return null;
    }

    // Ouvrir la caméra
    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: false,
      quality: 0.8,
    });

    console.log('Résultat takePhoto:', result.canceled ? 'annulé' : 'photo prise');

    if (result.canceled || !result.assets || !result.assets[0]) {
      return null;
    }

    return result.assets[0].uri;
  } catch (error) {
    console.error('Erreur takePhoto:', error);
    return null;
  }
};

/**
 * Compresse et redimensionne l'image
 */
const compressImage = async (uri: string): Promise<string> => {
  const manipulatedImage = await ImageManipulator.manipulateAsync(
    uri,
    [{ resize: { width: MAX_IMAGE_SIZE } }],
    { compress: JPEG_QUALITY, format: ImageManipulator.SaveFormat.JPEG }
  );
  
  return manipulatedImage.uri;
};

/**
 * Upload une image vers Supabase Storage
 */
export const uploadDefiImage = async (
  imageUri: string,
  userId: string,
  moduleId: string,
  defiId: string
): Promise<UploadedImage> => {
  try {
    // 1. Compresser l'image
    const compressedUri = await compressImage(imageUri);
    
    // 2. Lire le fichier en base64 (compatible React Native)
    const base64 = await FileSystem.readAsStringAsync(compressedUri, {
      encoding: FileSystem.EncodingType.Base64,
    });
    
    // 3. Générer un nom de fichier unique
    const timestamp = Date.now();
    const fileName = `${userId}/${moduleId}/${defiId}/${timestamp}.jpg`;
    
    // 4. Upload vers Supabase (avec base64 décodé en ArrayBuffer)
    const arrayBuffer = base64ToArrayBuffer(base64);
    const { data, error } = await supabase.storage
      .from(BUCKET_NAME)
      .upload(fileName, arrayBuffer, {
        contentType: 'image/jpeg',
        upsert: true, // Remplace si existe déjà
      });

    if (error) {
      console.error('Erreur upload Supabase:', error);
      throw new Error('Erreur lors de l\'upload de l\'image');
    }

    // 5. Récupérer l'URL publique
    const { data: urlData } = supabase.storage
      .from(BUCKET_NAME)
      .getPublicUrl(fileName);

    return {
      url: urlData.publicUrl,
      path: fileName,
      uploadedAt: new Date().toISOString(),
    };
  } catch (error) {
    console.error('Erreur uploadDefiImage:', error);
    throw error;
  }
};

/**
 * Supprime une image de Supabase Storage
 */
export const deleteDefiImage = async (path: string): Promise<void> => {
  const { error } = await supabase.storage
    .from(BUCKET_NAME)
    .remove([path]);

  if (error) {
    console.error('Erreur suppression image:', error);
    throw new Error('Erreur lors de la suppression de l\'image');
  }
};

/**
 * Récupère l'image existante pour un défi
 */
export const getDefiImage = async (
  userId: string,
  moduleId: string,
  defiId: string
): Promise<UploadedImage | null> => {
  try {
    const folderPath = `${userId}/${moduleId}/${defiId}`;
    
    const { data, error } = await supabase.storage
      .from(BUCKET_NAME)
      .list(folderPath, {
        limit: 1,
        sortBy: { column: 'created_at', order: 'desc' },
      });

    if (error || !data || data.length === 0) {
      return null;
    }

    const fileName = data[0].name;
    const fullPath = `${folderPath}/${fileName}`;
    
    const { data: urlData } = supabase.storage
      .from(BUCKET_NAME)
      .getPublicUrl(fullPath);

    return {
      url: urlData.publicUrl,
      path: fullPath,
      uploadedAt: data[0].created_at || new Date().toISOString(),
    };
  } catch (error) {
    console.error('Erreur getDefiImage:', error);
    return null;
  }
};

/**
 * Analyse une image avec Gemini Flash via le proxy Netlify
 * (même méthode sécurisée que pour les autres appels IA)
 */
export const analyzeImageWithAI = async (
  imageUrl: string,
  defiContext: string
): Promise<ImageAnalysis> => {
  try {
    console.log('🤖 Début analyse IA, téléchargement image...');
    
    // 1. Télécharger l'image depuis Supabase et la convertir en base64
    const imageResponse = await fetch(imageUrl);
    if (!imageResponse.ok) {
      throw new Error('Impossible de télécharger l\'image');
    }
    
    const imageBlob = await imageResponse.blob();
    
    // Convertir le blob en base64
    const base64Image = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        // Enlever le préfixe "data:image/jpeg;base64,"
        const base64 = result.split(',')[1];
        resolve(base64);
      };
      reader.onerror = reject;
      reader.readAsDataURL(imageBlob);
    });

    console.log('🤖 Image convertie en base64, appel proxy Netlify...');

    // 2. Appeler le proxy Netlify (même méthode que les autres appels IA)
    const response = await fetch(
      'https://apex-explorer.netlify.app/.netlify/functions/ai-feedback-proxy',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt: `Tu es un assistant pédagogique bienveillant pour enfants (10-18 ans). 
Analyse cette image soumise par un élève pour le défi suivant : "${defiContext}"

Donne un feedback encourageant et constructif en 2-3 phrases maximum.
Si l'image n'est pas pertinente par rapport au défi, indique-le gentiment.
Réponds en français.`,
          imageBase64: base64Image,
          imageMimeType: 'image/jpeg',
          model: 'gemini-2.0-flash'
        }),
      }
    );

    console.log('🤖 Réponse proxy reçue, status:', response.status);

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('❌ Erreur proxy Netlify:', response.status, errorData);
      throw new Error(`Erreur proxy: ${response.status}`);
    }

    const data = await response.json();
    const text = data.text || '';

    console.log('✅ Analyse IA réussie:', text.substring(0, 50) + '...');

    return {
      description: 'Image analysée par IA',
      feedback: text || 'Super travail ! Continue comme ça ! 🌟',
      isRelevant: true,
    };
  } catch (error) {
    console.error('❌ Erreur analyse IA:', error);
    // Fallback si l'IA ne répond pas
    return {
      description: 'Image reçue',
      feedback: 'Merci pour ton travail ! L\'image a bien été enregistrée. 📸',
      isRelevant: true,
    };
  }
};

/**
 * Nettoie les images de plus de 12 mois (à appeler périodiquement)
 */
export const cleanupOldImages = async (userId: string): Promise<number> => {
  try {
    const oneYearAgo = new Date();
    oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);
    
    // Lister tous les fichiers de l'utilisateur
    const { data, error } = await supabase.storage
      .from(BUCKET_NAME)
      .list(userId, {
        limit: 1000,
      });

    if (error || !data) {
      return 0;
    }

    // Filtrer les fichiers de plus d'un an
    const oldFiles = data.filter(file => {
      const createdAt = new Date(file.created_at || 0);
      return createdAt < oneYearAgo;
    });

    if (oldFiles.length === 0) {
      return 0;
    }

    // Supprimer les vieux fichiers
    const filesToDelete = oldFiles.map(f => `${userId}/${f.name}`);
    await supabase.storage.from(BUCKET_NAME).remove(filesToDelete);

    return oldFiles.length;
  } catch (error) {
    console.error('Erreur cleanup:', error);
    return 0;
  }
};

