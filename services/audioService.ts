// services/audioService.ts - Service de gestion des URLs audio

const SUPABASE_STORAGE_URL = 'https://wbnhtuktxccnxqqonryg.supabase.co/storage/v1/object/public/Apex-audio';

export interface AudioMetadata {
  moduleId?: string;
  defiId?: string;
  contentType: 
    | 'scenario' 
    | 'instruction' 
    | 'question_complete' 
    | 'lecon_strategique'
    | 'briefing_step_instruction'
    | 'daily_challenge_complete';
  stepKey?: string;
  templateId?: string;
}

export function getAudioUrl(metadata: AudioMetadata, language: 'fr' | 'en' = 'fr'): string {
  const { moduleId, defiId, contentType, stepKey, templateId } = metadata;
  
  let filename: string;
  let folder: string;
  
  if (contentType === 'daily_challenge_complete') {
    folder = `daily_challenges/${language}`;
    // Pour les daily challenges, utiliser le template_id
    // Exemple: AFFI-01 → affi_01, EMO-03-FR → emo_03
    let safeTemplateId = templateId
      ?.replace(/-FR$/i, '')   // Enlever le suffixe -FR
      ?.replace(/-EN$/i, '')   // Enlever le suffixe -EN
      ?.replace(/-/g, '_')     // Remplacer les tirets par underscores
      ?.toLowerCase() || '';
    filename = `daily_challenge_${safeTemplateId}_complete_${language}.mp3`;
  } else if (contentType === 'briefing_step_instruction') {
    folder = `ftg/${language}`;
    filename = `${moduleId}_${defiId}_ftg_${stepKey}_${language}.mp3`;
  } else if (contentType === 'lecon_strategique') {
    folder = `lecons/${language}`;
    filename = `${moduleId}_${defiId}_lecon_strategique_${language}.mp3`;
  } else {
    folder = `modules/${language}`;
    filename = `${moduleId}_${defiId}_${contentType}_${language}.mp3`;
  }
  
  return `${SUPABASE_STORAGE_URL}/${folder}/${filename}`;
}
