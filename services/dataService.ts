// /services/dataService.ts

import i18n from '../config/i18n';
import { supabase } from '../config/supabase';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { BADGE_CATALOG, BadgeConfig, getTranslatedBadge } from '../config/badgeSystem';

// --- Interfaces de Données ---

export type DefiStatus = 'unlocked' | 'locked' | 'completed';

export interface Defi {
  id: string; // Ex: defi1, defi2
  title: string; // Titre du défi (tiré de i18n)
  status: DefiStatus;
  xpValue: number;
}

export interface Module {
  id: string; // Ex: m1, m2
  title: string; // Titre du module (tiré de i18n)
  description: string;
  isUnlocked: boolean;
  completionRate: number; // Taux de complétion
  totalXP: number; // XP accumulé pour ce module
  defis: Defi[];
}

// --- Nouvelles Interfaces ---

// Interface pour Hall of Fame
export interface LeaderboardEntry {
    user_id: string;
    user_name: string;
    xp: number;
    completed_modules: number;
    rank: number;
}

export interface SpeedDrillRecord {
    user_id: string;
    user_name: string;
    operation_type: string;
    best_time: number;
    best_score: number;
}

export interface StreakLeader {
    user_id: string;
    user_name: string;
    longest_streak: number;
    current_streak: number;
}

// Interface pour les données de progression stockées dans Supabase
interface ProgressDBItem {
    id?: number;
    user_id: string;
    module_id: string;
    defi_id: string;
    status: string;
    xp_earned: number;
    completed_at: string;
}

// Types pour les niveaux d'âge
export type AgeLevel = 'explorer' | 'challenger' | 'leader';

// Interface pour les profils Explorateurs
export interface ExplorerProfile {
    id: number;
    explorer_uuid: string;
    name: string;
    mentor_id: string | null; // NULL si explorateur solo
    xp_total: number;
    created_at: string;
    is_active: boolean;
    is_solo?: boolean; // true si explorateur autonome
    pin_code: string;
    birth_date?: string; // Date de naissance (YYYY-MM-DD)
    age_level?: AgeLevel; // Niveau d'âge calculé
}

/**
 * Calcule le niveau d'âge à partir de la date de naissance
 * Explorer: 10-12 ans | Challenger: 13-15 ans | Leader: 16-18 ans
 */
export function calculateAgeLevel(birthDate: string | Date | null | undefined): AgeLevel {
    if (!birthDate) return 'explorer'; // Par défaut
    
    const birth = typeof birthDate === 'string' ? new Date(birthDate) : birthDate;
    const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
        age--;
    }
    
    if (age >= 16) return 'leader';
    if (age >= 13) return 'challenger';
    return 'explorer';
}

/**
 * Retourne le label traduit pour un niveau d'âge
 */
export function getAgeLevelLabel(level: AgeLevel, t: any): string {
    const labels = {
        explorer: t('age_level.explorer', 'Explorer (10-12 ans)'),
        challenger: t('age_level.challenger', 'Challenger (13-15 ans)'),
        leader: t('age_level.leader', 'Leader (16-18 ans)'),
    };
    return labels[level];
}

// Interface pour les défis quotidiens d'un explorateur
export interface ExplorerDailyChallenge {
    id: string;
    title: string;
    description: string;
    status: 'pending' | 'completed';
    challenge_date: string;
    completed_at: string | null;
    xp_earned: number;
    lecon_strategique?: string;
    conseil_continuite?: string;
    impact_long_terme?: string[];
    report_what_did?: string;
    report_how_went?: string;
    report_what_learned?: string;
    self_rating?: number;
    mentor_comment?: string;
}

// Interface de progression à afficher
export interface ExplorerProgressItem {
    id: number;
    moduleId: string;
    defiId: string;
    status: 'completed' | 'submitted';
    xpEarned: number;
    completedAt: string;
    responseText?: string;
    mentorComment?: string;
    evaluationStatus?: 'SOUMIS' | 'REVISION_DEMANDEE' | 'VALIDE' | 'COMPLETION_IMMEDIATE';
    attemptCount?: number;
}

// --- Interface Badge ---
export interface Badge {
  id: string;
  title: string;
  icon: string;
  earned: boolean;
}

// --- Données de Simulation de Base (M1-M19) ---

// ⚠️ ARCHITECTURE CRITIQUE - LIRE AVANT MODIFICATION
// 
// Les IDs techniques (m1, m2, m3, etc.) NE DOIVENT JAMAIS ÊTRE MODIFIÉS !
// Ils sont utilisés comme clés dans la base de données, les traductions, et les badges.
// 
// Pour changer l'ordre d'affichage des modules, modifiez uniquement MODULE_DISPLAY_ORDER ci-dessous.
// L'utilisateur verra "MODULE 1", "MODULE 2", etc. dans cet ordre, mais les IDs restent fixes.
// 
// Documentation complète : /⚠️_ARCHITECTURE_MODULES_CRITIQUE_⚠️.md
//
// Exemple : MODULE_DISPLAY_ORDER = ['m12', 'm14', ...]
//   → L'utilisateur voit : MODULE 1 (m12), MODULE 2 (m14), etc.
//

// Structure des blocs thématiques (pour affichage visuel)
export interface ModuleBlock {
  id: string;
  titleKey: string;          // Clé de traduction pour le titre
  descriptionKey: string;    // Clé de traduction pour la description
  icon: string;              // Emoji du bloc
  color: string;             // Couleur principale du bloc
  isFree: boolean;           // Si le bloc est gratuit
  moduleIds: string[];       // IDs des modules dans ce bloc
  ageLevel: AgeLevel | 'all'; // Niveau d'âge requis pour ce bloc
}

export const MODULE_BLOCKS: ModuleBlock[] = [
  // ============================================
  // EXPLORER (10-12 ans) - Modules existants
  // ============================================
  {
    id: 'discovery',
    titleKey: 'blocks.discovery.title',
    descriptionKey: 'blocks.discovery.description',
    icon: 'Rocket',
    color: '#10B981',
    isFree: true,
    moduleIds: ['m12'],
    ageLevel: 'all'
  },
  {
    id: 'ai_future',
    titleKey: 'blocks.ai_future.title',
    descriptionKey: 'blocks.ai_future.description',
    icon: 'Brain',
    color: '#3B82F6',
    isFree: false,
    moduleIds: ['m14', 'm15', 'm16', 'm17', 'm18', 'm19'],
    ageLevel: 'all'
  },
  {
    id: 'leadership',
    titleKey: 'blocks.leadership.title',
    descriptionKey: 'blocks.leadership.description',
    icon: 'Crown',
    color: '#F59E0B',
    isFree: false,
    moduleIds: ['m13', 'm5', 'm10', 'm7'],
    ageLevel: 'explorer'
  },
  {
    id: 'strategy',
    titleKey: 'blocks.strategy.title',
    descriptionKey: 'blocks.strategy.description',
    icon: 'Target',
    color: '#8B5CF6',
    isFree: false,
    moduleIds: ['m1', 'm4', 'm2'],
    ageLevel: 'explorer'
  },
  {
    id: 'execution',
    titleKey: 'blocks.execution.title',
    descriptionKey: 'blocks.execution.description',
    icon: 'Zap',
    color: '#06B6D4',
    isFree: false,
    moduleIds: ['m3', 'm8', 'm6'],
    ageLevel: 'explorer'
  },
  {
    id: 'excellence',
    titleKey: 'blocks.excellence.title',
    descriptionKey: 'blocks.excellence.description',
    icon: 'Trophy',
    color: '#EF4444',
    isFree: false,
    moduleIds: ['m9', 'm11'],
    ageLevel: 'explorer'
  },
  // ============================================
  // CHALLENGER (13-15 ans) - 12 nouveaux modules
  // ============================================
  {
    id: 'critical_thinking',
    titleKey: 'blocks.critical_thinking.title',
    descriptionKey: 'blocks.critical_thinking.description',
    icon: 'Search',
    color: '#EC4899', // Rose
    isFree: false,
    moduleIds: ['m20', 'm21', 'm22'],
    ageLevel: 'challenger'
  },
  {
    id: 'creativity',
    titleKey: 'blocks.creativity.title',
    descriptionKey: 'blocks.creativity.description',
    icon: 'Lightbulb',
    color: '#F97316', // Orange vif
    isFree: false,
    moduleIds: ['m23', 'm24', 'm25'],
    ageLevel: 'challenger'
  },
  {
    id: 'self_assertion',
    titleKey: 'blocks.self_assertion.title',
    descriptionKey: 'blocks.self_assertion.description',
    icon: 'Shield',
    color: '#14B8A6', // Teal
    isFree: false,
    moduleIds: ['m26', 'm27', 'm28'],
    ageLevel: 'challenger'
  },
  {
    id: 'digital_life',
    titleKey: 'blocks.digital_life.title',
    descriptionKey: 'blocks.digital_life.description',
    icon: 'Smartphone',
    color: '#6366F1', // Indigo
    isFree: false,
    moduleIds: ['m29', 'm30', 'm31'],
    ageLevel: 'challenger'
  },
  // ============================================
  // LEADER (16-18 ans) - 12 nouveaux modules
  // ============================================
  {
    id: 'orientation',
    titleKey: 'blocks.orientation.title',
    descriptionKey: 'blocks.orientation.description',
    icon: 'Compass',
    color: '#0EA5E9', // Bleu ciel
    isFree: false,
    moduleIds: ['m32', 'm33', 'm34'],
    ageLevel: 'leader'
  },
  {
    id: 'advanced_leadership',
    titleKey: 'blocks.advanced_leadership.title',
    descriptionKey: 'blocks.advanced_leadership.description',
    icon: 'Users',
    color: '#A855F7', // Violet
    isFree: false,
    moduleIds: ['m35', 'm36', 'm37'],
    ageLevel: 'leader'
  },
  {
    id: 'finance',
    titleKey: 'blocks.finance.title',
    descriptionKey: 'blocks.finance.description',
    icon: 'Wallet',
    color: '#22C55E', // Vert
    isFree: false,
    moduleIds: ['m38', 'm39', 'm40'],
    ageLevel: 'leader'
  },
  {
    id: 'pro_world',
    titleKey: 'blocks.pro_world.title',
    descriptionKey: 'blocks.pro_world.description',
    icon: 'Briefcase',
    color: '#EAB308', // Jaune
    isFree: false,
    moduleIds: ['m41', 'm42', 'm43'],
    ageLevel: 'leader'
  },
  // Nouveaux blocs
  {
    id: 'stress_communication',
    titleKey: 'blocks.stress_communication.title',
    descriptionKey: 'blocks.stress_communication.description',
    icon: 'Heart',
    color: '#EF4444', // Rouge
    isFree: false,
    moduleIds: ['m44', 'm45'],
    ageLevel: 'challenger'
  },
  {
    id: 'entrepreneurship_autonomy',
    titleKey: 'blocks.entrepreneurship_autonomy.title',
    descriptionKey: 'blocks.entrepreneurship_autonomy.description',
    icon: 'Rocket',
    color: '#F97316', // Orange
    isFree: false,
    moduleIds: ['m46', 'm47'],
    ageLevel: 'leader'
  }
];

// Ordre d'affichage des modules (dérivé de MODULE_BLOCKS)
const MODULE_DISPLAY_ORDER = MODULE_BLOCKS.flatMap(block => block.moduleIds);

// IDs techniques des modules (IMMUABLES - NE JAMAIS RENOMMER)
// Ces IDs sont des clés primaires utilisées dans la DB, traductions, et badges
const BASE_MODULE_DATA_SIM = [
  // Explorer (m1-m19)
  { id: 'm1', isUnlocked: true },
  { id: 'm2', isUnlocked: true },
  { id: 'm3', isUnlocked: true },
  { id: 'm4', isUnlocked: true },
  { id: 'm5', isUnlocked: true },
  { id: 'm6', isUnlocked: true },
  { id: 'm7', isUnlocked: true },
  { id: 'm8', isUnlocked: true },
  { id: 'm9', isUnlocked: true },
  { id: 'm10', isUnlocked: true },
  { id: 'm11', isUnlocked: true },
  { id: 'm12', isUnlocked: true },
  { id: 'm13', isUnlocked: true },
  { id: 'm14', isUnlocked: true },
  { id: 'm15', isUnlocked: true },
  { id: 'm16', isUnlocked: true },
  { id: 'm17', isUnlocked: true },
  { id: 'm18', isUnlocked: true },
  { id: 'm19', isUnlocked: true },
  // Challenger (m20-m31) - Esprit critique, Créativité, Affirmation, Digital
  { id: 'm20', isUnlocked: true }, // Esprit Critique 1 - Fake news
  { id: 'm21', isUnlocked: true }, // Esprit Critique 2 - Biais cognitifs
  { id: 'm22', isUnlocked: true }, // Esprit Critique 3 - Argumentation
  { id: 'm23', isUnlocked: true }, // Créativité 1 - Pensée divergente
  { id: 'm24', isUnlocked: true }, // Créativité 2 - Résolution créative
  { id: 'm25', isUnlocked: true }, // Créativité 3 - Innovation
  { id: 'm26', isUnlocked: true }, // Affirmation 1 - Dire non
  { id: 'm27', isUnlocked: true }, // Affirmation 2 - Pression sociale
  { id: 'm28', isUnlocked: true }, // Affirmation 3 - Confiance avancée
  { id: 'm29', isUnlocked: true }, // Digital 1 - Identité numérique
  { id: 'm30', isUnlocked: true }, // Digital 2 - Réseaux sociaux
  { id: 'm31', isUnlocked: true }, // Digital 3 - Équilibre digital
  // Leader (m32-m43) - Orientation, Leadership, Finance, Pro
  { id: 'm32', isUnlocked: true }, // Orientation 1 - Se connaître
  { id: 'm33', isUnlocked: true }, // Orientation 2 - Explorer les voies
  { id: 'm34', isUnlocked: true }, // Orientation 3 - Plan d'action
  { id: 'm35', isUnlocked: true }, // Leadership 1 - Inspirer
  { id: 'm36', isUnlocked: true }, // Leadership 2 - Gérer une équipe
  { id: 'm37', isUnlocked: true }, // Leadership 3 - Projets collectifs
  { id: 'm38', isUnlocked: true }, // Finance 1 - Budget personnel
  { id: 'm39', isUnlocked: true }, // Finance 2 - Épargne et investissement
  { id: 'm40', isUnlocked: true }, // Finance 3 - Entrepreneuriat financier
  { id: 'm41', isUnlocked: true }, // Pro 1 - CV et entretiens
  { id: 'm42', isUnlocked: true }, // Pro 2 - Networking
  { id: 'm43', isUnlocked: true }, // Pro 3 - Premier emploi
  // Nouveaux modules Challenger
  { id: 'm44', isUnlocked: true }, // Gestion du stress
  { id: 'm45', isUnlocked: true }, // Prise de parole
  // Nouveaux modules Leader
  { id: 'm46', isUnlocked: true }, // Entrepreneuriat
  { id: 'm47', isUnlocked: true }, // Autonomie quotidienne
];

