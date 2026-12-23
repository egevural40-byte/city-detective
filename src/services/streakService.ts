import type { MascotMood, PlayerProgress } from '../types/game';

export function getLocalDateKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function daysBetweenDateKeys(fromKey: string, toKey: string): number {
  const [fy, fm, fd] = fromKey.split('-').map(Number);
  const [ty, tm, td] = toKey.split('-').map(Number);
  const fromUtc = Date.UTC(fy, fm - 1, fd);
  const toUtc = Date.UTC(ty, tm - 1, td);
  return Math.round((toUtc - fromUtc) / 86_400_000);
}

export function getMascotMood(state: PlayerProgress, now = new Date()): MascotMood {
  const today = getLocalDateKey(now);
  const hour = now.getHours();

  if (state.lastPlayedDate === today) {
    return state.streakCount >= 1 ? 'happy' : 'suspicious';
  }

  if (state.lastPlayedDate) {
    const gap = daysBetweenDateKeys(state.lastPlayedDate, today);
    if (gap >= 2 && state.streakCount > 0) {
      return 'angry';
    }
    if (gap === 1 && state.streakCount > 0 && hour >= 19) {
      return 'angry';
    }
  } else if (hour >= 22) {
    return 'angry';
  }

  return state.lastPlayedDate ? 'suspicious' : 'idle';
}

export function syncStreakDecay(state: PlayerProgress, now = new Date()): PlayerProgress {
  if (!state.lastPlayedDate) return state;
  const today = getLocalDateKey(now);
  const gap = daysBetweenDateKeys(state.lastPlayedDate, today);

  if (gap <= 1) return state;

  if (gap === 2 && state.streakFreezes > 0 && state.streakCount > 0) {
    // Auto-protect streak with a Streak Freeze for yesterday
    const yesterday = new Date(now);
    yesterday.setDate(now.getDate() - 1);
    return {
      ...state,
      streakFreezes: state.streakFreezes - 1,
      lastPlayedDate: getLocalDateKey(yesterday),
    };
  }

  return {
    ...state,
    streakCount: 0,
  };
}

export function recordPlayToday(state: PlayerProgress, now = new Date()): PlayerProgress {
  const synced = syncStreakDecay(state, now);
  const today = getLocalDateKey(now);

  if (synced.lastPlayedDate === today) {
    return synced;
  }

  let nextStreak = 1;
  if (synced.lastPlayedDate) {
    const gap = daysBetweenDateKeys(synced.lastPlayedDate, today);
    if (gap === 1) {
      nextStreak = synced.streakCount + 1;
    }
  }

  return {
    ...synced,
    streakCount: nextStreak,
    longestStreak: Math.max(synced.longestStreak, nextStreak),
    lastPlayedDate: today,
  };
}
