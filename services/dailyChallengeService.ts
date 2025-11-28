import { supabase } from '../config/supabase';

export interface DailyChallengeTemplate {
    id: string;
    titre: string;
    instruction: string;
    theme: string;
    target_challenges: string[];
    target_goals: string[];
    xp: number;
    lecon_strategique: string;
    conseil_continuite: string;
    impact_long_terme: string[];
    variables?: string[];
}

export interface DailyChallenge {
    id: string;
    explorer_id: string;
    template_id: string;
    challenge_date: string;
    title: string;
    description: string;
    goal: string | null;
    tips: string[];
    lecon_strategique: string | null;
    conseil_continuite: string | null;
    impact_long_terme: string[];
    report_what_did: string | null;
    report_how_went: string | null;
    report_what_learned: string | null;
    self_rating: number | null;
    status: 'pending' | 'completed' | 'skipped';
    completed_at: string | null;
    xp_earned: number;
    mentor_validated: boolean;
    created_at: string;
    updated_at: string;
}

export async function getTodayDailyChallenge(explorerId: string, language: string = 'fr'): Promise<DailyChallenge | null> {
    console.log('🎯 getTodayDailyChallenge - Vérification des 3 niveaux de priorité');
    
    // NIVEAU 1️⃣ : DÉFI PERSONNALISÉ DU PARENT MARQUÉ PRIORITAIRE
    const customPriorityChallenge = await getCustomPriorityChallenge(explorerId, language);
    if (customPriorityChallenge) {
        console.log('⭐ Niveau 1 : Défi personnalisé prioritaire du parent détecté');
        return {
            ...customPriorityChallenge,
            isPriority: true,
            priorityLevel: 1,
            priorityType: 'custom_parent'
        } as any;
    }
    
    // NIVEAU 2️⃣ : DÉFI LIVE SHOW (si l'explorateur participe)
    const { data: explorerData } = await supabase
        .from('explorers')
        .select('participate_in_live_show')
        .eq('explorer_uuid', explorerId)
        .single();
    
    const explorerParticipatesInLiveShow = explorerData?.participate_in_live_show ?? true;
    
    if (explorerParticipatesInLiveShow) {
        const { getActivePriorityChallenge } = await import('./priorityChallengeService');
        const liveShowChallenge = await getActivePriorityChallenge(language as 'fr' | 'en');
        
        if (liveShowChallenge) {
            console.log('🎬 Niveau 2 : Défi Live Show détecté (explorateur participe)');
            const challenge = await getDailyChallengeByTemplateId(
                explorerId,
                liveShowChallenge.templateId,
                language
            );
            
            if (challenge) {
                return {
                    ...challenge,
                    isPriority: true,
                    priorityLevel: 2,
                    priorityType: 'live_show',
                    showEpisode: liveShowChallenge.showEpisode,
                    shouldBlink: liveShowChallenge.shouldBlink,
                    blinkDurationSeconds: liveShowChallenge.blinkDurationSeconds
                } as any;
            }
        }
    } else {
        console.log('📅 Explorateur ne participe pas au Live Show, passage au défi normal');
    }
    
    // NIVEAU 3️⃣ : DÉFI QUOTIDIEN NORMAL (1x/semaine, dimanche)
    console.log('📅 Niveau 3 : Défi quotidien hebdomadaire (dimanche)');
    
    // Calculer le dernier dimanche
    const today = new Date();
    const dayOfWeek = today.getDay(); // 0 = Dimanche, 1 = Lundi, etc.
    
    let lastSunday = new Date(today);
    if (dayOfWeek === 0) {
        // Aujourd'hui est dimanche
    } else {
        // Remonter au dimanche précédent
        lastSunday.setDate(today.getDate() - dayOfWeek);
    }
    
    const challengeDateStr = lastSunday.toISOString().split('T')[0];
    
    console.log('📅 Aujourd\'hui:', today.toISOString().split('T')[0], '| Jour:', dayOfWeek);
    console.log('📅 Dimanche de la semaine:', challengeDateStr);
    
    const { data, error } = await supabase
        .from('daily_challenges')
        .select('*')
        .eq('explorer_id', explorerId)
        .eq('challenge_date', challengeDateStr)
        .maybeSingle();
    
    if (error) {
        console.error('Erreur getTodayDailyChallenge:', error);
        return null;
    }
    
    // ✨ OPTION D : Si aucun défi trouvé pour le dimanche de la semaine
    if (!data) {
        console.log('🆕 Aucun défi trouvé pour le dimanche de la semaine');
        
        // Cas 1 : Si l'explorateur participe au Live Show → afficher le défi du dimanche PRÉCÉDENT
        const { data: explorerSettings } = await supabase
            .from('explorers')
            .select('participate_in_live_show')
            .eq('explorer_uuid', explorerId)
            .single();
        
        const participatesInLiveShow = explorerSettings?.participate_in_live_show ?? true;
        
        if (participatesInLiveShow) {
            // Chercher le défi du dimanche PRÉCÉDENT (s'il existe)
            const previousSunday = new Date(lastSunday);
            previousSunday.setDate(previousSunday.getDate() - 7);
            const previousSundayStr = previousSunday.toISOString().split('T')[0];
            
            console.log('🎬 Live Show activé → Recherche défi du dimanche précédent:', previousSundayStr);
            
            const { data: previousData, error: prevError } = await supabase
                .from('daily_challenges')
                .select('*')
                .eq('explorer_id', explorerId)
                .eq('challenge_date', previousSundayStr)
                .maybeSingle();
            
            if (previousData && !prevError) {
                console.log('✅ Défi du dimanche précédent trouvé, on le réutilise');
                
                // Récupérer le template dans la bonne langue
                const templateId = previousData.template_id;
                const baseTemplateId = templateId.replace('-FR', '').replace('-EN', '');
                const targetTemplateId = `${baseTemplateId}-${language.toUpperCase()}`;
                
                const { data: template } = await supabase
                    .from('daily_challenge_templates')
                    .select('titre, instruction, lecon_strategique, conseil_continuite')
                    .eq('id', targetTemplateId)
                    .maybeSingle();
                
                if (template) {
                    return {
                        ...previousData,
                        title: template.titre,
                        description: template.instruction,
                        lecon_strategique: template.lecon_strategique,
                        conseil_continuite: template.conseil_continuite,
                    };
                }
                
                return previousData;
            }
        }
        
        // Cas 2 : Live Show désactivé OU pas de défi précédent → générer un nouveau défi jusqu'au prochain dimanche
        console.log('📅 Génération d\'un nouveau défi valide jusqu\'au prochain dimanche');
        return await generateDailyChallenge(explorerId, language, challengeDateStr);
    }
    
    // Défi trouvé pour le dimanche de la semaine
    const templateId = data.template_id;
    const baseTemplateId = templateId.replace('-FR', '').replace('-EN', '');
    const targetTemplateId = `${baseTemplateId}-${language.toUpperCase()}`;
    
    console.log('🔍 Template actuel:', templateId);
    console.log('🔍 Template cible:', targetTemplateId);
    
    const { data: template, error: templateError } = await supabase
        .from('daily_challenge_templates')
        .select('titre, instruction, lecon_strategique, conseil_continuite')
        .eq('id', targetTemplateId)
        .maybeSingle();
    
    if (templateError) {
        console.error('❌ Erreur récupération template:', templateError);
    }
    
    if (template) {
        console.log('✅ Template trouvé:', template.titre);
        return {
            ...data,
            title: template.titre,
            description: template.instruction,
            lecon_strategique: template.lecon_strategique,
            conseil_continuite: template.conseil_continuite
        };
    }
    
    console.log('⚠️ Template non trouvé, retour des données originales');
    return data;
}