interface BaseDefi {
    id: string;
    xpValue: number;
    requires: string[];
}

// Configuration des défis par module (utilise les IDs techniques)
// Format : moduleId => [défis avec xpValue et dépendances]
const BASE_DEFIS_SIM: Record<string, BaseDefi[]> = {
    m1: [
        { id: 'defi1', xpValue: 100, requires: [] },
        { id: 'defi2', xpValue: 100, requires: [] },
        { id: 'defi3', xpValue: 100, requires: [] },
        { id: 'defi4', xpValue: 100, requires: [] },
    ],
    m2: [
        { id: 'defi1', xpValue: 100, requires: [] },
        { id: 'defi2', xpValue: 100, requires: [] },
        { id: 'defi3', xpValue: 100, requires: [] },
        { id: 'defi4', xpValue: 100, requires: [] },
    ],
    m3: [
        { id: 'defi1', xpValue: 100, requires: [] },
        { id: 'defi2', xpValue: 100, requires: [] },
        { id: 'defi3', xpValue: 100, requires: [] },
        { id: 'defi4', xpValue: 100, requires: [] },
    ],
    m4: [
        { id: 'defi1', xpValue: 100, requires: [] },
        { id: 'defi2', xpValue: 100, requires: [] },
        { id: 'defi3', xpValue: 100, requires: [] },
        { id: 'defi4', xpValue: 100, requires: [] },
    ],
    m5: [
        { id: 'defi1', xpValue: 100, requires: [] },
        { id: 'defi2', xpValue: 100, requires: [] },
        { id: 'defi3', xpValue: 100, requires: [] },
        { id: 'defi4', xpValue: 100, requires: [] },
    ],
    m6: [
        { id: 'defi1', xpValue: 100, requires: [] },
        { id: 'defi2', xpValue: 100, requires: [] },
        { id: 'defi3', xpValue: 100, requires: [] },
        { id: 'defi4', xpValue: 100, requires: [] },
    ],
    m7: [
        { id: 'defi1', xpValue: 100, requires: [] },
        { id: 'defi2', xpValue: 100, requires: [] },
        { id: 'defi3', xpValue: 100, requires: [] },
        { id: 'defi4', xpValue: 100, requires: [] },
    ],
    m8: [
        { id: 'defi1', xpValue: 100, requires: [] },
        { id: 'defi2', xpValue: 100, requires: [] },
        { id: 'defi3', xpValue: 100, requires: [] },
        { id: 'defi4', xpValue: 100, requires: [] },
    ],
    m9: [
        { id: 'defi1', xpValue: 100, requires: [] },
        { id: 'defi2', xpValue: 100, requires: [] },
        { id: 'defi3', xpValue: 100, requires: [] },
        { id: 'defi4', xpValue: 100, requires: [] },
    ],
    m10: [
        { id: 'defi1', xpValue: 100, requires: [] },
        { id: 'defi2', xpValue: 100, requires: [] },
        { id: 'defi3', xpValue: 100, requires: [] },
        { id: 'defi4', xpValue: 100, requires: [] },
    ],
    m11: [
        { id: 'defi1', xpValue: 100, requires: [] },
        { id: 'defi2', xpValue: 100, requires: [] },
    ],
    m12: [
        { id: 'defi1', xpValue: 100, requires: [] },
        { id: 'defi2', xpValue: 100, requires: [] },
        { id: 'defi3', xpValue: 100, requires: [] },
        { id: 'defi4', xpValue: 100, requires: [] },
    ],
    m13: [
        { id: 'defi1', xpValue: 100, requires: [] },
        { id: 'defi2', xpValue: 100, requires: [] },
        { id: 'defi3', xpValue: 100, requires: [] },
        { id: 'defi4', xpValue: 100, requires: [] },
    ],
    m14: [
        { id: 'defi1', xpValue: 100, requires: [] },
        { id: 'defi2', xpValue: 100, requires: [] },
        { id: 'defi3', xpValue: 100, requires: [] },
        { id: 'defi4', xpValue: 100, requires: [] },
    ],
    m15: [
        { id: 'defi1', xpValue: 100, requires: [] },
        { id: 'defi2', xpValue: 100, requires: [] },
        { id: 'defi3', xpValue: 100, requires: [] },
        { id: 'defi4', xpValue: 100, requires: [] },
    ],
    m16: [
        { id: 'defi1', xpValue: 100, requires: [] },
        { id: 'defi2', xpValue: 100, requires: [] },
        { id: 'defi3', xpValue: 100, requires: [] },
        { id: 'defi4', xpValue: 100, requires: [] },
    ],
    m17: [
        { id: 'defi1', xpValue: 100, requires: [] },
        { id: 'defi2', xpValue: 100, requires: [] },
        { id: 'defi3', xpValue: 100, requires: [] },
        { id: 'defi4', xpValue: 100, requires: [] },
    ],
    m18: [
        { id: 'defi1', xpValue: 100, requires: [] },
        { id: 'defi2', xpValue: 100, requires: [] },
        { id: 'defi3', xpValue: 100, requires: [] },
        { id: 'defi4', xpValue: 100, requires: [] },
    ],
    m19: [
        { id: 'defi1', xpValue: 100, requires: [] },
        { id: 'defi2', xpValue: 100, requires: [] },
        { id: 'defi3', xpValue: 100, requires: [] },
        { id: 'defi4', xpValue: 100, requires: [] },
        { id: 'defi5', xpValue: 100, requires: [] },
    ],
    // ============================================
    // CHALLENGER (13-15 ans) - m20 à m31
    // ============================================
    // Bloc Esprit Critique
    m20: [ // Fake News et Désinformation
        { id: 'defi1', xpValue: 100, requires: [] }, // QCM
        { id: 'defi2', xpValue: 100, requires: [] }, // QCM
        { id: 'defi3', xpValue: 100, requires: [] }, // Mission
        { id: 'defi4', xpValue: 100, requires: [] }, // Mission
    ],
    m21: [ // Biais Cognitifs
        { id: 'defi1', xpValue: 100, requires: [] },
        { id: 'defi2', xpValue: 100, requires: [] },
        { id: 'defi3', xpValue: 100, requires: [] },
        { id: 'defi4', xpValue: 100, requires: [] },
    ],
    m22: [ // Art de l'Argumentation
        { id: 'defi1', xpValue: 100, requires: [] },
        { id: 'defi2', xpValue: 100, requires: [] },
        { id: 'defi3', xpValue: 100, requires: [] },
        { id: 'defi4', xpValue: 100, requires: [] },
    ],
    // Bloc Créativité
    m23: [ // Pensée Divergente
        { id: 'defi1', xpValue: 100, requires: [] },
        { id: 'defi2', xpValue: 100, requires: [] },
        { id: 'defi3', xpValue: 100, requires: [] },
        { id: 'defi4', xpValue: 100, requires: [] },
    ],
    m24: [ // Résolution Créative
        { id: 'defi1', xpValue: 100, requires: [] },
        { id: 'defi2', xpValue: 100, requires: [] },
        { id: 'defi3', xpValue: 100, requires: [] },
        { id: 'defi4', xpValue: 100, requires: [] },
    ],
    m25: [ // Innovation au Quotidien
        { id: 'defi1', xpValue: 100, requires: [] },
        { id: 'defi2', xpValue: 100, requires: [] },
        { id: 'defi3', xpValue: 100, requires: [] },
        { id: 'defi4', xpValue: 100, requires: [] },
    ],
    // Bloc Affirmation de Soi
    m26: [ // Savoir Dire Non
        { id: 'defi1', xpValue: 100, requires: [] },
        { id: 'defi2', xpValue: 100, requires: [] },
        { id: 'defi3', xpValue: 100, requires: [] },
        { id: 'defi4', xpValue: 100, requires: [] },
    ],
    m27: [ // Résister à la Pression
        { id: 'defi1', xpValue: 100, requires: [] },
        { id: 'defi2', xpValue: 100, requires: [] },
        { id: 'defi3', xpValue: 100, requires: [] },
        { id: 'defi4', xpValue: 100, requires: [] },
    ],
    m28: [ // Confiance Avancée
        { id: 'defi1', xpValue: 100, requires: [] },
        { id: 'defi2', xpValue: 100, requires: [] },
        { id: 'defi3', xpValue: 100, requires: [] },
        { id: 'defi4', xpValue: 100, requires: [] },
    ],
    // Bloc Vie Digitale
    m29: [ // Identité Numérique
        { id: 'defi1', xpValue: 100, requires: [] },
        { id: 'defi2', xpValue: 100, requires: [] },
        { id: 'defi3', xpValue: 100, requires: [] },
        { id: 'defi4', xpValue: 100, requires: [] },
    ],
    m30: [ // Maîtriser les Réseaux
        { id: 'defi1', xpValue: 100, requires: [] },
        { id: 'defi2', xpValue: 100, requires: [] },
        { id: 'defi3', xpValue: 100, requires: [] },
        { id: 'defi4', xpValue: 100, requires: [] },
    ],
    m31: [ // Équilibre Digital
        { id: 'defi1', xpValue: 100, requires: [] },
        { id: 'defi2', xpValue: 100, requires: [] },
        { id: 'defi3', xpValue: 100, requires: [] },
        { id: 'defi4', xpValue: 100, requires: [] },
    ],
    // ============================================
    // LEADER (16-18 ans) - m32 à m43
    // ============================================
    // Bloc Orientation
    m32: [ // Se Connaître
        { id: 'defi1', xpValue: 100, requires: [] },
        { id: 'defi2', xpValue: 100, requires: [] },
        { id: 'defi3', xpValue: 100, requires: [] },
        { id: 'defi4', xpValue: 100, requires: [] },
    ],
    m33: [ // Explorer les Voies
        { id: 'defi1', xpValue: 100, requires: [] },
        { id: 'defi2', xpValue: 100, requires: [] },
        { id: 'defi3', xpValue: 100, requires: [] },
        { id: 'defi4', xpValue: 100, requires: [] },
    ],
    m34: [ // Plan d'Action Pro
        { id: 'defi1', xpValue: 100, requires: [] },
        { id: 'defi2', xpValue: 100, requires: [] },
        { id: 'defi3', xpValue: 100, requires: [] },
        { id: 'defi4', xpValue: 100, requires: [] },
    ],
    // Bloc Leadership Avancé
    m35: [ // Inspirer les Autres
        { id: 'defi1', xpValue: 100, requires: [] },
        { id: 'defi2', xpValue: 100, requires: [] },
        { id: 'defi3', xpValue: 100, requires: [] },
        { id: 'defi4', xpValue: 100, requires: [] },
    ],
    m36: [ // Gérer une Équipe
        { id: 'defi1', xpValue: 100, requires: [] },
        { id: 'defi2', xpValue: 100, requires: [] },
        { id: 'defi3', xpValue: 100, requires: [] },
        { id: 'defi4', xpValue: 100, requires: [] },
    ],
    m37: [ // Mener un Projet
        { id: 'defi1', xpValue: 100, requires: [] },
        { id: 'defi2', xpValue: 100, requires: [] },
        { id: 'defi3', xpValue: 100, requires: [] },
        { id: 'defi4', xpValue: 100, requires: [] },
    ],
    // Bloc Finance Personnelle
    m38: [ // Mon Premier Budget
        { id: 'defi1', xpValue: 100, requires: [] },
        { id: 'defi2', xpValue: 100, requires: [] },
        { id: 'defi3', xpValue: 100, requires: [] },
        { id: 'defi4', xpValue: 100, requires: [] },
    ],
    m39: [ // Épargner et Investir
        { id: 'defi1', xpValue: 100, requires: [] },
        { id: 'defi2', xpValue: 100, requires: [] },
        { id: 'defi3', xpValue: 100, requires: [] },
        { id: 'defi4', xpValue: 100, requires: [] },
    ],
    m40: [ // Esprit Entrepreneur
        { id: 'defi1', xpValue: 100, requires: [] },
        { id: 'defi2', xpValue: 100, requires: [] },
        { id: 'defi3', xpValue: 100, requires: [] },
        { id: 'defi4', xpValue: 100, requires: [] },
    ],
    // Bloc Monde Pro
    m41: [ // CV et Entretiens
        { id: 'defi1', xpValue: 100, requires: [] },
        { id: 'defi2', xpValue: 100, requires: [] },
        { id: 'defi3', xpValue: 100, requires: [] },
        { id: 'defi4', xpValue: 100, requires: [] },
    ],
    m42: [ // Networking Efficace
        { id: 'defi1', xpValue: 100, requires: [] },
        { id: 'defi2', xpValue: 100, requires: [] },
        { id: 'defi3', xpValue: 100, requires: [] },
        { id: 'defi4', xpValue: 100, requires: [] },
    ],
    m43: [ // Réussir son Entrée Pro
        { id: 'defi1', xpValue: 100, requires: [] },
        { id: 'defi2', xpValue: 100, requires: [] },
        { id: 'defi3', xpValue: 100, requires: [] },
        { id: 'defi4', xpValue: 100, requires: [] },
    ],
    // Nouveaux modules Challenger
    m44: [ // Gestion du stress
        { id: 'defi1', xpValue: 100, requires: [] },
        { id: 'defi2', xpValue: 100, requires: [] },
        { id: 'defi3', xpValue: 100, requires: [] },
        { id: 'defi4', xpValue: 100, requires: [] },
    ],
    m45: [ // Prise de parole
        { id: 'defi1', xpValue: 100, requires: [] },
        { id: 'defi2', xpValue: 100, requires: [] },
        { id: 'defi3', xpValue: 100, requires: [] },
        { id: 'defi4', xpValue: 100, requires: [] },
    ],
    // Nouveaux modules Leader
    m46: [ // Entrepreneuriat
        { id: 'defi1', xpValue: 100, requires: [] },
        { id: 'defi2', xpValue: 100, requires: [] },
        { id: 'defi3', xpValue: 100, requires: [] },
        { id: 'defi4', xpValue: 100, requires: [] },
    ],
    m47: [ // Autonomie quotidienne
        { id: 'defi1', xpValue: 100, requires: [] },
        { id: 'defi2', xpValue: 100, requires: [] },
        { id: 'defi3', xpValue: 100, requires: [] },
        { id: 'defi4', xpValue: 100, requires: [] },
    ],
};

