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

export async function getTodayDailyChallenge(explorerId: string): Promise<DailyChallenge | null> {
    const today = new Date().toISOString().split('T')[0];
    
    const { data, error } = await supabase
        .from('daily_challenges')
        .select('*')
        .eq('explorer_id', explorerId)
        .eq('challenge_date', today)
        .maybeSingle();
    
    if (error) {
        console.error('Erreur getTodayDailyChallenge:', error);
        return null;
    }
    
    return data;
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
    }
): Promise<boolean> {
    const { error } = await supabase
        .from('daily_challenges')
        .update({
            report_what_did: report.what_did,
            report_how_went: report.how_went,
            report_what_learned: report.what_learned,
            self_rating: report.self_rating,
            status: 'completed',
            completed_at: new Date().toISOString(),
            xp_earned: 30,
        })
        .eq('id', challengeId);
    
    if (error) {
        console.error('Erreur submitDailyReport:', error);
        return false;
    }
    
    return true;
}

export async function generateDailyChallenge(
    explorerId: string,
    date: string = new Date().toISOString().split('T')[0]
): Promise<DailyChallenge | null> {
    try {
        const existing = await supabase
            .from('daily_challenges')
            .select('*')
            .eq('explorer_id', explorerId)
            .eq('challenge_date', date)
            .maybeSingle();
        
        if (existing.data) {
            return existing.data;
        }
        
        const { data: challengeId, error: rpcError } = await supabase
            .rpc('generate_daily_challenge_for_explorer', { p_explorer_id: explorerId });
        
        if (rpcError) {
            console.error('Erreur RPC:', rpcError);
            return null;
        }
        
        const { data: newChallenge, error: fetchError } = await supabase
            .from('daily_challenges')
            .select('*')
            .eq('id', challengeId)
            .single();
        
        if (fetchError) {
            console.error('Erreur fetch challenge:', fetchError);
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