/**
 * NIVEAU 1 : Récupère le défi personnalisé du parent marqué comme prioritaire
 */
async function getCustomPriorityChallenge(
    explorerId: string,
    language: string
): Promise<DailyChallenge | null> {
    try {
        // Chercher un défi custom récent marqué comme prioritaire
        const { data: customChallenge, error } = await supabase
            .from('daily_challenges')
            .select('*')
            .eq('explorer_id', explorerId)
            .like('template_id', `custom_${explorerId}_%`)
            .eq('is_parent_priority', true) // Nouveau champ à ajouter
            .eq('status', 'pending')
            .order('created_at', { ascending: false })
            .limit(1)
            .maybeSingle();
        
        if (error || !customChallenge) {
            return null;
        }
        
        console.log('⭐ Défi personnalisé prioritaire trouvé:', customChallenge.title);
        return customChallenge;
    } catch (error) {
        console.error('❌ Erreur getCustomPriorityChallenge:', error);
        return null;
    }
}

/**
 * Helper : Récupère un défi basé sur un template_id spécifique
 * Utilisé pour les défis prioritaires
 */
async function getDailyChallengeByTemplateId(
    explorerId: string,
    templateId: string,
    language: string
): Promise<DailyChallenge | null> {
    try {
        // Récupérer le template
        const { data: template, error: templateError } = await supabase
            .from('daily_challenge_templates')
            .select('*')
            .eq('id', templateId)
            .single();
        
        if (templateError || !template) {
            console.error('❌ Template non trouvé:', templateId);
            return null;
        }
        
        // Créer un défi temporaire pour cet explorateur
        // Note: Pour un défi prioritaire, on ne le sauvegarde pas forcément dans daily_challenges
        // On le retourne juste pour affichage
        return {
            id: `priority_${explorerId}_${Date.now()}`,
            explorer_id: explorerId,
            template_id: templateId,
            challenge_date: new Date().toISOString().split('T')[0],
            title: template.titre,
            description: template.instruction,
            goal: null,
            tips: [],
            lecon_strategique: template.lecon_strategique,
            conseil_continuite: template.conseil_continuite,
            impact_long_terme: template.impact_long_terme || [],
            report_what_did: null,
            report_how_went: null,
            report_what_learned: null,
            self_rating: null,
            status: 'pending',
            completed_at: null,
            xp_earned: template.xp || 50,
            mentor_validated: false,
            created_at: new Date().toISOString()
        } as DailyChallenge;
    } catch (error) {
        console.error('❌ Erreur getDailyChallengeByTemplateId:', error);
        return null;
    }
}

