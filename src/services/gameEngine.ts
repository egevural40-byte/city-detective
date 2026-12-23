import charmsData from '../data/charms.json';
import questionsData from '../data/questions.json';
import ranksData from '../data/ranks.json';
import type {
  Charm,
  DifficultyTier,
  PinDropScore,
  PlayerProgress,
  Question,
  Rank,
} from '../types/game';

export const ALL_QUESTIONS = questionsData as Question[];
export const ALL_CHARMS = charmsData as Charm[];
export const ALL_RANKS = ranksData as Rank[];

export const CASE_LENGTH = 5;

export interface TierMeta {
  id: DifficultyTier;
  title: string;
  subtitle: string;
  code: string;
  accent: string;
  badgeClass: string;
  rewardLabel: string;
}

export const TIER_LIST: TierMeta[] = [
  {
    id: 'tourist',
    title: 'Tourist',
    subtitle: 'Famous nations, obvious flag traps & map taps',
    code: 'TIER 01',
    accent: '#2DD4BF',
    badgeClass: 'border-teal/35 bg-teal/10 text-teal-light',
    rewardLabel: '15–18 Charms',
  },
  {
    id: 'traveler',
    title: 'Traveler',
    subtitle: 'Lookalike flags, etiquette traps & silhouettes',
    code: 'TIER 02',
    accent: '#38BDF8',
    badgeClass: 'border-sky-400/35 bg-sky-400/10 text-sky-300',
    rewardLabel: '22–25 Charms',
  },
  {
    id: 'field_agent',
    title: 'Field Agent',
    subtitle: 'Passport visa ciphers & interactive pin-drop',
    code: 'TIER 03',
    accent: '#F5B942',
    badgeClass: 'border-gold/35 bg-gold/10 text-gold-light',
    rewardLabel: '32–40 + Gold',
  },
  {
    id: 'master_detective',
    title: 'Master Detective',
    subtitle: 'Rotated radars, cryptic rules & tight timers',
    code: 'TIER 04',
    accent: '#FF5D5D',
    badgeClass: 'border-coral/35 bg-coral/10 text-coral-light',
    rewardLabel: '50–60 + 2–3 Gold',
  },
];

function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function buildCaseSession(
  tier: DifficultyTier,
  solvedIds: string[],
  length = CASE_LENGTH,
): Question[] {
  const pool = ALL_QUESTIONS.filter((q) => q.tier === tier);
  const solvedSet = new Set(solvedIds);
  const unseen = shuffle(pool.filter((q) => !solvedSet.has(q.id)));
  const seen = shuffle(pool.filter((q) => solvedSet.has(q.id)));
  return [...unseen, ...seen].slice(0, Math.min(length, pool.length));
}

export function haversineKm(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number,
): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function scorePinDrop(distanceKm: number): PinDropScore {
  const rounded = Math.round(distanceKm);
  if (rounded <= 450) {
    return { distanceKm: rounded, isCorrect: true, label: 'Bullseye', multiplier: 1.5 };
  }
  if (rounded <= 1150) {
    return { distanceKm: rounded, isCorrect: true, label: 'Close Call', multiplier: 1.15 };
  }
  if (rounded <= 1850) {
    return { distanceKm: rounded, isCorrect: true, label: 'Warm Trail', multiplier: 0.85 };
  }
  return { distanceKm: rounded, isCorrect: false, label: 'Cold Trail', multiplier: 0 };
}

export function getRankForXp(xp: number): {
  current: Rank;
  next: Rank | null;
  progressPct: number;
} {
  let current = ALL_RANKS[0];
  let idx = 0;
  for (let i = 0; i < ALL_RANKS.length; i += 1) {
    if (xp >= ALL_RANKS[i].minXp) {
      current = ALL_RANKS[i];
      idx = i;
    }
  }
  const next = ALL_RANKS[idx + 1] ?? null;
  if (!next) return { current, next: null, progressPct: 100 };
  const span = Math.max(1, next.minXp - current.minXp);
  const progressPct = Math.min(100, Math.max(0, Math.round(((xp - current.minXp) / span) * 100)));
  return { current, next, progressPct };
}

export function evaluateCharmDrops(state: PlayerProgress): string[] {
  const owned = new Set(state.unlockedCharms);
  const newlyUnlocked: string[] = [];
  const stampCount = Object.keys(state.stamps).length;

  for (const charm of ALL_CHARMS) {
    if (owned.has(charm.id)) continue;
    const rule = charm.unlockRule;
    let met = false;

    if (rule.type === 'starter') met = true;
    if (rule.type === 'cases' && state.casesCompleted >= Number(rule.target ?? 1)) met = true;
    if (rule.type === 'stamps' && stampCount >= Number(rule.target ?? 1)) {
      met = true;
    }
    if (charm.id === 'holo_passport_seal' && state.tierClears.field_agent >= 1) met = true;
    if (rule.type === 'country' && typeof rule.target === 'string' && state.stamps[rule.target]) {
      met = true;
    }
    if (rule.type === 'tier_clear' && typeof rule.target === 'string') {
      const tierKey = rule.target as DifficultyTier;
      if ((state.tierClears[tierKey] ?? 0) >= 1) met = true;
    }
    if (charm.id === 'stealth_agent_badge' && state.streakCount >= 5) met = true;
    if (charm.id === 'golden_spinning_globe' && state.isVip) met = true;

    if (met) {
      newlyUnlocked.push(charm.id);
    }
  }

  return newlyUnlocked;
}
