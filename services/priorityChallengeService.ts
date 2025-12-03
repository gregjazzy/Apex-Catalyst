// services/priorityChallengeService.ts - Gestion simplifiée des défis prioritaires

import { supabase } from '../config/supabase';

export interface PriorityChallengeInfo {
    templateId: string;
    showEpisode: string | null;
    shouldBlink: boolean;
    blinkDurationSeconds: number;
    videoUrl: string | null;
}

/**
 * Vérifie si un défi prioritaire est actif et retourne ses infos
 */
export async function getActivePriorityChallenge(
    language: 'fr' | 'en' = 'fr'
): Promise<PriorityChallengeInfo | null> {
    try {
        const now = new Date().toISOString();
        
        // Query direct pour inclure video_url
        const { data, error } = await supabase
            .from('daily_challenge_templates')
            .select('id, show_episode, should_blink, blink_duration_seconds, video_url')
            .eq('language', language)
            .eq('is_priority', true)
            .lte('priority_start_date', now)
            .gte('priority_end_date', now)
            .limit(1)
            .single();
        
        if (error) {
            // PGRST116 = no rows returned (pas une erreur, juste pas de défi actif)
            if (error.code === 'PGRST116') {
                return null;
            }
            console.error('❌ Erreur récupération défi prioritaire:', error);
            return null;
        }
        
        if (data) {
            console.log('🎬 Défi prioritaire actif:', data.show_episode || data.id);
            
            return {
                templateId: data.id,
                showEpisode: data.show_episode,
                shouldBlink: data.should_blink ?? true,
                blinkDurationSeconds: data.blink_duration_seconds ?? 4,
                videoUrl: data.video_url
            };
        }
        
        return null;
    } catch (error) {
        console.error('❌ Erreur getActivePriorityChallenge:', error);
        return null;
    }
}

/**
 * Active un défi existant comme défi prioritaire du Live Show
 * @param templateId - ID du template (ex: "CONC-01-FR")
 * @param startDate - Date de début
 * @param endDate - Date de fin
 * @param showEpisode - Nom de l'épisode (ex: "Episode 12 - Special Noël")
 */
export async function setPriorityChallenge(
    templateId: string,
    startDate: Date,
    endDate: Date,
    showEpisode?: string
): Promise<{ success: boolean; error?: string }> {
    try {
        const { error } = await supabase.rpc('set_priority_challenge', {
            p_template_id: templateId,
            p_start_date: startDate.toISOString(),
            p_end_date: endDate.toISOString(),
            p_show_episode: showEpisode || null
        });
        
        if (error) {
            console.error('❌ Erreur activation défi prioritaire:', error);
            return { success: false, error: error.message };
        }
        
        console.log('✅ Défi prioritaire activé:', templateId, showEpisode);
        return { success: true };
    } catch (error) {
        console.error('❌ Erreur setPriorityChallenge:', error);
        return { success: false, error: String(error) };
    }
}

/**
 * Désactive le défi prioritaire
 */
export async function clearPriorityChallenge(
    templateId: string
): Promise<{ success: boolean; error?: string }> {
    try {
        const { error } = await supabase.rpc('clear_priority_challenge', {
            p_template_id: templateId
        });
        
        if (error) {
            console.error('❌ Erreur désactivation défi prioritaire:', error);
            return { success: false, error: error.message };
        }
        
        console.log('✅ Défi prioritaire désactivé:', templateId);
        return { success: true };
    } catch (error) {
        console.error('❌ Erreur clearPriorityChallenge:', error);
        return { success: false, error: String(error) };
    }
}

/**
 * Liste tous les défis disponibles pour sélection (pour le dashboard mentor)
 */
export async function getAvailableChallengesForPriority(
    language: 'fr' | 'en' = 'fr'
): Promise<Array<{ id: string; titre: string; theme: string }>> {
    try {
        const { data, error } = await supabase
            .from('daily_challenge_templates')
            .select('id, titre, theme')
            .eq('language', language)
            .eq('is_active', true)
            .order('theme', { ascending: true });
        
        if (error) {
            console.error('❌ Erreur liste défis:', error);
            return [];
        }
        
        return data || [];
    } catch (error) {
        console.error('❌ Erreur getAvailableChallengesForPriority:', error);
        return [];
    }
}