export async function getDailyChallenges(explorerId: string, limit: number = 30): Promise<DailyChallenge[]> {
    const { data, error } = await supabase
        .from('daily_challenges')
        .select('*')
        .eq('explorer_id', explorerId)
        .order('challenge_date', { ascending: false })
        .limit(limit);
    
    if (error) {
        console.error('Erreur getDailyChallenges:', error);
        return [];
    }
    
    return data || [];
}

export async function getPendingChallengesCount(explorerId: string): Promise<number> {
    const { count, error } = await supabase
        .from('daily_challenges')
        .select('*', { count: 'exact', head: true })
        .eq('explorer_id', explorerId)
        .eq('status', 'pending');
    
    if (error) {
        console.error('Erreur getPendingChallengesCount:', error);
        return 0;
    }
    
    return count || 0;
}

export async function submitDailyReport(
    challengeId: string,
    report: {
        what_did: string;
        how_went: string;
        what_learned: string;
        self_rating: number;
    },
    language: 'fr' | 'en' = 'fr'
): Promise<{ success: boolean; aiFeedback?: string; aiScore?: number; validated?: boolean }> {
    console.log('📝 submitDailyReport appelé avec langue:', language);
    
    try {
        // 1. Récupérer les infos du défi et de l'explorateur (avec tous les champs pédagogiques)
        const { data: challengeData, error: fetchError } = await supabase
            .from('daily_challenges')
            .select('explorer_id, title, description, lecon_strategique, conseil_continuite, impact_long_terme')
            .eq('id', challengeId)
            .single();

        if (fetchError || !challengeData) {
            console.error('Erreur récupération défi:', fetchError);
            return { success: false };
        }

        // 2. Vérifier si l'AI est activée pour cet explorateur
        let aiFeedback: string | null = null;
        let shouldValidate = false;
        let aiScore = 0;

        try {
            const { isAIValidationEnabled, generateAIFeedback } = await import('./aiValidatorService');
            const aiEnabled = await isAIValidationEnabled(challengeData.explorer_id);

            if (aiEnabled) {
                console.log('🤖 AI validation activée pour le défi quotidien');

                // Récupérer le nom de l'explorateur
                const { data: explorerData } = await supabase
                    .from('explorers')
                    .select('name')
                    .eq('explorer_uuid', challengeData.explorer_id)
                    .single();

                // Construire la réponse complète pour l'IA
                const combinedResponse = `
Qu'as-tu fait ?
${report.what_did}

Comment ça s'est passé ?
${report.how_went}

Qu'as-tu appris ?
${report.what_learned}

Auto-évaluation : ${report.self_rating}/5
                `.trim();

                // Appeler l'AI avec la langue de l'interface
                console.log('🌐 Langue passée à l\'IA:', language);
                
                const aiResponse = await generateAIFeedback({
                    explorerId: challengeData.explorer_id,
                    moduleId: 'daily_challenge',
                    defiId: challengeId,
                    defiTitle: challengeData.title,
                    defiDescription: challengeData.description,
                    explorerResponse: combinedResponse,
                    explorerName: explorerData?.name || 'Explorateur',
                    language: language, // Langue de l'interface
                    leconStrategique: challengeData.lecon_strategique,
                    conseilContinuite: challengeData.conseil_continuite,
                    impactLongTerme: challengeData.impact_long_terme,
                });
                
                console.log('🤖 Feedback IA reçu:', aiResponse.feedback?.substring(0, 100));

                aiFeedback = aiResponse.feedback;
                aiScore = aiResponse.score;
                shouldValidate = aiResponse.shouldValidate && aiResponse.score >= 4 && aiResponse.confidence >= 70;

                console.log(`✅ AI a analysé le défi quotidien (score: ${aiScore}/5, validation: ${shouldValidate})`);
            }
        } catch (error) {
            console.error('❌ Erreur AI validation défi quotidien:', error);
            // Continuer SILENCIEUSEMENT sans AI en cas d'erreur
            // L'utilisateur ne voit rien, le défi est validé normalement
            console.log('🔄 Basculement en validation automatique suite à erreur IA');
        }

        // 3. Déterminer le statut final selon la décision de l'IA
        // Note: daily_challenges accepte seulement 'pending', 'completed', 'skipped'
        // On utilise 'completed' + mentor_validated pour différencier validé/refusé
        const finalStatus = shouldValidate ? 'completed' : 'pending';
        const finalXP = shouldValidate ? 30 : 0; // XP seulement si validé
        const mentorValidated = shouldValidate; // true si IA valide, false sinon

        console.log(`📊 Statut final défi quotidien: ${finalStatus}, Validé: ${mentorValidated}, XP: ${finalXP}, Score IA: ${aiScore}/5`);

        // 4. Mettre à jour le défi avec la réponse de l'enfant + feedback AI + décision
        const { error } = await supabase
            .from('daily_challenges')
            .update({
                report_what_did: report.what_did,
                report_how_went: report.how_went,
                report_what_learned: report.what_learned,
                self_rating: report.self_rating,
                status: finalStatus,
                mentor_validated: mentorValidated,
                completed_at: shouldValidate ? new Date().toISOString() : null,
                xp_earned: finalXP,
                mentor_comment: aiFeedback, // Feedback AI (positif ou constructif)
            })
            .eq('id', challengeId);

        if (error) {
            console.error('Erreur submitDailyReport:', error);
            return { success: false };
        }

        return { 
            success: true, 
            aiFeedback: aiFeedback || undefined,
            aiScore,
            validated: shouldValidate // Important : indique si l'IA a validé ou refusé
        };
    } catch (error) {
        console.error('Erreur submitDailyReport:', error);
        return { success: false };
    }
}

