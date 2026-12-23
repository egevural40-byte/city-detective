import type { PlayerProgress } from '../types/game';

export const MAX_HEARTS = 5;
export const HEART_REGEN_MS = 25 * 60 * 1000; // 25 minutes per heart

export interface HeartSyncResult {
  hearts: number;
  lastHeartRegenAt: number;
  msUntilNextHeart: number;
}

export function syncHearts(state: PlayerProgress, now = Date.now()): HeartSyncResult {
  if (state.isVip) {
    return {
      hearts: MAX_HEARTS,
      lastHeartRegenAt: now,
      msUntilNextHeart: 0,
    };
  }

  if (state.hearts >= MAX_HEARTS) {
    return {
      hearts: MAX_HEARTS,
      lastHeartRegenAt: now,
      msUntilNextHeart: 0,
    };
  }

  const elapsed = Math.max(0, now - state.lastHeartRegenAt);
  const gained = Math.floor(elapsed / HEART_REGEN_MS);

  if (gained > 0) {
    const newHearts = Math.min(MAX_HEARTS, state.hearts + gained);
    const remainder = newHearts >= MAX_HEARTS ? 0 : elapsed % HEART_REGEN_MS;
    const newTimestamp = newHearts >= MAX_HEARTS ? now : now - remainder;
    return {
      hearts: newHearts,
      lastHeartRegenAt: newTimestamp,
      msUntilNextHeart: newHearts >= MAX_HEARTS ? 0 : HEART_REGEN_MS - remainder,
    };
  }

  return {
    hearts: state.hearts,
    lastHeartRegenAt: state.lastHeartRegenAt,
    msUntilNextHeart: Math.max(0, HEART_REGEN_MS - elapsed),
  };
}

export function consumeHeart(state: PlayerProgress, now = Date.now()): PlayerProgress {
  if (state.isVip) return state;
  const synced = syncHearts(state, now);
  if (synced.hearts <= 0) {
    return { ...state, hearts: 0, lastHeartRegenAt: synced.lastHeartRegenAt };
  }
  const wasFull = synced.hearts >= MAX_HEARTS;
  return {
    ...state,
    hearts: synced.hearts - 1,
    lastHeartRegenAt: wasFull ? now : synced.lastHeartRegenAt,
  };
}

export function addHearts(state: PlayerProgress, amount: number, now = Date.now()): PlayerProgress {
  if (state.isVip) return state;
  const synced = syncHearts(state, now);
  const nextHearts = Math.min(MAX_HEARTS, synced.hearts + amount);
  return {
    ...state,
    hearts: nextHearts,
    lastHeartRegenAt: nextHearts >= MAX_HEARTS ? now : synced.lastHeartRegenAt,
  };
}

export function formatCountdown(ms: number): string {
  const totalSec = Math.max(0, Math.ceil(ms / 1000));
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}