// --- Logique de Transformation des Données ---

/**
 * Récupère les modules avec la progression réelle de l'utilisateur.
 */
export const fetchModulesWithProgress = async (userId: string): Promise<Module[]> => {
    // 1. Récupérer la progression réelle depuis Supabase
    const { data: dbProgress, error } = await supabase
        .from('explorer_progress')
        .select('*')
        .eq('user_id', userId);
        
    if (error) {
        console.error("Erreur Supabase lors du fetch:", error);
        // En cas d'erreur, retourner une liste vide pour ne pas bloquer l'app
        // On continue avec une progression vide
    }
    
    // Convertir les données de la DB en un Map pour un accès rapide
    const progressMap = new Map<string, ProgressDBItem>();
    if (dbProgress) {
        dbProgress.forEach((item: any) => {
            const key = `${item.module_id}-${item.defi_id}`;
            progressMap.set(key, item);
        });
    }

    // 2. Construire la liste finale des modules selon MODULE_DISPLAY_ORDER
    const modules = MODULE_DISPLAY_ORDER.map(moduleId => {
        const module = BASE_MODULE_DATA_SIM.find(m => m.id === moduleId);
        if (!module) return null;
        
        const baseDefis = BASE_DEFIS_SIM[module.id] || [];
        let completedDefis = 0;
        let totalXP = 0;

        const defis: Defi[] = baseDefis.map((baseDefi) => {
            const key = `${module.id}-${baseDefi.id}`;
            const progress = progressMap.get(key);
            
            // Obtenir le titre traduit depuis i18n
            const defiKey = `${module.id}.${baseDefi.id}.titre`;
            const translatedTitle = i18n.t(defiKey);
            
            // Si la traduction existe, utiliser le titre traduit, sinon fallback
            let title = translatedTitle !== defiKey 
                ? translatedTitle 
                : `${i18n.t('defi.title')} ${baseDefi.id.replace('defi', '')}`;

            
            let status: DefiStatus = 'locked';
            
            if (progress) {
                // Si une entrée existe dans la DB, c'est au moins soumis/terminé
                status = progress.status as DefiStatus;
                if (status === 'completed') {
                    completedDefis++;
                    totalXP += baseDefi.xpValue;
                }
            } else {
                // Logique de déblocage :
                const isFirstDefi = baseDefi.requires.length === 0;
                const requiredDefisCompleted = baseDefi.requires.every((requiredId: string) => 
                    progressMap.get(`${module.id}-${requiredId}`)?.status === 'completed'
                );
                
                if (module.isUnlocked && (isFirstDefi || requiredDefisCompleted)) {
                    status = 'unlocked';
                }
            }

            return {
                id: baseDefi.id,
                title,
                xpValue: baseDefi.xpValue,
                status,
            };
        });

        const completionRate = baseDefis.length > 0 ? (completedDefis / baseDefis.length) : 0;
        
        return {
            id: module.id,
            title: i18n.t(`modules.${module.id}`),
            description: i18n.t(`modules.${module.id}_desc`),
            isUnlocked: module.isUnlocked,
            defis,
            completionRate,
            totalXP,
        };
    }).filter((m): m is Module => m !== null);
    
    // Simuler le temps de chargement pour le confort de développement
    await new Promise(resolve => setTimeout(resolve, 300));

    return modules;
};

// --- Nouvelle Fonction de Sauvegarde ---

/**
 * Sauvegarde la progression d'un défi spécifique pour l'utilisateur.
 * NOUVEAU : Intègre l'AI Validator pour feedback automatique
 */
export const saveDefiProgress = async (
    userId: string, 
    moduleId: string, 
    defiId: string, 
    responseText: string = '',
    evaluationStatus: 'VALIDE' | 'SOUMIS' | 'COMPLETION_IMMEDIATE' = 'SOUMIS',
    xpValue: number = 100,
    imageUrl?: string | null
): Promise<{
    success: boolean;
    aiValidated?: boolean;
    aiFeedback?: string;
    aiScore?: number;
    finalStatus?: string;
}> => {
    if (!userId || userId === 'sim_explorer' || userId.startsWith('sim-')) {
        console.warn("Tentative de sauvegarde sans ID utilisateur réel.");
        return { success: false };
    }
    
    // Déterminer si c'est une nouvelle soumission ou une re-soumission
    const { data: existing } = await supabase
        .from('explorer_progress')
        .select('attempt_count')
        .eq('user_id', userId)
        .eq('module_id', moduleId)
        .eq('defi_id', defiId)
        .maybeSingle();
    
    const attemptCount = existing ? (existing.attempt_count || 1) + 1 : 1;
    
    // 🤖 NOUVEAU : Vérifier si l'AI est activée pour cet explorateur
    let finalEvaluationStatus = evaluationStatus;
    
    // Vérifier si c'est un défi texte (pas un quiz) et appeler l'IA
    // Seuil: minimum 3 caractères pour éviter les réponses vides
    const isTextDefi = responseText && responseText.trim().length >= 3;
    
    // ✨ LOGIQUE :
    // - Quiz (pas de texte) : Valider immédiatement si VALIDE ou COMPLETION_IMMEDIATE
    // - Texte : Laisser l'IA décider (initialiser à 'submitted')
    let finalStatus = isTextDefi 
        ? 'submitted' // Les défis texte attendent l'IA
        : ((evaluationStatus === 'VALIDE' || evaluationStatus === 'COMPLETION_IMMEDIATE') ? 'completed' : 'submitted');
    
    let finalXpEarned = (evaluationStatus === 'VALIDE' || evaluationStatus === 'COMPLETION_IMMEDIATE') && !isTextDefi
        ? xpValue 
        : 0;
    
    let aiFeedback: string | null = null;
    let feedbackSource = 'manual';
    let aiScore: number | undefined = undefined; // Capturer le score IA
    
    console.log(`🔍 [saveDefiProgress] Défi ${moduleId}/${defiId}`);
    console.log(`   - evaluationStatus: ${evaluationStatus}`);
    console.log(`   - isTextDefi: ${isTextDefi} (longueur: ${responseText?.length || 0})`);
    console.log(`   - finalStatus initial: ${finalStatus}`);
    
    // IMPORTANT : L'IA doit analyser TOUS les défis texte, même en mode autonome (COMPLETION_IMMEDIATE)
    if (isTextDefi && (evaluationStatus === 'SOUMIS' || evaluationStatus === 'COMPLETION_IMMEDIATE')) {
        console.log(`🤖 [saveDefiProgress] Tentative d'appel à l'IA...`);
        try {
            // Charger dynamiquement le service AI (pour éviter erreur si module manquant)
            const { isAIValidationEnabled, generateAIFeedback } = await import('./aiValidatorService');
            
            const aiEnabled = await isAIValidationEnabled(userId);
            
            console.log(`   - AI enabled: ${aiEnabled}`);
            
            if (aiEnabled) {
                console.log('🤖 AI validation activée, génération du feedback...');
                
                // Récupérer le profil explorateur pour le nom et le niveau d'âge
                const { data: explorerData } = await supabase
                    .from('explorers')
                    .select('name, age_level')
                    .eq('explorer_uuid', userId)
                    .single();
                
                // IMPORTANT : Utiliser la langue ACTUELLE de l'interface
                const currentLanguage = i18n.language.startsWith('fr') ? 'fr' : 'en';
                
                // Récupérer les informations du défi depuis i18n
                const defiTitle = i18n.t(`${moduleId}.${defiId}.titre`) || `Défi ${defiId}`;
                const defiDescription = i18n.t(`${moduleId}.${defiId}.defi`) || '';
                
                // Appeler l'AI pour générer un feedback (texte + image si fournie)
                // Le niveau d'âge adapte les critères d'évaluation et le ton
                const aiResponse = await generateAIFeedback({
                    explorerId: userId,
                    moduleId,
                    defiId,
                    defiTitle,
                    defiDescription,
                    explorerResponse: responseText,
                    explorerName: explorerData?.name || 'Explorateur',
                    language: currentLanguage, // Langue de l'interface
                    imageUrl: imageUrl, // Image jointe (si fournie)
                    ageLevel: explorerData?.age_level || 'explorer', // Niveau d'âge pour adapter l'évaluation
                });
                
                // Décision de validation basée sur l'analyse de l'IA
                console.log(`📊 Score IA: ${aiResponse.score}/5, Confiance: ${aiResponse.confidence}%`);
                
                if (aiResponse.shouldValidate) {
                    // L'AI valide : réponse de qualité suffisante
                    finalEvaluationStatus = 'VALIDE';
                    finalStatus = 'completed';
                    finalXpEarned = xpValue;
                    aiFeedback = aiResponse.feedback;
                    aiScore = aiResponse.score; // Capturer le score
                    feedbackSource = 'ai';
                    
                    console.log(`✅ AI a validé le défi (score: ${aiResponse.score}/5, confiance: ${aiResponse.confidence}%)`);
                } else if (!aiResponse.shouldValidate || aiResponse.score < 4) {
                    // L'AI refuse : réponse insuffisante → demander révision
                    finalEvaluationStatus = 'REVISION_DEMANDEE';
                    finalStatus = 'submitted';
                    finalXpEarned = 0;
                    aiFeedback = aiResponse.feedback;
                    aiScore = aiResponse.score; // Capturer le score
                    feedbackSource = 'ai';
                    
                    console.log(`❌ AI refuse la validation (score: ${aiResponse.score}/5) - Révision demandée`);
                } else {
                    // L'AI n'est pas assez confiante → laisser au mentor
                    aiFeedback = aiResponse.feedback;
                    aiScore = aiResponse.score; // Capturer le score
                    feedbackSource = 'ai';
                    console.log(`⚠️ AI pas assez confiante (${aiResponse.confidence}%), laisse au mentor`);
                }
            } else {
                console.log('👤 AI désactivée, validation manuelle par le mentor');
            }
        } catch (error) {
            console.error('❌ Erreur AI validation:', error);
            // En cas d'erreur AI, ne pas valider automatiquement
            console.log('⚠️ L\'IA n\'a pas pu analyser le défi. Le système bascule en mode manuel.');
            // On laisse les valeurs par défaut (pas de validation automatique)
        }
    } else {
        console.log(`⏭️ [saveDefiProgress] Pas d'appel IA (isTextDefi: ${isTextDefi}, status: ${evaluationStatus})`);
    }
    
    console.log(`💾 [saveDefiProgress] Sauvegarde avec statut final: ${finalStatus}, XP: ${finalXpEarned}, eval: ${finalEvaluationStatus}`);
    
    // 1. Déterminer les données à insérer ou mettre à jour
    const progressData: any = {
        user_id: userId,
        module_id: moduleId,
        defi_id: defiId,
        status: finalStatus,
        xp_earned: finalXpEarned,
        completed_at: new Date().toISOString(),
        response_text: responseText,
        evaluation_status: finalEvaluationStatus,
        attempt_count: attemptCount,
        mentor_comment: aiFeedback, // Stocke le feedback AI comme commentaire initial
        ai_feedback: aiFeedback, // Stocke aussi dans la colonne dédiée
        feedback_source: feedbackSource,
    };
    
    // Ajouter l'URL de l'image si fournie
    if (imageUrl) {
        progressData.image_url = imageUrl;
    }
    
    // 2. Utiliser upsert pour insérer ou mettre à jour si l'entrée existe déjà
    const { data, error } = await supabase
        .from('explorer_progress')
        .upsert(progressData, { 
            onConflict: 'user_id,module_id,defi_id',
        });

    if (error) {
        console.error("Erreur Supabase lors de la sauvegarde:", error);
        return { success: false };
    }
    
    console.log(`Progression enregistrée pour ${moduleId}/${defiId} avec statut ${finalStatus} (${feedbackSource}).`);
    
    // Retourner les infos pour que l'UI puisse réagir
    return {
        success: true,
        aiValidated: finalStatus === 'completed',
        aiFeedback: aiFeedback || undefined,
        aiScore: aiScore, // Retourner le score capturé
        finalStatus,
    };
};

// --- Fonctions de Gestion des Explorateurs ---

/**
 * Génère un PIN à 4 chiffres.
 */
const generatePin = () => {
    return Math.floor(1000 + Math.random() * 9000).toString();
};

/**
 * Récupère la liste des explorateurs liés à un mentor.
 */
export const fetchMentorExplorers = async (mentorId: string): Promise<ExplorerProfile[]> => {
    const { data, error } = await supabase
        .from('explorers')
        .select('*')
        .eq('mentor_id', mentorId)
        .eq('is_active', true)
        .order('name', { ascending: true });
        
    if (error) {
        console.error("Erreur Supabase lors du fetch des Explorateurs:", error);
        return [];
    }
    
    return data as ExplorerProfile[]; 
};

/**
 * Connecte l'explorateur en vérifiant le Nom et le PIN contre la table 'explorers'.
 */