export async function generateDailyChallenge(
    explorerId: string,
    language: string = 'fr',
    date: string = new Date().toISOString().split('T')[0]
): Promise<DailyChallenge | null> {
    try {
        // 1. Vérifier si un défi existe déjà pour cette date
        const existing = await supabase
            .from('daily_challenges')
            .select('*')
            .eq('explorer_id', explorerId)
            .eq('challenge_date', date)
            .maybeSingle();
        
        if (existing.data) {
            return existing.data;
        }
        
        // 2. Prendre un template au hasard depuis daily_challenge_templates
        const { data: templates, error: templateError } = await supabase
            .from('daily_challenge_templates')
            .select('*')
            .eq('language', language)
            .eq('is_active', true);
        
        if (templateError || !templates || templates.length === 0) {
            console.error('Erreur récupération templates:', templateError);
            return null;
        }
        
        // Choisir un template au hasard côté JavaScript
        const randomIndex = Math.floor(Math.random() * templates.length);
        const randomTemplate = templates[randomIndex];
        
        // 3. Créer l'assignation dans daily_challenges avec les données du template
        const { data: newChallenge, error: insertError } = await supabase
            .from('daily_challenges')
            .insert({
                explorer_id: explorerId,
                template_id: randomTemplate.id,
                challenge_date: date,
                status: 'pending',
                xp_earned: 30,
                // Copier les champs depuis le template
                title: randomTemplate.titre,
                description: randomTemplate.instruction,
                lecon_strategique: randomTemplate.lecon_strategique,
                conseil_continuite: randomTemplate.conseil_continuite,
                impact_long_terme: randomTemplate.impact_long_terme
            })
            .select()
            .single();
        
        if (insertError) {
            console.error('Erreur création défi:', insertError);
            return null;
        }
        
        return newChallenge;
    } catch (error) {
        console.error('Erreur generateDailyChallenge:', error);
        return null;
    }
}

