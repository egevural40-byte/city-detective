import type { LocaleCode } from './i18n';
export type { LocaleCode };

export type DifficultyTier = 'tourist' | 'traveler' | 'field_agent' | 'master_detective';

export type QuestionType =
  | 'flag_trap'
  | 'culture_trap'
  | 'silhouette'
  | 'passport_visa'
  | 'map_tap'
  | 'pin_drop';

export type CharmRarity = 'common' | 'rare' | 'epic' | 'legendary';

export type MascotMood = 'idle' | 'happy' | 'suspicious' | 'angry';

export type GameTab = 'play' | 'map' | 'passport' | 'shop';

export type HintId = 'fifty_fifty' | 'detective_clue' | 'second_chance';

export interface VisaMeta {
  code: string;
  entryPort: string;
  cipher: string;
  stampYear: number;
}

export interface TargetCoords {
  lat: number;
  lng: number;
  label: string;
}

export interface Question {
  id: string;
  tier: DifficultyTier;
  type: QuestionType;
  countryCode: string;
  prompt: string;
  clue: string;
  explanation: string;
  rewardCharms: number;
  rewardGoldCharms: number;
  xp: number;
  options?: string[];
  correctIndex?: number;
  flagCodes?: string[];
  visaMeta?: VisaMeta;
  targetCoords?: TargetCoords;
  rotateDeg?: number;
  timerSec?: number;
  mapOptionCodes?: string[];
}

export interface Country {
  code: string;
  isoNumeric: string;
  name: string;
  region: string;
  capital: string;
  lat: number;
  lng: number;
  stampColor: string;
  passportCode: string;
  fact: string;
}

export interface CharmUnlockRule {
  type: 'starter' | 'stamps' | 'cases' | 'country' | 'streak' | 'tier_clear' | 'gold_shop' | 'vip';
  target?: string | number;
}

export interface Charm {
  id: string;
  name: string;
  rarity: CharmRarity;
  modelPath: string;
  description: string;
  unlockHint: string;
  unlockRule: CharmUnlockRule;
  accentColor: string;
  countryCode?: string;
  goldPrice?: number;
}

export interface Rank {
  id: string;
  title: string;
  minXp: number;
  badgeCode: string;
  accentColor: string;
  perk: string;
}

export interface HintConfig {
  id: HintId;
  label: string;
  shortLabel: string;
  description: string;
  charmCost: number;
  adEligible: boolean;
}

export interface JourneyNode {
  id: string;
  tier: DifficultyTier;
  unit: number;
  unitTitleKey: string;
  kind: 'case' | 'chest';
  title: string;
  shortCode: string;
  region: string;
  rewardLabel: string;
  xpBonus: number;
  charmBonus: number;
  goldBonus: number;
  iconKey: string;
}

export type JourneyNodeStatus = 'completed' | 'active' | 'locked';

export interface MascotLines {
  idle?: string[];
  happy?: string[];
  angry?: string[];
  /** Legacy keys kept for backwards-compatible saves/content. */
  hyped?: string[];
  suspicious: string[];
  furious?: string[];
  secondChanceSaved: string[];
  correct: string[];
  wrong: string[];
  stampSlam: string[];
  outOfHearts: string[];
}

export interface PassportStamp {
  countryCode: string;
  stampedAt: number;
  rotationDeg: number;
  tier: DifficultyTier;
  timesSolved: number;
}

export interface BillingProduct {
  id: string;
  kind: 'vip_sub' | 'remove_ads' | 'gold_pack';
  title: string;
  subtitle: string;
  priceLabel: string;
  badge?: string;
  goldAmount?: number;
  perks: string[];
}

export interface DailyQuestState {
  dateKey: string;
  answered: number;
  casesCleared: number;
  maxCombo: number;
  claimedIds: string[];
}

export interface PlayerProgress {
  passportId: string;
  locale: LocaleCode;
  xp: number;
  charms: number;
  goldCharms: number;
  hearts: number;
  lastHeartRegenAt: number;
  streakCount: number;
  longestStreak: number;
  lastPlayedDate: string | null;
  streakFreezes: number;
  stamps: Record<string, PassportStamp>;
  unlockedCharms: string[];
  favoriteCharmId: string;
  solvedQuestionIds: string[];
  casesCompleted: number;
  completedNodeIds: string[];
  nodeStars: Record<string, number>;
  claimedChests: string[];
  abandonedNodeId: string | null;
  notificationsEnabled: boolean;
  dailyQuests: DailyQuestState;
  streakDays: string[];
  tierClears: Record<DifficultyTier, number>;
  totalCorrect: number;
  totalAnswered: number;
  isVip: boolean;
  adsRemoved: boolean;
  ownedProductIds: string[];
  muted: boolean;
  lastDailyVipGrantDate: string | null;
}

export interface PinDropScore {
  distanceKm: number;
  isCorrect: boolean;
  label: 'Bullseye' | 'Close Call' | 'Warm Trail' | 'Cold Trail';
  multiplier: number;
}

export interface CaseSummaryResult {
  tier: DifficultyTier;
  correctCount: number;
  totalCount: number;
  xpEarned: number;
  charmsEarned: number;
  goldEarned: number;
  newStamps: string[];
  newCharms: string[];
  rankedUpTo: Rank | null;
  streakCount: number;
}