export const loginExplorerByPin = async (name: string, pin: string): Promise<ExplorerProfile | null> => {
    console.log('🔍 Tentative de connexion avec:', { name, pin });
    
    const { data, error } = await supabase
        .from('explorers')
        .select('*')
        .eq('name', name)
        .eq('pin_code', pin)
        .eq('is_active', true)
        .maybeSingle();
        
    console.log('📊 Résultat de la recherche:', { data, error });
        
    if (error) {
        console.error("Échec de la connexion Explorateur:", error);
        return null;
    }

    if (data) {
        console.log('✅ Compte trouvé!', data);
    } else {
        console.log('❌ Aucun compte trouvé');
    }

    return data as ExplorerProfile | null;
};

/**
 * Met à jour le genre d'un explorateur existant.
 */
export const updateExplorerGender = async (explorerId: string, gender: 'male' | 'female'): Promise<boolean> => {
    const { error } = await supabase
        .from('explorers')
        .update({ gender })
        .eq('explorer_uuid', explorerId);
    
    if (error) {
        console.error("Échec de la mise à jour du genre:", error);
        return false;
    }
    return true;
};

/**
 * NOUVEAU: Crée un explorateur solo (sans mentor).
 */
export const createSoloExplorer = async (name: string, pin: string, ageLevel?: AgeLevel, gender?: 'male' | 'female'): Promise<ExplorerProfile | null> => {
    // Vérifier si la combinaison NOM + PIN existe déjà
    const { data: duplicateExists } = await supabase
        .from('explorers')
        .select('name, pin_code')
        .eq('name', name)
        .eq('pin_code', pin)
        .maybeSingle();
    
    if (duplicateExists) {
        // Pas une erreur critique, juste un cas de validation
        console.log("ℹ️ Ce nom avec ce PIN existe déjà");
        return null; // La combinaison nom+PIN est déjà prise
    }
    
    // Créer le nouvel explorateur solo avec son niveau d'âge et genre
    const { data, error } = await supabase
        .from('explorers')
        .insert({
            name,
            pin_code: pin,
            mentor_id: null,
            is_solo: true,
            is_active: true,
            xp_total: 0,
            age_level: ageLevel || 'explorer',
            gender: gender || 'male',
        })
        .select()
        .single();
    
    if (error) {
        console.error("Échec de la création d'explorateur solo:", error);
        return null;
    }

    return data as ExplorerProfile;
};

/**
 * NOUVEAU: Récupère le profil complet d'un explorateur par son UUID.
 */
export const getExplorerProfile = async (explorerUuid: string): Promise<ExplorerProfile | null> => {
    const { data, error } = await supabase
        .from('explorers')
        .select('*')
        .eq('explorer_uuid', explorerUuid)
        .maybeSingle();
    
    if (error) {
        console.error("Échec de la récupération du profil explorateur:", error);
        return null;
    }

    return data as ExplorerProfile | null;
};

/**
 * NOUVEAU: Lie un explorateur solo existant à un mentor.
 * Permet de passer de mode autonome à mode supervisé sans perdre la progression.
 */
export const linkExistingExplorer = async (
    explorerName: string, 
    explorerPin: string, 
    mentorId: string
): Promise<ExplorerProfile | null> => {
    // 1. Vérifier que l'explorateur existe et que le PIN est correct
    const { data: explorer, error: findError } = await supabase
        .from('explorers')
        .select('*')
        .eq('name', explorerName)
        .eq('pin_code', explorerPin)
        .eq('is_active', true)
        .maybeSingle();
    
    if (findError || !explorer) {
        // Pas une erreur critique, juste un cas normal (mauvais nom/PIN)
        console.log("ℹ️ Explorateur non trouvé ou PIN incorrect");
        return null;
    }
    
    // 2. Vérifier que l'explorateur n'a pas déjà un mentor
    if (explorer.mentor_id && !explorer.is_solo) {
        console.log("ℹ️ Cet explorateur a déjà un mentor");
        return null;
    }
    
    // 3. Lier l'explorateur au mentor
    const { data: updated, error: updateError } = await supabase
        .from('explorers')
        .update({
            mentor_id: mentorId,
            is_solo: false,
        })
        .eq('explorer_uuid', explorer.explorer_uuid)
        .select()
        .single();
    
    if (updateError) {
        console.error("Échec de la liaison explorateur-mentor:", updateError);
        return null;
    }

    return updated as ExplorerProfile;
};

/**
 * Récupère la progression complète pour un Explorateur donné (par son UUID).
 */
export const fetchExplorerProgress = async (explorerUuid: string): Promise<ExplorerProgressItem[]> => {
    const { data: dbProgress, error } = await supabase
        .from('explorer_progress')
        .select('*')
        .eq('user_id', explorerUuid)
        .order('completed_at', { ascending: false });

    if (error) {
        console.error("Erreur Supabase lors du fetch de la progression Explorateur:", error);
        return [];
    }
    
    return dbProgress.map(item => ({
        id: item.id,
        moduleId: item.module_id,
        defiId: item.defi_id,
        status: item.status as 'completed' | 'submitted',
        xpEarned: item.xp_earned || 0,
        completedAt: item.completed_at,
        responseText: item.response_text,
        mentorComment: item.mentor_comment,
        evaluationStatus: item.evaluation_status,
        attemptCount: item.attempt_count || 1,
    })) as ExplorerProgressItem[];
};

/**
 * Crée un nouveau profil Explorateur pour le mentor actuel.
 */
export const createExplorerProfile = async (mentorId: string, name: string): Promise<ExplorerProfile> => {
    if (!mentorId) throw new Error("ID Mentor manquant.");
    
    const newPin = generatePin();
    
    const { data, error } = await supabase
        .from('explorers')
        .insert({
            mentor_id: mentorId,
            name: name,
            pin_code: newPin,
        })
        .select()
        .single();

    if (error) {
        console.error("Erreur Supabase lors de la création de l'Explorateur:", error);
        throw new Error("Impossible de créer le profil Explorateur.");
    }
    
    return data as ExplorerProfile;
};

/**
 * Délie un explorateur du mentor (met mentor_id à NULL).
 * L'explorateur devient autonome et peut être relié à un autre mentor plus tard.
 */
export const unlinkExplorer = async (explorerUuid: string): Promise<boolean> => {
    const { error } = await supabase
        .from('explorers')
        .update({ mentor_id: null, is_solo: true })
        .eq('explorer_uuid', explorerUuid);

    if (error) {
        console.error("Erreur lors du délinkage de l'explorateur:", error);
        throw new Error("Impossible de délier l'explorateur.");
    }
    
    return true;
};

/**
 * Supprime définitivement un explorateur et toutes ses données.
 * À utiliser avec précaution !
 */
export const deleteExplorer = async (explorerUuid: string): Promise<boolean> => {
    // D'abord supprimer la progression
    await supabase
        .from('explorer_progress')
        .delete()
        .eq('user_id', explorerUuid);
    
    // Supprimer les réponses aux défis quotidiens
    await supabase
        .from('daily_challenge_responses')
        .delete()
        .eq('explorer_id', explorerUuid);
    
    // Supprimer les stats speed drill
    await supabase
        .from('speed_drill_stats')
        .delete()
        .eq('explorer_id', explorerUuid);
    
    // Enfin supprimer l'explorateur
    const { error } = await supabase
        .from('explorers')
        .delete()
        .eq('explorer_uuid', explorerUuid);

    if (error) {
        console.error("Erreur lors de la suppression de l'explorateur:", error);
        throw new Error("Impossible de supprimer l'explorateur.");
    }
    
    return true;
};

/**
 * Récupère la progression d'un défi spécifique pour un explorateur.
 */
export const fetchExplorerProgressForDefi = async (
    userId: string,
    moduleId: string,
    defiId: string
): Promise<ExplorerProgressItem | null> => {
    const { data, error } = await supabase
        .from('explorer_progress')
        .select('*')
        .eq('user_id', userId)
        .eq('module_id', moduleId)
        .eq('defi_id', defiId)
        .maybeSingle();

    if (error) {
        if (error.code === 'PGRST116') { // No rows returned
            return null;
        }
        console.error("Erreur Supabase lors du fetch du défi spécifique:", error);
        return null;
    }

    // IMPORTANT: data peut être null si aucun résultat
    if (!data) {
        return null;
    }

    return {
        id: data.id,
        moduleId: data.module_id,
        defiId: data.defi_id,
        status: data.status as 'completed' | 'submitted',
        xpEarned: data.xp_earned || 0,
        completedAt: data.completed_at,
        responseText: data.response_text,
        mentorComment: data.mentor_comment,
        evaluationStatus: data.evaluation_status,
        attemptCount: data.attempt_count || 1,
    };
};

/**
 * Valide un défi soumis par un explorateur (mentor).
 */
export const validateDefi = async (
    progressId: number,
    mentorComment: string,
    xpValue: number = 100
): Promise<void> => {
    const { error } = await supabase
        .from('explorer_progress')
        .update({
            evaluation_status: 'VALIDE',
            status: 'completed',
            mentor_comment: mentorComment,
            xp_earned: xpValue,
        })
        .eq('id', progressId);

    if (error) {
        console.error("Erreur lors de la validation du défi:", error);
        throw new Error("Impossible de valider le défi.");
    }
};

/**
 * Demande une révision à l'explorateur (mentor).
 */
export const requestRevision = async (
    progressId: number,
    mentorComment: string
): Promise<void> => {
    const { error } = await supabase
        .from('explorer_progress')
        .update({
            evaluation_status: 'REVISION_DEMANDEE',
            status: 'submitted',
            mentor_comment: mentorComment,
        })
        .eq('id', progressId);

    if (error) {
        console.error("Erreur lors de la demande de révision:", error);
        throw new Error("Impossible de demander une révision.");
    }
};

// --- Logique de Badges Sophistiqués (Gamification) ---

export interface EarnedBadge extends BadgeConfig {
    earned: boolean;
    earnedAt?: string;
    progress?: number; // Pour les badges à progression (0-100)
    currentLevel?: number; // Pour les badges à niveaux
}

/**
 * Calcule le nombre de jours consécutifs d'activité
 * basé sur les défis complétés
 */
const getConsecutiveDays = (completedDefis: ExplorerProgressItem[]): number => {
    if (completedDefis.length === 0) return 0;
    
    // Créer un Set de dates uniques (format YYYY-MM-DD)
    const uniqueDates = new Set<string>();
    completedDefis.forEach(d => {
        if (d.completedAt) {
            const date = new Date(d.completedAt);
            uniqueDates.add(date.toISOString().split('T')[0]);
        }
    });
    
    if (uniqueDates.size === 0) return 0;
    
    // Trier les dates
    const sortedDates = Array.from(uniqueDates).sort();
    
    // Compter les jours consécutifs en partant d'aujourd'hui
    const today = new Date().toISOString().split('T')[0];
    let consecutiveDays = 0;
    let currentDate = new Date(today);
    
    // Vérifier si aujourd'hui ou hier a une activité
    const todayStr = currentDate.toISOString().split('T')[0];
    const yesterday = new Date(currentDate);
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];
    
    if (!uniqueDates.has(todayStr) && !uniqueDates.has(yesterdayStr)) {
        return 0; // Pas d'activité récente, streak cassé
    }
    
    // Commencer le comptage
    if (uniqueDates.has(todayStr)) {
        consecutiveDays = 1;
        currentDate.setDate(currentDate.getDate() - 1);
    } else {
        currentDate = yesterday;
        consecutiveDays = 1;
        currentDate.setDate(currentDate.getDate() - 1);
    }
    
    // Remonter dans le temps
    while (uniqueDates.has(currentDate.toISOString().split('T')[0])) {
        consecutiveDays++;
        currentDate.setDate(currentDate.getDate() - 1);
    }
    
    return consecutiveDays;
};

/**
 * Calcule tous les badges avec leur statut (gagné/non gagné)
 * et détecte les nouveaux badges débloqués
 */