export async function getTemplate(templateId: string): Promise<DailyChallengeTemplate | null> {
    const { data, error } = await supabase
        .from('daily_challenge_templates')
        .select('*')
        .eq('id', templateId)
        .single();
    
    if (error) {
        console.error('Erreur getTemplate:', error);
        return null;
    }
    
    return data;
}

export interface DailyChallengeStats {
    total: number;
    completed: number;
    pending: number;
    totalXP: number;
    streak: number;
}

export async function getDailyChallengeStats(explorerId: string): Promise<DailyChallengeStats> {
    const { data, error } = await supabase
        .from('daily_challenges')
        .select('*')
        .eq('explorer_id', explorerId);
    
    if (error) {
        console.error('Erreur getDailyChallengeStats:', error);
        return { total: 0, completed: 0, pending: 0, totalXP: 0, streak: 0 };
    }
    
    const challenges = data || [];
    const completed = challenges.filter(c => c.status === 'completed');
    const totalXP = completed.reduce((sum, c) => sum + (c.xp_earned || 0), 0);
    
    let streak = 0;
    const sortedCompleted = completed
        .sort((a, b) => new Date(b.challenge_date).getTime() - new Date(a.challenge_date).getTime());
    
    if (sortedCompleted.length > 0) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        for (let i = 0; i < sortedCompleted.length; i++) {
            const challengeDate = new Date(sortedCompleted[i].challenge_date);
            challengeDate.setHours(0, 0, 0, 0);
            
            const expectedDate = new Date(today);
            expectedDate.setDate(today.getDate() - i);
            expectedDate.setHours(0, 0, 0, 0);
            
            if (challengeDate.getTime() === expectedDate.getTime()) {
                streak++;
            } else {
                break;
            }
        }
    }
    
    return {
        total: challenges.length,
        completed: completed.length,
        pending: challenges.filter(c => c.status === 'pending').length,
        totalXP,
        streak,
    };
}
