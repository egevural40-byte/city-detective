import type { PlayerProgress } from '../types/game';

const STORAGE_KEY = 'city_detective_save_v1';

/**
 * Clean interface ready to plug into Google Play Games Saved Games
 * or RevenueCat/Cloud sync later without changing UI code.
 */
export interface CloudSaveAdapter {
  pullLatest(): Promise<PlayerProgress | null>;
  pushSnapshot(snapshot: PlayerProgress): Promise<void>;
}

const noopCloudAdapter: CloudSaveAdapter = {
  async pullLatest() {
    return null;
  },
  async pushSnapshot() {
    return;
  },
};

let activeCloudAdapter: CloudSaveAdapter = noopCloudAdapter;

export function registerCloudSaveAdapter(adapter: CloudSaveAdapter): void {
  activeCloudAdapter = adapter;
}

function generatePassportId(): string {
  const num = Math.floor(100000 + Math.random() * 899999);
  return `CD-${num}`;
}

export function createInitialProgress(now = Date.now()): PlayerProgress {
  return {
    passportId: generatePassportId(),
    xp: 0,
    charms: 60,
    goldCharms: 15,
    hearts: 5,
    lastHeartRegenAt: now,
    streakCount: 0,
    longestStreak: 0,
    lastPlayedDate: null,
    streakFreezes: 1,
    stamps: {},
    unlockedCharms: ['magnifying_glass'],
    favoriteCharmId: 'magnifying_glass',
    solvedQuestionIds: [],
    casesCompleted: 0,
    completedNodeIds: [],
    tierClears: {
      tourist: 0,
      traveler: 0,
      field_agent: 0,
      master_detective: 0,
    },
    totalCorrect: 0,
    totalAnswered: 0,
    isVip: false,
    adsRemoved: false,
    ownedProductIds: [],
    muted: false,
    lastDailyVipGrantDate: null,
  };
}

export function loadProgress(now = Date.now()): PlayerProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialProgress(now);
    const parsed = JSON.parse(raw) as Partial<PlayerProgress>;
    const defaults = createInitialProgress(now);
    return {
      ...defaults,
      ...parsed,
      stamps: parsed.stamps ?? defaults.stamps,
      unlockedCharms: parsed.unlockedCharms?.length
        ? Array.from(new Set(['magnifying_glass', ...parsed.unlockedCharms]))
        : defaults.unlockedCharms,
      solvedQuestionIds: parsed.solvedQuestionIds ?? defaults.solvedQuestionIds,
      completedNodeIds: parsed.completedNodeIds ?? defaults.completedNodeIds,
      tierClears: {
        ...defaults.tierClears,
        ...(parsed.tierClears ?? {}),
      },
      ownedProductIds: parsed.ownedProductIds ?? defaults.ownedProductIds,
    };
  } catch {
    return createInitialProgress(now);
  }
}

export function saveProgress(progress: PlayerProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    void activeCloudAdapter.pushSnapshot(progress);
  } catch {
    // Ignore quota/storage errors on restricted mobile webviews
  }
}

export function resetProgress(now = Date.now()): PlayerProgress {
  const fresh = createInitialProgress(now);
  saveProgress(fresh);
  return fresh;
}