export const calculateAdvancedBadges = async (
    userId: string,
    progressItems: ExplorerProgressItem[],
    speedDrillSessions?: SpeedDrillSession[]
): Promise<{
    badges: EarnedBadge[];
    newlyUnlocked: EarnedBadge[];
}> => {
    const earnedBadgeIds: string[] = [];
    const newlyUnlocked: EarnedBadge[] = [];
    
    // Protection contre progressItems undefined
    const safeProgressItems = progressItems || [];
    
    // Récupérer les badges déjà débloqués depuis la base
    const previouslyEarned = await getEarnedBadgeIds(userId);
    
    // NOUVEAU: Récupérer les badges déjà AFFICHÉS à l'écran (côté client)
    const displayedBadgesKey = `displayed_badges_${userId}`;
    const displayedBadgesJson = await AsyncStorage.getItem(displayedBadgesKey);
    const displayedBadges: string[] = displayedBadgesJson ? JSON.parse(displayedBadgesJson) : [];
    
    // Calculer les modules complétés (TOUS les défis du module doivent être complétés)
    const allModuleIds = ['m1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7', 'm8', 'm9', 'm10', 'm11', 'm12', 'm13', 'm14', 'm15', 'm16', 'm17', 'm18', 'm19'];
    const completedModules = allModuleIds.filter(moduleId => {
        const defisInModule = BASE_DEFIS_SIM[moduleId] || [];
        const completedDefisInModule = safeProgressItems.filter(p => 
            p.moduleId === moduleId && p.status === 'completed'
        );
        // Un module est complété si TOUS ses défis sont complétés
        return completedDefisInModule.length >= defisInModule.length && defisInModule.length > 0;
    }).length;
    
    // Calculer les défis complétés avec timestamps
    const completedDefis = safeProgressItems.filter(item => item.status === 'completed');
    
    // Vérifier chaque badge du catalogue
    const badges: EarnedBadge[] = BADGE_CATALOG.map(badge => {
        let earned = false;
        let badgeProgress = 0;

        switch (badge.id) {
            // BADGES DE COMPLÉTION
            case 'first_module':
                earned = completedModules >= 1;
                badgeProgress = completedModules >= 1 ? 100 : (completedModules * 100);
                break;
                
            case 'five_modules':
                earned = completedModules >= 5;
                badgeProgress = Math.min(100, (completedModules / 5) * 100);
                break;
                
            case 'all_modules':
                earned = completedModules >= 19;
                badgeProgress = Math.min(100, (completedModules / 19) * 100);
                break;
            
            // BADGES DE VITESSE (calculés avec speedDrillSessions)
            case 'speed_drill_10':
                if (speedDrillSessions) {
                    earned = speedDrillSessions.some(s => s.score === 10 && s.time_seconds <= 30);
                }
                break;
                
            case 'speed_drill_20':
                if (speedDrillSessions) {
                    earned = speedDrillSessions.some(s => s.score === 10 && s.time_seconds <= 20);
                }
                break;
                
            case 'speed_drill_15':
                if (speedDrillSessions) {
                    earned = speedDrillSessions.some(s => s.score === 10 && s.time_seconds <= 15);
                }
                break;
                
            case 'speed_drill_master': {
                if (speedDrillSessions) {
                    const operations = ['Multiplication', 'Division', 'Addition', 'Subtraction'];
                    const perfectInAll = operations.every(op => 
                        speedDrillSessions.some(s => 
                            s.operation_type === op && s.score === 10 && s.time_seconds <= 20
                        )
                    );
                    earned = perfectInAll;
                    const count = operations.filter(op => 
                        speedDrillSessions.some(s => 
                            s.operation_type === op && s.score === 10 && s.time_seconds <= 20
                        )
                    ).length;
                    badgeProgress = (count / 4) * 100;
                }
                break;
            }
            
            // BADGES DE PRÉCISION
            case 'accuracy_95': {
                if (speedDrillSessions && speedDrillSessions.length >= 10) {
                    const last10 = speedDrillSessions.slice(-10);
                    const avgAccuracy = last10.reduce((sum, s) => sum + s.accuracy, 0) / 10;
                    earned = avgAccuracy >= 95;
                    badgeProgress = Math.min(100, avgAccuracy);
                }
                break;
            }
                
            case 'accuracy_100': {
                if (speedDrillSessions) {
                    let consecutivePerfect = 0;
                    for (let i = speedDrillSessions.length - 1; i >= 0; i--) {
                        if (speedDrillSessions[i].accuracy === 100) {
                            consecutivePerfect++;
                            if (consecutivePerfect >= 5) break;
                        } else {
                            break;
                        }
                    }
                    earned = consecutivePerfect >= 5;
                    badgeProgress = Math.min(100, (consecutivePerfect / 5) * 100);
                }
                break;
            }
            
            // BADGES SPÉCIAUX
            case 'early_bird': {
                const earlyDefis = completedDefis.filter(d => {
                    const hour = new Date(d.completedAt).getHours();
                    return hour < 8;
                });
                earned = earlyDefis.length >= 10;
                badgeProgress = Math.min(100, (earlyDefis.length / 10) * 100);
                break;
            }
                
            case 'night_owl': {
                const lateDefis = completedDefis.filter(d => {
                    const hour = new Date(d.completedAt).getHours();
                    return hour >= 22;
                });
                earned = lateDefis.length >= 10;
                badgeProgress = Math.min(100, (lateDefis.length / 10) * 100);
                break;
            }
                
            case 'perfectionist': {
                // Tous les modules avec 100% (tous les défis complétés)
                const allModuleIdsForPerfect = ['m1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7', 'm8', 'm9', 'm10', 'm11', 'm12', 'm13', 'm14', 'm15', 'm16', 'm17', 'm18', 'm19'];
                const perfectModules = allModuleIdsForPerfect.filter(mid => {
                    const defisInModuleConfig = BASE_DEFIS_SIM[mid] || [];
                    const totalDefisInModule = defisInModuleConfig.length;
                    const completedDefisInModule = safeProgressItems.filter((p: ExplorerProgressItem) => 
                        p.moduleId === mid && p.status === 'completed'
                    );
                    // Un module est parfait si TOUS ses défis sont complétés
                    return totalDefisInModule > 0 && completedDefisInModule.length >= totalDefisInModule;
                });
                earned = perfectModules.length === 19;
                badgeProgress = Math.min(100, (perfectModules.length / 19) * 100);
                break;
            }
            
            // ===== BADGES M12 (MODULE GRATUIT) - MICRO-BADGES PAR DÉFI =====
            // 🎁 Stratégie d'engagement : badge immédiat à chaque défi
            case 'm12_defi1': {
                const m12d1 = safeProgressItems.find(p => p.moduleId === 'm12' && p.defiId === 'defi1' && p.status === 'completed');
                earned = !!m12d1;
                badgeProgress = earned ? 100 : 0;
                break;
            }
                
            case 'm12_defi2': {
                const m12d2 = safeProgressItems.find(p => p.moduleId === 'm12' && p.defiId === 'defi2' && p.status === 'completed');
                earned = !!m12d2;
                badgeProgress = earned ? 100 : 0;
                break;
            }
                
            case 'm12_defi3': {
                const m12d3 = safeProgressItems.find(p => p.moduleId === 'm12' && p.defiId === 'defi3' && p.status === 'completed');
                earned = !!m12d3;
                badgeProgress = earned ? 100 : 0;
                break;
            }
                
            case 'm12_defi4': {
                const m12d4 = safeProgressItems.find(p => p.moduleId === 'm12' && p.defiId === 'defi4' && p.status === 'completed');
                earned = !!m12d4;
                badgeProgress = earned ? 100 : 0;
                break;
            }
            
            // Badge MASTER M12 (après les 4 défis)
            case 'module_m12': {
                const m12Defis = safeProgressItems.filter(p => p.moduleId === 'm12' && p.status === 'completed');
                earned = m12Defis.length >= 4;
                badgeProgress = Math.min(100, (m12Defis.length / 4) * 100);
                break;
            }
            
            // ===== BADGES MODULES PREMIUM (M13-M19) =====
            // Pas de micro-badges, uniquement badge de module
                
            case 'module_m13': {
                const m13Defis = safeProgressItems.filter(p => p.moduleId === 'm13' && p.status === 'completed');
                earned = m13Defis.length >= 4;
                badgeProgress = Math.min(100, (m13Defis.length / 4) * 100);
                break;
            }
                
            case 'module_m14': {
                const m14Defis = safeProgressItems.filter(p => p.moduleId === 'm14' && p.status === 'completed');
                earned = m14Defis.length >= 4;
                badgeProgress = Math.min(100, (m14Defis.length / 4) * 100);
                break;
            }
                
            case 'module_m15': {
                const m15Defis = safeProgressItems.filter(p => p.moduleId === 'm15' && p.status === 'completed');
                earned = m15Defis.length >= 4;
                badgeProgress = Math.min(100, (m15Defis.length / 4) * 100);
                break;
            }
                
            case 'module_m16': {
                const m16Defis = safeProgressItems.filter(p => p.moduleId === 'm16' && p.status === 'completed');
                earned = m16Defis.length >= 4;
                badgeProgress = Math.min(100, (m16Defis.length / 4) * 100);
                break;
            }
                
            case 'module_m17': {
                const m17Defis = safeProgressItems.filter(p => p.moduleId === 'm17' && p.status === 'completed');
                earned = m17Defis.length >= 4;
                badgeProgress = Math.min(100, (m17Defis.length / 4) * 100);
                break;
            }
                
            case 'module_m18': {
                const m18Defis = safeProgressItems.filter(p => p.moduleId === 'm18' && p.status === 'completed');
                earned = m18Defis.length >= 4;
                badgeProgress = Math.min(100, (m18Defis.length / 4) * 100);
                break;
            }
                
            case 'module_m19': {
                const m19Defis = safeProgressItems.filter(p => p.moduleId === 'm19' && p.status === 'completed');
                earned = m19Defis.length >= 4;
                badgeProgress = Math.min(100, (m19Defis.length / 4) * 100);
                break;
            }
            
            // BADGE ULTIME : BLOC IA COMPLET
            case 'ai_master': {
                const aiModuleIds = ['m14', 'm15', 'm16', 'm17', 'm18', 'm19'];
                const completedAIModules = aiModuleIds.filter(mid => {
                    const defisInModuleConfig = BASE_DEFIS_SIM[mid] || [];
                    const totalDefisInModule = defisInModuleConfig.length;
                    const completedDefisInModule = safeProgressItems.filter((p: ExplorerProgressItem) => 
                        p.moduleId === mid && p.status === 'completed'
                    );
                    return totalDefisInModule > 0 && completedDefisInModule.length >= totalDefisInModule;
                });
                earned = completedAIModules.length === 6;
                badgeProgress = Math.min(100, (completedAIModules.length / 6) * 100);
                break;
            }
            
            // ===== BADGES MODULES M1-M11 =====
            case 'module_m1': {
                const m1Defis = safeProgressItems.filter(p => p.moduleId === 'm1' && p.status === 'completed');
                const m1Total = (BASE_DEFIS_SIM['m1'] || []).length || 4;
                earned = m1Defis.length >= m1Total;
                badgeProgress = Math.min(100, (m1Defis.length / m1Total) * 100);
                break;
            }
            case 'module_m2': {
                const m2Defis = safeProgressItems.filter(p => p.moduleId === 'm2' && p.status === 'completed');
                const m2Total = (BASE_DEFIS_SIM['m2'] || []).length || 4;
                earned = m2Defis.length >= m2Total;
                badgeProgress = Math.min(100, (m2Defis.length / m2Total) * 100);
                break;
            }
            case 'module_m3': {
                const m3Defis = safeProgressItems.filter(p => p.moduleId === 'm3' && p.status === 'completed');
                const m3Total = (BASE_DEFIS_SIM['m3'] || []).length || 4;
                earned = m3Defis.length >= m3Total;
                badgeProgress = Math.min(100, (m3Defis.length / m3Total) * 100);
                break;
            }
            case 'module_m4': {
                const m4Defis = safeProgressItems.filter(p => p.moduleId === 'm4' && p.status === 'completed');
                const m4Total = (BASE_DEFIS_SIM['m4'] || []).length || 4;
                earned = m4Defis.length >= m4Total;
                badgeProgress = Math.min(100, (m4Defis.length / m4Total) * 100);
                break;
            }
            case 'module_m5': {
                const m5Defis = safeProgressItems.filter(p => p.moduleId === 'm5' && p.status === 'completed');
                const m5Total = (BASE_DEFIS_SIM['m5'] || []).length || 4;
                earned = m5Defis.length >= m5Total;
                badgeProgress = Math.min(100, (m5Defis.length / m5Total) * 100);
                break;
            }
            case 'module_m6': {
                const m6Defis = safeProgressItems.filter(p => p.moduleId === 'm6' && p.status === 'completed');
                const m6Total = (BASE_DEFIS_SIM['m6'] || []).length || 4;
                earned = m6Defis.length >= m6Total;
                badgeProgress = Math.min(100, (m6Defis.length / m6Total) * 100);
                break;
            }
            case 'module_m7': {
                const m7Defis = safeProgressItems.filter(p => p.moduleId === 'm7' && p.status === 'completed');
                const m7Total = (BASE_DEFIS_SIM['m7'] || []).length || 4;
                earned = m7Defis.length >= m7Total;
                badgeProgress = Math.min(100, (m7Defis.length / m7Total) * 100);
                break;
            }
            case 'module_m8': {
                const m8Defis = safeProgressItems.filter(p => p.moduleId === 'm8' && p.status === 'completed');
                const m8Total = (BASE_DEFIS_SIM['m8'] || []).length || 4;
                earned = m8Defis.length >= m8Total;
                badgeProgress = Math.min(100, (m8Defis.length / m8Total) * 100);
                break;
            }
            case 'module_m9': {
                const m9Defis = safeProgressItems.filter(p => p.moduleId === 'm9' && p.status === 'completed');
                const m9Total = (BASE_DEFIS_SIM['m9'] || []).length || 4;
                earned = m9Defis.length >= m9Total;
                badgeProgress = Math.min(100, (m9Defis.length / m9Total) * 100);
                break;
            }
            case 'module_m10': {
                const m10Defis = safeProgressItems.filter(p => p.moduleId === 'm10' && p.status === 'completed');
                const m10Total = (BASE_DEFIS_SIM['m10'] || []).length || 4;
                earned = m10Defis.length >= m10Total;
                badgeProgress = Math.min(100, (m10Defis.length / m10Total) * 100);
                break;
            }
            case 'module_m11': {
                const m11Defis = safeProgressItems.filter(p => p.moduleId === 'm11' && p.status === 'completed');
                const m11Total = (BASE_DEFIS_SIM['m11'] || []).length || 4;
                earned = m11Defis.length >= m11Total;
                badgeProgress = Math.min(100, (m11Defis.length / m11Total) * 100);
                break;
            }
            
            // ===== BADGES MODULES M20-M47 =====
            case 'module_m20':
            case 'module_m21':
            case 'module_m22':
            case 'module_m23':
            case 'module_m24':
            case 'module_m25':
            case 'module_m26':
            case 'module_m27':
            case 'module_m28':
            case 'module_m29':
            case 'module_m30':
            case 'module_m31':
            case 'module_m32':
            case 'module_m33':
            case 'module_m34':
            case 'module_m35':
            case 'module_m36':
            case 'module_m37':
            case 'module_m38':
            case 'module_m39':
            case 'module_m40':
            case 'module_m41':
            case 'module_m42':
            case 'module_m43':
            case 'module_m44':
            case 'module_m45':
            case 'module_m46':
            case 'module_m47': {
                // Extraire l'ID du module (ex: 'module_m20' -> 'm20')
                const moduleIdFromBadge = badge.id.replace('module_', '');
                const moduleDefis = safeProgressItems.filter(p => p.moduleId === moduleIdFromBadge && p.status === 'completed');
                const moduleTotalDefis = (BASE_DEFIS_SIM[moduleIdFromBadge] || []).length || 4;
                earned = moduleDefis.length >= moduleTotalDefis;
                badgeProgress = Math.min(100, (moduleDefis.length / moduleTotalDefis) * 100);
                break;
            }
            
            // ===== BADGES STREAK =====
            case 'streak_3': {
                // Calculé via user_streaks table - approximation basée sur activité
                const recentDays3 = getConsecutiveDays(completedDefis);
                earned = recentDays3 >= 3;
                badgeProgress = Math.min(100, (recentDays3 / 3) * 100);
                break;
            }
            case 'streak_7': {
                const recentDays7 = getConsecutiveDays(completedDefis);
                earned = recentDays7 >= 7;
                badgeProgress = Math.min(100, (recentDays7 / 7) * 100);
                break;
            }
            case 'streak_30': {
                const recentDays30 = getConsecutiveDays(completedDefis);
                earned = recentDays30 >= 30;
                badgeProgress = Math.min(100, (recentDays30 / 30) * 100);
                break;
            }
            case 'streak_365': {
                const recentDays365 = getConsecutiveDays(completedDefis);
                earned = recentDays365 >= 365;
                badgeProgress = Math.min(100, (recentDays365 / 365) * 100);
                break;
            }
            
            // ===== BADGES DAILY CHALLENGES =====
            case 'daily_first': {
                // Compter les défis hebdo (daily_challenges complétés)
                const dailyChallengesCount = completedDefis.filter(d => d.source === 'daily_challenge').length;
                earned = dailyChallengesCount >= 1;
                badgeProgress = earned ? 100 : 0;
                break;
            }
            case 'daily_week': {
                const dailyWeekCount = completedDefis.filter(d => d.source === 'daily_challenge').length;
                earned = dailyWeekCount >= 7;
                badgeProgress = Math.min(100, (dailyWeekCount / 7) * 100);
                break;
            }
            case 'daily_month': {
                const dailyMonthCount = completedDefis.filter(d => d.source === 'daily_challenge').length;
                earned = dailyMonthCount >= 30;
                badgeProgress = Math.min(100, (dailyMonthCount / 30) * 100);
                break;
            }
            case 'daily_master': {
                const dailyMasterCount = completedDefis.filter(d => d.source === 'daily_challenge').length;
                earned = dailyMasterCount >= 100;
                badgeProgress = Math.min(100, (dailyMasterCount / 100) * 100);
                break;
            }
            
            // ===== BADGES PAR ÂGE =====
            case 'explorer_champion': {
                // Pour les 10-12 ans - modules M1-M11
                const explorerModules = ['m1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7', 'm8', 'm9', 'm10', 'm11'];
                const explorerDefis = completedDefis.filter(d => explorerModules.includes(d.moduleId));
                earned = explorerDefis.length >= 20;
                badgeProgress = Math.min(100, (explorerDefis.length / 20) * 100);
                break;
            }
            case 'challenger_champion': {
                // Pour les 13-15 ans - modules M12-M31
                const challengerModules = ['m12', 'm13', 'm14', 'm15', 'm16', 'm17', 'm18', 'm19', 'm20', 'm21', 'm22', 'm23', 'm24', 'm25', 'm26', 'm27', 'm28', 'm29', 'm30', 'm31'];
                const challengerDefis = completedDefis.filter(d => challengerModules.includes(d.moduleId));
                earned = challengerDefis.length >= 20;
                badgeProgress = Math.min(100, (challengerDefis.length / 20) * 100);
                break;
            }
            case 'leader_champion': {
                // Pour les 16-18 ans - modules M32-M47
                const leaderModules = ['m32', 'm33', 'm34', 'm35', 'm36', 'm37', 'm38', 'm39', 'm40', 'm41', 'm42', 'm43', 'm44', 'm45', 'm46', 'm47'];
                const leaderDefis = completedDefis.filter(d => leaderModules.includes(d.moduleId));
                earned = leaderDefis.length >= 20;
                badgeProgress = Math.min(100, (leaderDefis.length / 20) * 100);
                break;
            }
            
            // ===== BADGES SOCIAUX =====
            case 'mentor_favorite': {
                // Compter les feedbacks positifs du mentor (score >= 4/5)
                const positiveFeedbacks = safeProgressItems.filter(p => 
                    p.mentorScore && p.mentorScore >= 4
                ).length;
                earned = positiveFeedbacks >= 5;
                badgeProgress = Math.min(100, (positiveFeedbacks / 5) * 100);
                break;
            }
            case 'hall_of_fame': {
                // Sera vérifié côté leaderboard - pour l'instant basé sur XP élevé
                // Approximation: si plus de 5000 XP, probablement dans le top 10
                const totalXP = completedDefis.length * 50; // Approximation
                earned = totalXP >= 5000;
                badgeProgress = Math.min(100, (totalXP / 5000) * 100);
                break;
            }
            case 'helping_hand':
                // Feature communautaire non implémentée - badge manuel
                earned = false;
                badgeProgress = 0;
                break;
            
            // ===== BADGES SPÉCIAUX BONUS =====
            case 'weekend_warrior': {
                const weekendDefis = completedDefis.filter(d => {
                    const day = new Date(d.completedAt).getDay();
                    return day === 0 || day === 6; // Dimanche ou Samedi
                });
                earned = weekendDefis.length >= 10;
                badgeProgress = Math.min(100, (weekendDefis.length / 10) * 100);
                break;
            }
            case 'fast_learner': {
                // 5 modules en 30 jours
                const thirtyDaysAgo = new Date();
                thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
                const allModuleIdsForFast = ['m1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7', 'm8', 'm9', 'm10', 'm11', 'm12', 'm13', 'm14', 'm15', 'm16', 'm17', 'm18', 'm19'];
                const recentCompletedModules = allModuleIdsForFast.filter(mid => {
                    const defisInModuleConfig = BASE_DEFIS_SIM[mid] || [];
                    const totalDefisInModule = defisInModuleConfig.length;
                    const completedRecently = safeProgressItems.filter((p: ExplorerProgressItem) => 
                        p.moduleId === mid && 
                        p.status === 'completed' &&
                        new Date(p.completedAt) >= thirtyDaysAgo
                    );
                    return totalDefisInModule > 0 && completedRecently.length >= totalDefisInModule;
                }).length;
                earned = recentCompletedModules >= 5;
                badgeProgress = Math.min(100, (recentCompletedModules / 5) * 100);
                break;
            }
            case 'comeback_kid': {
                // Revenu après 7+ jours - vérifié via les dates des défis
                if (completedDefis.length >= 2) {
                    const sortedDates = completedDefis
                        .map(d => new Date(d.completedAt).getTime())
                        .sort((a, b) => a - b);
                    for (let i = 1; i < sortedDates.length; i++) {
                        const gap = (sortedDates[i] - sortedDates[i-1]) / (1000 * 60 * 60 * 24);
                        if (gap >= 7) {
                            earned = true;
                            break;
                        }
                    }
                }
                badgeProgress = earned ? 100 : 0;
                break;
            }
            
            // ===== BADGES COMPLETION AVANCÉS =====
            case 'quiz_master': {
                // 20 QCM réussis du premier coup
                const qcmDefis = safeProgressItems.filter(p => 
                    p.status === 'completed' && 
                    p.isQcm === true &&
                    p.attempts === 1
                );
                earned = qcmDefis.length >= 20;
                badgeProgress = Math.min(100, (qcmDefis.length / 20) * 100);
                break;
            }
            case 'writer_pro': {
                // 15 missions rédaction terminées
                const writingDefis = safeProgressItems.filter(p => 
                    p.status === 'completed' && 
                    p.isQcm === false
                );
                earned = writingDefis.length >= 15;
                badgeProgress = Math.min(100, (writingDefis.length / 15) * 100);
                break;
            }
            
            // ===== BADGES LÉGENDAIRES =====
            case 'grand_master':
                // Tous les badges débloqués
                // On ne peut pas vérifier ça ici car c'est circulaire
                // Ce badge sera attribué manuellement ou via un check séparé
                earned = false;
                badgeProgress = 0;
                break;
            case 'challenge_100':
                // 100 défis complétés au total
                earned = completedDefis.length >= 100;
                badgeProgress = Math.min(100, (completedDefis.length / 100) * 100);
                break;
        }
        
        // Détecter les nouveaux badges (jamais gagnés OU gagnés mais jamais affichés)
        if (earned) {
            earnedBadgeIds.push(badge.id);
            
            // Sauvegarder dans Supabase si nouveau badge
            // Nécessite: RLS policies configurées (voir earned_badges_rls.sql)
            if (!previouslyEarned.includes(badge.id)) {
                saveEarnedBadge(userId, badge.id);
            }
            
            // Si le badge n'a PAS encore été affiché à l'écran, l'ajouter aux nouveaux
            if (!displayedBadges.includes(badge.id)) {
                const translatedBadge = getTranslatedBadge(badge);
                const newBadge: EarnedBadge = { ...translatedBadge, earned, earnedAt: new Date().toISOString(), progress: badgeProgress };
                newlyUnlocked.push(newBadge);
            }
        }
        
        // Traduire le badge avant de le retourner
        const translatedBadge = getTranslatedBadge(badge);
        return { ...translatedBadge, earned, progress: badgeProgress };
    });
    
    // NOTE: On ne marque PAS comme "displayed" ici !
    // C'est fait dans ExplorerDashboardScreen après que l'utilisateur ferme la modal
    
    return { badges, newlyUnlocked };
};

// Marquer un badge comme "affiché" dans AsyncStorage (après fermeture de la modal)
export const markBadgeAsDisplayed = async (userId: string, badgeId: string): Promise<void> => {
    try {
        const displayedBadgesKey = `displayed_badges_${userId}`;
        const displayedBadgesJson = await AsyncStorage.getItem(displayedBadgesKey);
        const displayedBadges: string[] = displayedBadgesJson ? JSON.parse(displayedBadgesJson) : [];
        
        if (!displayedBadges.includes(badgeId)) {
            displayedBadges.push(badgeId);
            await AsyncStorage.setItem(displayedBadgesKey, JSON.stringify(displayedBadges));
        }
    } catch (error) {
        console.error('Erreur markBadgeAsDisplayed:', error);
    }
};

// Sauvegarder un badge débloqué dans la base
async function saveEarnedBadge(userId: string, badgeId: string) {
    try {
        // Utiliser upsert pour éviter les erreurs de duplication
        // onConflict spécifie la contrainte unique (user_id, badge_id)
        const { error } = await supabase
            .from('earned_badges')
            .upsert({
                user_id: userId,
                badge_id: badgeId,
                earned_at: new Date().toISOString(),
            }, {
                onConflict: 'user_id,badge_id',
                ignoreDuplicates: false // Met à jour earned_at si le badge existe déjà
            });
        
        if (error) console.error('Erreur sauvegarde badge:', error);
    } catch (err) {
        console.error('Erreur sauvegarde badge:', err);
    }
}

// Récupérer les IDs des badges déjà gagnés
async function getEarnedBadgeIds(userId: string): Promise<string[]> {
    try {
        const { data, error } = await supabase
            .from('earned_badges')
            .select('badge_id')
            .eq('user_id', userId);
        
        if (error) {
            console.error('Erreur récupération badges:', error);
            return [];
        }
        
        return data?.map(row => row.badge_id) || [];
    } catch (err) {
        console.error('Erreur récupération badges:', err);
        return [];
    }
}

/**
 * Vérifie rapidement si la complétion d'un défi débloquera un nouveau badge
 * SANS recalculer tous les badges (optimisation de performance)
 * 
 * @param userId - explorer_uuid de l'explorateur
 * @param moduleId - ID du module (ex: 'm12')
 * @param defiId - ID du défi (ex: 'defi1')
 * @returns true si un nouveau badge sera débloqué, false sinon
 */
export const willUnlockNewBadge = async (
    userId: string,
    moduleId: string,
    defiId: string
): Promise<boolean> => {
    try {
        // 1. Récupérer les badges déjà gagnés
        const earnedBadgeIds = await getEarnedBadgeIds(userId);
        
        // 2. Vérifier le badge micro du défi (uniquement pour M12)
        if (moduleId === 'm12') {
            const microBadgeId = `m12_${defiId}`; // Ex: 'm12_defi1'
            
            // Si le badge micro n'existe pas encore, on aura un nouveau badge
            if (!earnedBadgeIds.includes(microBadgeId)) {
                console.log(`✨ Nouveau badge détecté: ${microBadgeId}`);
                return true;
            }
        }
        
        // 3. Vérifier le badge module (si tous les défis du module sont complétés)
        const moduleBadgeId = `module_${moduleId}`; // Ex: 'module_m12'
        
        // Si le badge module n'existe pas encore, vérifier si on va le débloquer
        if (!earnedBadgeIds.includes(moduleBadgeId)) {
            // Récupérer tous les défis complétés pour ce module
            const { data: progressData, error } = await supabase
                .from('explorer_progress')
                .select('defi_id')
                .eq('user_id', userId)
                .eq('module_id', moduleId)
                .eq('status', 'completed');
            
            if (error) {
                console.error('Erreur vérification progression:', error);
                return false;
            }
            
            const completedDefiIds = progressData?.map(p => p.defi_id) || [];
            const defisConfig = BASE_DEFIS_SIM[moduleId] || [];
            const totalDefis = defisConfig.length;
            
            // Compter les défis déjà complétés + le défi en cours
            const completedCount = completedDefiIds.length;
            const willCompleteModule = completedCount + 1 >= totalDefis; // +1 pour le défi qu'on vient de compléter
            
            if (willCompleteModule) {
                console.log(`✨ Badge module détecté: ${moduleBadgeId}`);
                return true;
            }
        }
        
        // 4. Aucun nouveau badge
        console.log(`⚪ Aucun nouveau badge pour ${moduleId}/${defiId}`);
        return false;
        
    } catch (error) {
        console.error('Erreur willUnlockNewBadge:', error);
        // En cas d'erreur, on recharge par sécurité
        return true;
    }
};

// ANCIEN SYSTÈME (Rétro-compatibilité)
export const calculateBadges = (progress: ExplorerProgressItem[]): Badge[] => {
    const completedModules = new Set(
        progress
            .filter(item => item.status === 'completed')
            .map(item => item.moduleId)
    ).size;
    
    // Mapper vers l'ancien format
    const legacyBadges: Badge[] = [
        { id: 'first_step', title: 'Premier Pas', icon: '🌟', earned: completedModules >= 1 },
        { id: 'five_modules', title: 'Explorateur', icon: '🏆', earned: completedModules >= 5 },
        { id: 'all_modules', title: 'Maître', icon: '👑', earned: completedModules >= 11 },
    ];
    
    return legacyBadges;
};

// --- Système de Streaks (Jours Consécutifs) ---

export interface UserStreak {
    userId: string;
    currentStreak: number;
    longestStreak: number;
    lastActivityDate: string;
}

/**
 * Met à jour le streak de l'utilisateur (à appeler à chaque activité)
 */
export const updateUserStreak = async (userId: string): Promise<UserStreak | null> => {
    try {
        const { data, error } = await supabase.rpc('update_user_streak', {
            p_user_id: userId
        });
        
        if (error) {
            // Erreur silencieuse, retour par défaut
            return {
                userId,
                currentStreak: 1,
                longestStreak: 1,
                lastActivityDate: new Date().toISOString().split('T')[0],
            };
        }
        
        const { data: streakData, error: streakError } = await supabase
            .from('user_streaks')
            .select('*')
            .eq('user_id', userId)
            .maybeSingle();
        
        if (streakError || !streakData) {
            return {
                userId,
                currentStreak: 1,
                longestStreak: 1,
                lastActivityDate: new Date().toISOString().split('T')[0],
            };
        }
        
        return {
            userId: streakData.user_id,
            currentStreak: streakData.current_streak,
            longestStreak: streakData.longest_streak,
            lastActivityDate: streakData.last_activity_date,
        };
    } catch (err) {
        // Erreur silencieuse
        return {
            userId,
            currentStreak: 1,
            longestStreak: 1,
            lastActivityDate: new Date().toISOString().split('T')[0],
        };
    }
};

/**
 * Récupère le streak actuel de l'utilisateur
 */
export const getUserStreak = async (userId: string): Promise<UserStreak | null> => {
    try {
        const { data, error } = await supabase
            .from('user_streaks')
            .select('*')
            .eq('user_id', userId)
            .maybeSingle();
        
        if (error) {
            return {
                userId,
                currentStreak: 0,
                longestStreak: 0,
                lastActivityDate: new Date().toISOString().split('T')[0],
            };
        }
        
        return {
            userId: data.user_id,
            currentStreak: data.current_streak,
            longestStreak: data.longest_streak,
            lastActivityDate: data.last_activity_date,
        };
    } catch (err) {
        console.error('Erreur récupération streak:', err);
        return null;
    }
};

/**
 * Calcule les badges de streak basés sur le streak actuel
 */
export const calculateStreakBadges = (currentStreak: number): EarnedBadge[] => {
    const streakBadges = BADGE_CATALOG.filter(b => b.category === 'streak');
    
    return streakBadges.map(badge => {
        let earned = false;
        let progress = 0;
        
        switch (badge.id) {
            case 'streak_3':
                earned = currentStreak >= 3;
                progress = Math.min(100, (currentStreak / 3) * 100);
                break;
            case 'streak_7':
                earned = currentStreak >= 7;
                progress = Math.min(100, (currentStreak / 7) * 100);
                break;
            case 'streak_30':
                earned = currentStreak >= 30;
                progress = Math.min(100, (currentStreak / 30) * 100);
                break;
        }
        
        return { ...badge, earned, progress };
    });
};

// --- Fonctions Speed Drill Stats ---

export interface SpeedDrillSession {
    id?: number;
    user_id: string;
    operation_type: string;
    difficulty: string;
    score: number;
    total_questions: number;
    accuracy: number;
    time_seconds: number;
    created_at?: string;
}

export interface SpeedDrillStats {
    totalSessions: number;
    bestScore: number;
    bestTime: number;
    bestOperation: string; // Ex: "Addition"
    bestDifficulty: string; // Ex: "Facile"
    avgAccuracy: number;
    lastPlayed: string | null;
    byCategory: { // Détails par opération/difficulté
        operation: string;
        difficulty: string;
        bestScore: number;
        bestTime: number;
        sessions: number;
    }[];
}

/**
 * Sauvegarder une session Speed Drill
 */
export const saveSpeedDrillSession = async (sessionData: Omit<SpeedDrillSession, 'id' | 'created_at'>): Promise<void> => {
    const { error } = await supabase
        .from('speed_drill_sessions')
        .insert({
            user_id: sessionData.user_id,
            operation_type: sessionData.operation_type,
            difficulty: sessionData.difficulty,
            score: sessionData.score,
            total_questions: sessionData.total_questions,
            accuracy: sessionData.accuracy,
            time_seconds: sessionData.time_seconds
        });
    
    if (error) {
        console.error("Erreur lors de la sauvegarde de la session Speed Drill:", error);
        throw new Error("Impossible de sauvegarder la session.");
    }
};

/**
 * Récupérer les statistiques Speed Drill d'un explorateur
 */
export const fetchSpeedDrillStats = async (userId: string): Promise<SpeedDrillStats> => {
    const { data, error } = await supabase
        .from('speed_drill_sessions')
        .select('*')
        .eq('user_id', userId);
    
    if (error) {
        console.error("Erreur lors de la récupération des stats Speed Drill:", error);
        return { 
            totalSessions: 0, 
            bestScore: 0, 
            bestTime: 0, 
            bestOperation: '', 
            bestDifficulty: '', 
            avgAccuracy: 0, 
            lastPlayed: null,
            byCategory: []
        };
    }
    
    if (!data || data.length === 0) {
        return { 
            totalSessions: 0, 
            bestScore: 0, 
            bestTime: 0, 
            bestOperation: '', 
            bestDifficulty: '', 
            avgAccuracy: 0, 
            lastPlayed: null,
            byCategory: []
        };
    }
    
    const totalSessions = data.length;
    
    // Trouver la meilleure session globale : score max, puis temps min en cas d'égalité
    const bestSession = data.reduce((best, current) => {
        if (current.score > best.score) {
            return current;
        } else if (current.score === best.score && current.time_seconds < best.time_seconds) {
            return current;
        }
        return best;
    });
    
    const bestScore = bestSession.score;
    const bestTime = bestSession.time_seconds;
    const bestOperation = bestSession.operation_type;
    const bestDifficulty = bestSession.difficulty;
    const avgAccuracy = data.reduce((acc, s) => acc + s.accuracy, 0) / totalSessions;
    const lastPlayed = data.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())[0].created_at;
    
    // Grouper par opération + difficulté
    const categoryMap: Record<string, SpeedDrillSession[]> = {};
    data.forEach(session => {
        const key = `${session.operation_type}|${session.difficulty}`;
        if (!categoryMap[key]) {
            categoryMap[key] = [];
        }
        categoryMap[key].push(session);
    });
    
    // Calculer les stats par catégorie
    const byCategory = Object.entries(categoryMap).map(([key, sessions]) => {
        const [operation, difficulty] = key.split('|');
        const best = sessions.reduce((best, current) => {
            if (current.score > best.score) {
                return current;
            } else if (current.score === best.score && current.time_seconds < best.time_seconds) {
                return current;
            }
            return best;
        });
        return {
            operation,
            difficulty,
            bestScore: best.score,
            bestTime: best.time_seconds,
            sessions: sessions.length
        };
    });
    
    return {
        totalSessions,
        bestScore,
        bestTime,
        bestOperation,
        bestDifficulty,
        avgAccuracy: Math.round(avgAccuracy),
        lastPlayed,
        byCategory
    };
};

/**
 * Récupérer toutes les sessions d'un explorateur (pour détails)
 */
export const fetchSpeedDrillSessions = async (userId: string): Promise<SpeedDrillSession[]> => {
    const { data, error } = await supabase
        .from('speed_drill_sessions')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });
    
    if (error) {
        console.error("Erreur lors de la récupération des sessions Speed Drill:", error);
        return [];
    }
    
    return data || [];
};

/**
 * Récupérer le meilleur score pour une combinaison opération/difficulté
 */
export const fetchBestScore = async (userId: string, operationType: string, difficulty: string): Promise<SpeedDrillSession | null> => {
    const { data, error } = await supabase
        .from('speed_drill_sessions')
        .select('*')
        .eq('user_id', userId)
        .eq('operation_type', operationType)
        .eq('difficulty', difficulty)
        .order('score', { ascending: false })
        .order('time_seconds', { ascending: true })
        .limit(1);
    
    if (error || !data || data.length === 0) {
        return null;
    }
    
    return data[0];
};

/**
 * Récupérer les stats de tous les explorateurs d'un mentor
 */
export const fetchAllExplorerSpeedDrillStats = async (mentorId: string): Promise<Record<string, SpeedDrillStats>> => {
    // 1. Récupérer tous les explorateurs du mentor
    const { data: explorers, error: explorerError } = await supabase
        .from('explorers')
        .select('explorer_uuid, name')
        .eq('mentor_id', mentorId)
        .eq('is_active', true);
    
    if (explorerError || !explorers) {
        console.error("Erreur lors de la récupération des explorateurs:", explorerError);
        return {};
    }
    
    // 2. Pour chaque explorateur, récupérer ses stats
    const statsPromises = explorers.map(async (explorer) => {
        const stats = await fetchSpeedDrillStats(explorer.explorer_uuid);
        return { [explorer.explorer_uuid]: stats };
    });
    
    const statsArray = await Promise.all(statsPromises);
    return Object.assign({}, ...statsArray);
};

// ===== HALL OF FAME FUNCTIONS =====

/**
 * Récupérer le classement XP (Top 10)
 */
export const getXPLeaderboard = async (currentUserId?: string): Promise<LeaderboardEntry[]> => {
    try {
        const { data: explorers, error } = await supabase
            .from('explorers')
            .select('explorer_uuid, name')
            .limit(50); // On prend plus large pour ensuite trier par XP calculé

        if (error) {
            console.error('Erreur récupération leaderboard XP:', error);
            return [];
        }

        // Calculer les XP réels pour chaque utilisateur depuis explorer_progress
        const leaderboard: LeaderboardEntry[] = await Promise.all(
            (explorers || []).map(async (explorer) => {
                const { data: progressData } = await supabase
                    .from('explorer_progress')
                    .select('xp_earned, status, module_id')
                    .eq('user_id', explorer.explorer_uuid);

                // Calculer XP total
                const totalXP = (progressData || [])
                    .filter(p => p.status === 'completed')
                    .reduce((sum, p) => sum + (p.xp_earned || 0), 0);

                // Calculer modules complétés
                const completedModules = new Set(
                    (progressData || [])
                        .filter(p => p.status === 'completed')
                        .map(p => p.module_id)
                ).size;

                return {
                    user_id: explorer.explorer_uuid,
                    user_name: explorer.name || 'Explorateur',
                    xp: totalXP,
                    completed_modules: completedModules,
                    rank: 0, // On assignera après le tri
                };
            })
        );

        // Trier par XP décroissant et assigner les rangs
        const sorted = leaderboard
            .sort((a, b) => b.xp - a.xp)
            .slice(0, 10) // Top 10
            .map((entry, index) => ({
                ...entry,
                rank: index + 1,
            }));

        return sorted;
    } catch (error) {
        console.error('Erreur getXPLeaderboard:', error);
        return [];
    }
};

/**
 * Récupérer le classement des streaks (Top 10)
 */
export const getStreakLeaderboard = async (): Promise<StreakLeader[]> => {
    try {
        // Solution temporaire : retourner un tableau vide si RLS bloque
        // TODO: Ajouter une policy RLS publique pour le leaderboard
        const { data: streaksData, error } = await supabase
            .from('user_streaks')
            .select('user_id, longest_streak, current_streak')
            .order('longest_streak', { ascending: false })
            .limit(10);

        // Si erreur RLS, retourner vide plutôt que crasher
        if (error) {
            console.warn('⚠️ Leaderboard streaks désactivé (RLS):', error.message);
            return [];
        }

        if (!streaksData || streaksData.length === 0) {
            return [];
        }

        // 2. Récupérer les noms des explorateurs
        const userIds = streaksData.map(s => s.user_id);
        const { data: explorersData } = await supabase
            .from('explorers')
            .select('explorer_uuid, name')
            .in('explorer_uuid', userIds);

        // 3. Créer un map des noms
        const namesMap = new Map(
            (explorersData || []).map(e => [e.explorer_uuid, e.name])
        );

        // 4. Combiner les données
        return streaksData.map(streak => ({
            user_id: streak.user_id,
            user_name: namesMap.get(streak.user_id) || 'Explorateur',
            longest_streak: streak.longest_streak || 0,
            current_streak: streak.current_streak || 0,
        }));
    } catch (error) {
        console.error('Erreur getStreakLeaderboard:', error);
        return [];
    }
};

/**
 * Récupérer les records Speed Drill (meilleurs temps par opération)
 */
export const getSpeedDrillRecords = async (): Promise<SpeedDrillRecord[]> => {
    try {
        const operations = ['Multiplication', 'Division', 'Addition', 'Subtraction'];
        const records: SpeedDrillRecord[] = [];

        for (const operation of operations) {
            const { data, error } = await supabase
                .from('speed_drill_sessions')
                .select(`
                    user_id,
                    operation_type,
                    time_seconds,
                    score
                `)
                .eq('operation_type', operation)
                .eq('score', 10)
                .order('time_seconds', { ascending: true })
                .limit(1);

            if (!error && data && data.length > 0) {
                const record = data[0];
                
                // Récupérer le nom de l'utilisateur
                const { data: explorerData } = await supabase
                    .from('explorers')
                    .select('name')
                    .eq('user_id', record.user_id)
                    .single();

                records.push({
                    user_id: record.user_id,
                    user_name: explorerData?.name || 'Explorateur',
                    operation_type: operation,
                    best_time: record.time_seconds,
                    best_score: record.score,
                });
            }
        }

        return records;
    } catch (error) {
        console.error('Erreur getSpeedDrillRecords:', error);
        return [];
    }
};

/**
 * Récupérer les stats de l'utilisateur actuel pour le Hall of Fame
 */
export const getCurrentUserHallOfFameStats = async (userId: string) => {
    try {
        // 1. Récupérer le profil de l'utilisateur
        const { data: explorer, error: explorerError } = await supabase
            .from('explorers')
            .select('name')
            .eq('explorer_uuid', userId)
            .single();

        if (explorerError) {
            console.error('Erreur récupération profil:', explorerError);
            return null;
        }

        // 2. Récupérer la progression et calculer les XP
        const { data: progressData } = await supabase
            .from('explorer_progress')
            .select('xp_earned, status, module_id')
            .eq('user_id', userId);

        const totalXP = (progressData || [])
            .filter(p => p.status === 'completed')
            .reduce((sum, p) => sum + (p.xp_earned || 0), 0);

        const completedModules = new Set(
            (progressData || [])
                .filter(p => p.status === 'completed')
                .map(p => p.module_id)
        ).size;

        // 3. Récupérer le streak depuis user_streaks
        const { data: streakData } = await supabase
            .from('user_streaks')
            .select('longest_streak, current_streak')
            .eq('user_id', userId)
            .maybeSingle();

        // 4. Calculer le classement XP
        const { count: betterCount } = await supabase
            .from('explorers')
            .select('*', { count: 'exact', head: true })
            .gt('xp_total', totalXP);

        const xpRank = (betterCount || 0) + 1;

        // 5. Récupérer le meilleur temps Speed Drill
        const { data: speedData } = await supabase
            .from('speed_drill_sessions')
            .select('time_seconds, operation_type')
            .eq('user_id', userId)
            .eq('score', 10)
            .order('time_seconds', { ascending: true })
            .limit(1);

        return {
            name: explorer.name || 'Explorateur',
            xp: totalXP,
            xpRank,
            completedModules,
            longestStreak: streakData?.longest_streak || 0,
            currentStreak: streakData?.current_streak || 0,
            bestSpeedTime: speedData && speedData.length > 0 ? speedData[0].time_seconds : null,
            bestSpeedOperation: speedData && speedData.length > 0 ? speedData[0].operation_type : null,
        };
    } catch (error) {
        console.error('Erreur getCurrentUserHallOfFameStats:', error);
        return null;
    }
};

// ===== TRACKING DES ÉLÉMENTS VUS (POUR BADGES NOTIFICATION) =====

/**
 * Récupérer le timestamp de la dernière visite d'une section
 */
export const getLastSeenTimestamp = async (userId: string, section: 'badges' | 'hall_of_fame' | 'speed_drill_stats' | string): Promise<string | null> => {
    try {
        const { data, error } = await supabase
            .from('user_last_seen')
            .select('last_seen_at')
            .eq('user_id', userId)
            .eq('section', section)
            .maybeSingle();
        
        if (error) {
            console.error('Erreur getLastSeenTimestamp:', error);
            return null;
        }
        
        return data?.last_seen_at || null;
    } catch (error) {
        console.error('Erreur getLastSeenTimestamp:', error);
        return null;
    }
};

/**
 * Mettre à jour le timestamp de la dernière visite
 */
export const updateLastSeenTimestamp = async (userId: string, section: 'badges' | 'hall_of_fame' | 'speed_drill_stats' | string): Promise<void> => {
    try {
        const { error } = await supabase
            .from('user_last_seen')
            .upsert({
                user_id: userId,
                section,
                last_seen_at: new Date().toISOString()
            }, {
                onConflict: 'user_id,section'
            });
        
        if (error) {
            console.error('Erreur updateLastSeenTimestamp:', error);
        }
    } catch (error) {
        console.error('Erreur updateLastSeenTimestamp:', error);
    }
};

/**
 * Compter les nouveaux badges non vus
 */
export const getUnseenBadgesCount = async (userId: string): Promise<number> => {
    try {
        const lastSeen = await getLastSeenTimestamp(userId, 'badges');
        
        if (!lastSeen) {
            // Si jamais visité, compter tous les badges gagnés
            const { count, error } = await supabase
                .from('earned_badges')
                .select('*', { count: 'exact', head: true })
                .eq('user_id', userId);
            
            return count || 0;
        }
        
        // Compter les badges gagnés depuis la dernière visite
        const { count, error } = await supabase
            .from('earned_badges')
            .select('*', { count: 'exact', head: true })
            .eq('user_id', userId)
            .gt('earned_at', lastSeen);
        
        return count || 0;
    } catch (error) {
        console.error('Erreur getUnseenBadgesCount:', error);
        return 0;
    }
};

export interface ChildProfile {
    id?: string;
    explorer_id: string;
    best_friend?: string;
    favorite_activity?: string;
    favorite_game?: string;
    addiction_type?: string;
    addiction_detail?: string;
    main_strength?: string;
    main_challenge_1?: string;
    main_challenge_2?: string;
    parent_goal_1?: string;
    parent_goal_2?: string;
    sibling_name?: string;
    sibling_age?: number;
    parent_notes?: string;
    questionnaire_completed_at?: string;
}

export async function getChildProfile(explorerId: string): Promise<ChildProfile | null> {
    try {
        const { data, error } = await supabase
            .from('child_profiles')
            .select('*')
            .eq('explorer_id', explorerId)
            .maybeSingle();
        
        if (error) {
            console.error('Erreur getChildProfile:', error);
            return null;
        }
        
        return data;
    } catch (error) {
        console.error('Erreur getChildProfile:', error);
        return null;
    }
}

export async function saveParentQuestionnaire(explorerId: string, data: Partial<ChildProfile>): Promise<boolean> {
    try {
        const { data: existing, error: checkError } = await supabase
            .from('child_profiles')
            .select('id')
            .eq('explorer_id', explorerId)
            .maybeSingle();
        
        if (checkError && checkError.code !== 'PGRST116') {
            console.error('Erreur vérification:', checkError);
        }
        
        const payload = {
            ...data,
            questionnaire_completed_at: new Date().toISOString(),
        };
        
        if (existing?.id) {
            const { error: updateError } = await supabase
                .from('child_profiles')
                .update(payload)
                .eq('explorer_id', explorerId);
            
            if (updateError) {
                console.error('Erreur update:', updateError);
                return false;
            }
        } else {
            const { error: insertError } = await supabase
                .from('child_profiles')
                .insert({
                    explorer_id: explorerId,
                    ...payload,
                });
            
            if (insertError) {
                console.error('Erreur insert détaillée:', insertError);
                console.log('Explorer ID:', explorerId);
                return false;
            }
        }
        
        return true;
    } catch (error) {
        console.error('Erreur saveParentQuestionnaire:', error);
        return false;
    }
}

export async function hasParentCompletedQuestionnaire(explorerId: string): Promise<boolean> {
    try {
        const { data, error } = await supabase
            .from('child_profiles')
            .select('questionnaire_completed_at')
            .eq('explorer_id', explorerId)
            .maybeSingle();
        
        if (error) {
            console.error('Erreur hasParentCompletedQuestionnaire:', error);
            return false;
        }
        
        return !!data?.questionnaire_completed_at;
    } catch (error) {
        console.error('Erreur hasParentCompletedQuestionnaire:', error);
        return false;
    }
}

// Récupérer les 2 derniers défis quotidiens d'un explorateur (en cours + dernier réalisé)
export async function fetchExplorerRecentChallenges(explorerId: string): Promise<ExplorerDailyChallenge[]> {
    try {
        const { data, error } = await supabase
            .from('daily_challenges')
            .select('id, title, description, status, challenge_date, completed_at, xp_earned, lecon_strategique, conseil_continuite, impact_long_terme, report_what_did, report_how_went, report_what_learned, self_rating, mentor_comment')
            .eq('explorer_id', explorerId)
            .order('challenge_date', { ascending: false })
            .limit(2);

        if (error) {
            console.error('Erreur fetchExplorerRecentChallenges:', error);
            return [];
        }

        return data || [];
    } catch (error) {
        console.error('Erreur fetchExplorerRecentChallenges:', error);
        return [];
    }
}

/**
 * Compter les nouvelles sessions Speed Drill non vues
 */
export const getUnseenSpeedDrillCount = async (userId: string): Promise<number> => {
    try {
        const lastSeen = await getLastSeenTimestamp(userId, 'speed_drill_stats');
        
        if (!lastSeen) {
            // Si jamais visité, compter toutes les sessions
            const { count, error } = await supabase
                .from('speed_drill_sessions')
                .select('*', { count: 'exact', head: true })
                .eq('user_id', userId);
            
            return count || 0;
        }
        
        // Compter les sessions depuis la dernière visite
        const { count, error } = await supabase
            .from('speed_drill_sessions')
            .select('*', { count: 'exact', head: true })
            .eq('user_id', userId)
            .gt('created_at', lastSeen);
        
        return count || 0;
    } catch (error) {
        console.error('Erreur getUnseenSpeedDrillCount:', error);
        return 0;
    }
};

/**
 * Vérifier si le défi quotidien d'aujourd'hui est "nouveau" (jamais vu)
 */
export const isDailyChallengeNew = async (userId: string): Promise<boolean> => {
    try {
        const today = new Date();
        const dateStr = today.toISOString().split('T')[0]; // Format: YYYY-MM-DD
        const section = `daily_challenge_${dateStr}`;
        
        const lastSeen = await getLastSeenTimestamp(userId, section);
        return lastSeen === null; // Nouveau si jamais vu
    } catch (error) {
        console.error('Erreur isDailyChallengeNew:', error);
        return false;
    }
};

/**
 * Marquer le défi quotidien comme vu
 */
export const markDailyChallengeAsSeen = async (userId: string): Promise<void> => {
    try {
        const today = new Date();
        const dateStr = today.toISOString().split('T')[0]; // Format: YYYY-MM-DD
        const section = `daily_challenge_${dateStr}`;
        
        await updateLastSeenTimestamp(userId, section);
    } catch (error) {
        console.error('Erreur markDailyChallengeAsSeen:', error);
    }
};

/**
 * Interface pour créer un défi quotidien personnalisé
 */
export interface CustomDailyChallengeData {
    explorerId: string;
    title: string;
    description: string;
    theme: string; // Thème du défi (communication, autonomie, etc.)
    leconStrategique?: string;
    conseilContinuite?: string;
    impactLongTerme?: string[];
    challengeDate?: string; // Format YYYY-MM-DD
    isParentPriority?: boolean; // ✨ NOUVEAU : Marquer comme prioritaire (remplace même le Live Show)
}

/**
 * Créer un template personnalisé et un défi quotidien pour un explorateur
 */
export async function createCustomDailyChallenge(data: CustomDailyChallengeData): Promise<{ success: boolean; error?: string; challengeId?: string }> {
    try {
        // 1. Trouver la date du dernier défi de l'explorateur
        const { data: lastChallenge, error: lastChallengeError } = await supabase
            .from('daily_challenges')
            .select('challenge_date')
            .eq('explorer_id', data.explorerId)
            .order('challenge_date', { ascending: false })
            .limit(1)
            .single();

        let nextChallengeDate: string;
        
        if (lastChallengeError || !lastChallenge) {
            // Pas de défi existant → créer pour aujourd'hui
            nextChallengeDate = new Date().toISOString().split('T')[0];
            console.log('📅 Aucun défi existant → Date du défi personnalisé:', nextChallengeDate);
        } else {
            // Calculer la date du prochain défi (dernier + 3 jours)
            const lastDate = new Date(lastChallenge.challenge_date);
            const nextDate = new Date(lastDate);
            nextDate.setDate(nextDate.getDate() + 3);
            nextChallengeDate = nextDate.toISOString().split('T')[0];
            console.log('📅 Dernier défi:', lastChallenge.challenge_date, '→ Prochain défi:', nextChallengeDate);
        }

        // 2. Vérifier s'il existe déjà un défi à cette date
        const { data: existingChallenge } = await supabase
            .from('daily_challenges')
            .select('id')
            .eq('explorer_id', data.explorerId)
            .eq('challenge_date', nextChallengeDate)
            .single();

        if (existingChallenge) {
            console.log('⚠️ Un défi existe déjà à cette date, suppression...');
            // Supprimer le défi existant pour le remplacer par le défi personnalisé
            await supabase
                .from('daily_challenges')
                .delete()
                .eq('id', existingChallenge.id);
        }

        // 3. Créer un template personnalisé avec un ID unique
        const templateId = `custom_${data.explorerId}_${Date.now()}`;
        
        const { error: templateError } = await supabase
            .from('daily_challenge_templates')
            .insert({
                id: templateId,
                titre: data.title,
                instruction: data.description,
                theme: data.theme, // Utiliser le thème choisi par le parent
                target_challenges: [],
                target_goals: [],
                xp: 30,
                lecon_strategique: data.leconStrategique || '',
                conseil_continuite: data.conseilContinuite || '',
                impact_long_terme: data.impactLongTerme || [],
                variables: [],
                is_active: true,
            });

        if (templateError) {
            console.error('❌ Erreur création template:', templateError);
            return { success: false, error: templateError.message };
        }

        // 4. Créer le défi quotidien pour l'explorateur à la date calculée
        const { data: challenge, error: challengeError } = await supabase
            .from('daily_challenges')
            .insert({
                explorer_id: data.explorerId,
                template_id: templateId,
                challenge_date: nextChallengeDate,
                title: data.title,
                description: data.description,
                goal: 'Gagner 30 XP',
                tips: data.conseilContinuite ? [data.conseilContinuite] : [],
                status: 'pending',
                lecon_strategique: data.leconStrategique || '',
                conseil_continuite: data.conseilContinuite || '',
                impact_long_terme: data.impactLongTerme || [],
                is_parent_priority: data.isParentPriority || false, // ✨ NOUVEAU : Flag prioritaire
            })
            .select('id, challenge_date')
            .single();

        if (challengeError) {
            console.error('❌ Erreur création défi:', challengeError);
            return { success: false, error: challengeError.message };
        }

        console.log('✅ Défi personnalisé créé:', challenge.id, 'pour le', challenge.challenge_date);
        return { success: true, challengeId: challenge.id };
    } catch (error: any) {
        console.error('❌ Erreur createCustomDailyChallenge:', error);
        return { success: false, error: error.message };
    }
}

