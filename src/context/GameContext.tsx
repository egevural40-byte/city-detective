import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import mascotLinesData from '../data/mascotLines.json';
import { getAdMeta, shouldShowInterstitial, type ActiveAdRequest, type AdPlacement } from '../services/adService';
import { playCharmReveal, playCoinClink, playStampThud, setAudioMuted } from '../services/audioService';
import { playNodePop } from '../services/soundService';
import { purchaseProduct, type PurchaseReceipt } from '../services/billingService';
import { ALL_CHARMS, evaluateCharmDrops, getRankForXp } from '../services/gameEngine';
import { addHearts, consumeHeart, syncHearts } from '../services/heartsService';
import { loadProgress, resetProgress, saveProgress } from '../services/storageService';
import { getLocalDateKey, getMascotMood, recordPlayToday, syncStreakDecay } from '../services/streakService';
import { t as i18nt } from '../services/i18nService';
import { notificationService } from '../services/notificationService';
import { confettiService } from '../services/confettiService';
import { JOURNEY_NODES } from '../services/journeyService';
import type {
  CaseSummaryResult,
  DifficultyTier,
  GameTab,
  MascotLines,
  MascotMood,
  PlayerProgress,
  LocaleCode,
} from '../types/game';

const MASCOT_LINES = mascotLinesData as MascotLines;

function getMascotLinesForMood(mood: MascotMood, lines: MascotLines): string[] {
  if (mood === 'happy') return lines.happy ?? lines.hyped ?? lines.suspicious;
  if (mood === 'angry') return lines.angry ?? lines.furious ?? lines.suspicious;
  if (mood === 'idle') return lines.idle ?? lines.happy ?? lines.hyped ?? lines.suspicious;
  return lines.suspicious;
}

export interface ToastNotice {
  id: number;
  message: string;
  tone: 'gold' | 'teal' | 'coral' | 'info';
}

interface GameContextValue {
  progress: PlayerProgress;
  msUntilNextHeart: number;
  mascotMood: MascotMood;
  mascotLine: string;
  activeTab: GameTab;
  setActiveTab: (tab: GameTab) => void;
  activeTier: DifficultyTier | null;
  activeNodeId: string | null;
  startCase: (tier: DifficultyTier) => void;
  startNode: (nodeId: string, tier: DifficultyTier) => void;
  completeNode: (nodeId: string) => void;
  exitCase: () => void;
  inspectingCharmId: string | null;
  openCharmInspector: (charmId: string) => void;
  closeCharmInspector: () => void;
  outOfHeartsOpen: boolean;
  setOutOfHeartsOpen: (open: boolean) => void;
  activeAd: ActiveAdRequest | null;
  triggerAd: (placement: AdPlacement, onReward: () => void) => void;
  completeActiveAd: () => void;
  cancelActiveAd: () => void;
  lastReceipt: PurchaseReceipt | null;
  clearReceipt: () => void;
  toast: ToastNotice | null;
  showToast: (message: string, tone?: ToastNotice['tone']) => void;
  spendOneHeart: () => boolean;
  grantHearts: (amount: number) => void;
  spendCharms: (amount: number) => boolean;
  grantCharms: (soft: number, gold?: number) => void;
  refillHeartsWithCharms: () => boolean;
  buyStreakFreeze: () => boolean;
  unlockCharmWithGold: (charmId: string) => boolean;
  setFavoriteCharm: (charmId: string) => void;
  buyStoreProduct: (productId: string) => void;
  toggleMute: () => void;
  applyQuestionResult: (opts: {
    countryCode: string;
    questionId: string;
    tier: DifficultyTier;
    isCorrect: boolean;
    charmsEarned: number;
    goldEarned: number;
    xpEarned: number;
  }) => { isNewStamp: boolean };
  finalizeCase: (
    tier: DifficultyTier,
    correctCount: number,
    totalCount: number,
    xpEarned: number,
    charmsEarned: number,
    goldEarned: number,
    newStamps: string[],
  ) => CaseSummaryResult;
  resetAllData: () => void;

  // v2 State Layer
  locale: LocaleCode;
  setLocale: (code: LocaleCode) => void;
  t: (key: string, params?: Record<string, string | number>) => string;
  languageModalOpen: boolean;
  setLanguageModalOpen: (v: boolean) => void;
  remindersModalOpen: boolean;
  setRemindersModalOpen: (v: boolean) => void;
  toggleNotifications: () => Promise<void>;
  sendTestReminder: () => Promise<void>;
  claimChest: (nodeId: string) => void;
  claimDailyQuest: (questId: 'answer' | 'clear' | 'combo') => void;
  recordCombo: (combo: number) => void;
  dismissNudge: () => void;
  nudgeDismissed: boolean;
}

const GameContext = createContext<GameContextValue | null>(null);

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [progress, setProgress] = useState<PlayerProgress>(() => {
    const initial = syncStreakDecay(loadProgress());
    const synced = syncHearts(initial);
    const today = getLocalDateKey();
    let next: PlayerProgress = { ...initial, hearts: synced.hearts, lastHeartRegenAt: synced.lastHeartRegenAt };
    if (next.isVip && next.lastDailyVipGrantDate !== today) {
      next = { ...next, goldCharms: next.goldCharms + 10, lastDailyVipGrantDate: today };
    }
    setAudioMuted(next.muted);
    saveProgress(next);
    return next;
  });
  const [msUntilNextHeart, setMsUntilNextHeart] = useState(0);
  const [activeTab, setActiveTab] = useState<GameTab>('play');
  const [activeTier, setActiveTier] = useState<DifficultyTier | null>(null);
  const [activeJourneyNodeId, setActiveJourneyNodeId] = useState<string | null>(null);
  const [inspectingCharmId, setInspectingCharmId] = useState<string | null>(null);
  const [outOfHeartsOpen, setOutOfHeartsOpen] = useState(false);
  const [activeAd, setActiveAd] = useState<ActiveAdRequest | null>(null);
  const [lastReceipt, setLastReceipt] = useState<PurchaseReceipt | null>(null);
  const [toast, setToast] = useState<ToastNotice | null>(null);

  // v2 Modal States
  const [languageModalOpen, setLanguageModalOpen] = useState(false);
  const [remindersModalOpen, setRemindersModalOpen] = useState(false);
  const [nudgeDismissed, setNudgeDismissed] = useState(false);

  const showToast = useCallback((message: string, tone: ToastNotice['tone'] = 'info') => {
    const id = Date.now();
    setToast({ id, message, tone });
    window.setTimeout(() => setToast((prev) => (prev?.id === id ? null : prev)), 2800);
  }, []);

  const t = useCallback((key: string, params?: Record<string, string | number>) => {
    return i18nt(progress.locale, key, params);
  }, [progress.locale]);

  const updateProgress = useCallback((updater: (prev: PlayerProgress) => PlayerProgress) => {
    setProgress((prev) => {
      const next = updater(prev);
      saveProgress(next);
      return next;
    });
  }, []);

  useEffect(() => {
    const tick = () => {
      setProgress((prev) => {
        const synced = syncHearts(prev);
        setMsUntilNextHeart(synced.msUntilNextHeart);
        if (synced.hearts !== prev.hearts || synced.lastHeartRegenAt !== prev.lastHeartRegenAt) {
          const next = { ...prev, hearts: synced.hearts, lastHeartRegenAt: synced.lastHeartRegenAt };
          saveProgress(next);
          return next;
        }
        return prev;
      });
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    notificationService.syncAndroidWidget({
      streak: progress.streakCount,
      subtitle: t('widgetSubtitle'),
      cta: t('widgetCTA'),
    });
  }, [progress.streakCount, progress.completedNodeIds, progress.abandonedNodeId, progress.locale, t]);

  useEffect(() => {
    if (progress.notificationsEnabled) {
      notificationService.scheduleOwlReminders(progress.locale, {
        hasAbandoned: !!progress.abandonedNodeId,
        heartsFullInMs: msUntilNextHeart > 60000 ? msUntilNextHeart : 0,
      });
    }
  }, [progress.notificationsEnabled, progress.abandonedNodeId, progress.hearts, progress.locale, msUntilNextHeart]);

  const mascotMood = useMemo(() => getMascotMood(progress), [progress]);
  const mascotLine = useMemo(() => {
    const list = getMascotLinesForMood(mascotMood, MASCOT_LINES);
    return list[(progress.casesCompleted + progress.streakCount) % list.length];
  }, [mascotMood, progress.casesCompleted, progress.streakCount]);

  const activeNodeId = useMemo(
    () => JOURNEY_NODES.find((node) => !progress.completedNodeIds.includes(node.id))?.id ?? null,
    [progress.completedNodeIds],
  );

  const startCase = useCallback(
    (tier: DifficultyTier) => {
      if (!progress.isVip && progress.hearts <= 0) {
        setOutOfHeartsOpen(true);
        return;
      }
      setActiveJourneyNodeId(null);
      setActiveTier(tier);
    },
    [progress.hearts, progress.isVip],
  );

  const startNode = useCallback(
    (nodeId: string, tier: DifficultyTier) => {
      const index = JOURNEY_NODES.findIndex((node) => node.id === nodeId);
      if (index < 0) return;
      if (index > 0 && !progress.completedNodeIds.includes(JOURNEY_NODES[index - 1].id)) {
        showToast('Complete the previous case first, agent!', 'coral');
        return;
      }
      if (!progress.isVip && progress.hearts <= 0) {
        setOutOfHeartsOpen(true);
        return;
      }
      playNodePop();
      setActiveJourneyNodeId(nodeId);
      setActiveTier(tier);
      updateProgress((prev) => ({ ...prev, abandonedNodeId: nodeId }));
    },
    [progress.completedNodeIds, progress.hearts, progress.isVip, showToast, updateProgress],
  );

  const completeNode = useCallback(
    (nodeId: string) => {
      updateProgress((prev) =>
        prev.completedNodeIds.includes(nodeId)
          ? prev
          : { ...prev, completedNodeIds: [...prev.completedNodeIds, nodeId] },
      );
      setActiveJourneyNodeId((prev) => (prev === nodeId ? null : prev));
      playNodePop();
    },
    [updateProgress],
  );

  const exitCase = useCallback(() => {
    setActiveTier(null);
    setActiveJourneyNodeId(null);
    if (shouldShowInterstitial(progress.adsRemoved, progress.isVip, progress.casesCompleted)) {
      const meta = getAdMeta('interstitial');
      setActiveAd({ ...meta, onReward: () => {} });
    }
  }, [progress.adsRemoved, progress.casesCompleted, progress.isVip]);

  const triggerAd = useCallback((placement: AdPlacement, onReward: () => void) => {
    const meta = getAdMeta(placement);
    setActiveAd({ ...meta, onReward });
  }, []);

  const completeActiveAd = useCallback(() => {
    if (!activeAd) return;
    const cb = activeAd.onReward;
    setActiveAd(null);
    cb();
  }, [activeAd]);

  const spendOneHeart = useCallback(() => {
    if (progress.isVip) return true;
    let allowed = true;
    updateProgress((prev) => {
      if (prev.hearts <= 0) {
        allowed = false;
        return prev;
      }
      return consumeHeart(prev);
    });
    return allowed;
  }, [progress.isVip, updateProgress]);

  const grantHearts = useCallback(
    (amount: number) => {
      updateProgress((prev) => addHearts(prev, amount));
      playCoinClink();
    },
    [updateProgress],
  );

  const spendCharms = useCallback(
    (amount: number) => {
      if (progress.charms < amount) return false;
      updateProgress((prev) => ({ ...prev, charms: Math.max(0, prev.charms - amount) }));
      return true;
    },
    [progress.charms, updateProgress],
  );

  const grantCharms = useCallback(
    (soft: number, gold = 0) => {
      playCoinClink();
      updateProgress((prev) => ({ ...prev, charms: prev.charms + soft, goldCharms: prev.goldCharms + gold }));
    },
    [updateProgress],
  );

  const refillHeartsWithCharms = useCallback(() => {
    const cost = 40;
    if (progress.charms < cost) {
      showToast('Need 40 Soft Charms to refill a heart.', 'coral');
      return false;
    }
    updateProgress((prev) => addHearts({ ...prev, charms: prev.charms - cost }, 1));
    playCoinClink();
    showToast('+1 Boarding Pass Heart restored!', 'teal');
    return true;
  }, [progress.charms, showToast, updateProgress]);

  const buyStreakFreeze = useCallback(() => {
    const cost = 20;
    if (progress.goldCharms < cost) {
      showToast('Need 20 Gold Charms for a Streak Freeze.', 'coral');
      return false;
    }
    updateProgress((prev) => ({ ...prev, goldCharms: prev.goldCharms - cost, streakFreezes: prev.streakFreezes + 1 }));
    playCoinClink();
    showToast('Streak Freeze equipped!', 'teal');
    return true;
  }, [progress.goldCharms, showToast, updateProgress]);

  const unlockCharmWithGold = useCallback(
    (charmId: string) => {
      const charm = ALL_CHARMS.find((c) => c.id === charmId);
      const price = charm?.goldPrice ?? 0;
      if (!charm || price <= 0 || progress.goldCharms < price) {
        showToast(`Need ${price} Gold Charms to unlock.`, 'coral');
        return false;
      }
      updateProgress((prev) => ({
        ...prev,
        goldCharms: prev.goldCharms - price,
        unlockedCharms: Array.from(new Set([...prev.unlockedCharms, charmId])),
      }));
      playCharmReveal();
      showToast(`${charm.name} unlocked!`, 'gold');
      return true;
    },
    [progress.goldCharms, showToast, updateProgress],
  );

  const setFavoriteCharm = useCallback(
    (charmId: string) => {
      if (!progress.unlockedCharms.includes(charmId)) return;
      updateProgress((prev) => ({ ...prev, favoriteCharmId: charmId }));
      showToast('Pinned to your Home dossier!', 'gold');
    },
    [progress.unlockedCharms, showToast, updateProgress],
  );

  const buyStoreProduct = useCallback(
    (productId: string) => {
      const { nextState, receipt } = purchaseProduct(productId, progress);
      setProgress(nextState);
      saveProgress(nextState);
      playCharmReveal();
      setLastReceipt(receipt);
    },
    [progress],
  );

  const toggleMute = useCallback(() => {
    updateProgress((prev) => {
      const muted = !prev.muted;
      setAudioMuted(muted);
      return { ...prev, muted };
    });
  }, [updateProgress]);

  const applyQuestionResult = useCallback(
    (opts: {
      countryCode: string;
      questionId: string;
      tier: DifficultyTier;
      isCorrect: boolean;
      charmsEarned: number;
      goldEarned: number;
      xpEarned: number;
    }) => {
      let isNewStamp = false;
      updateProgress((prev) => {
        const existing = prev.stamps[opts.countryCode];
        isNewStamp = opts.isCorrect && !existing;
        const nextStamps = { ...prev.stamps };
        if (opts.isCorrect) {
          playStampThud();
          nextStamps[opts.countryCode] = existing
            ? { ...existing, timesSolved: existing.timesSolved + 1 }
            : {
                countryCode: opts.countryCode,
                stampedAt: Date.now(),
                rotationDeg: Math.round((Math.random() - 0.5) * 20),
                tier: opts.tier,
                timesSolved: 1,
              };
        }
        return {
          ...prev,
          xp: prev.xp + opts.xpEarned,
          charms: prev.charms + opts.charmsEarned,
          goldCharms: prev.goldCharms + opts.goldEarned,
          totalAnswered: prev.totalAnswered + 1,
          totalCorrect: prev.totalCorrect + (opts.isCorrect ? 1 : 0),
          solvedQuestionIds: opts.isCorrect
            ? Array.from(new Set([...prev.solvedQuestionIds, opts.questionId]))
            : prev.solvedQuestionIds,
          stamps: nextStamps,
          dailyQuests: {
            ...prev.dailyQuests,
            answered: prev.dailyQuests.answered + 1,
          },
        };
      });
      return { isNewStamp };
    },
    [updateProgress],
  );

  const finalizeCase = useCallback(
    (
      tier: DifficultyTier,
      correctCount: number,
      totalCount: number,
      xpEarned: number,
      charmsEarned: number,
      goldEarned: number,
      newStamps: string[],
    ): CaseSummaryResult => {
      const prevRank = getRankForXp(progress.xp).current;
      const completedNodeIds =
        activeJourneyNodeId && !progress.completedNodeIds.includes(activeJourneyNodeId)
          ? [...progress.completedNodeIds, activeJourneyNodeId]
          : progress.completedNodeIds;

      const starVal = correctCount >= 5 ? 3 : correctCount >= 4 ? 2 : 1;
      const nodeStars = { ...progress.nodeStars };
      if (activeJourneyNodeId) {
        nodeStars[activeJourneyNodeId] = Math.max(nodeStars[activeJourneyNodeId] ?? 0, starVal);
      }

      let withDrops = recordPlayToday({
        ...progress,
        completedNodeIds,
        nodeStars,
        abandonedNodeId: null,
        casesCompleted: progress.casesCompleted + 1,
        tierClears: { ...progress.tierClears, [tier]: (progress.tierClears[tier] ?? 0) + (correctCount >= 3 ? 1 : 0) },
        dailyQuests: {
          ...progress.dailyQuests,
          casesCleared: progress.dailyQuests.casesCleared + 1
        },
        streakDays: Array.from(new Set([...progress.streakDays, getLocalDateKey()])),
      });
      const newCharms = evaluateCharmDrops(withDrops);
      if (newCharms.length > 0) {
        withDrops = { ...withDrops, unlockedCharms: Array.from(new Set([...withDrops.unlockedCharms, ...newCharms])) };
        playCharmReveal();
      }
      setProgress(withDrops);
      saveProgress(withDrops);
      setActiveJourneyNodeId(null);
      const nextRank = getRankForXp(withDrops.xp).current;
      return {
        tier,
        correctCount,
        totalCount,
        xpEarned,
        charmsEarned,
        goldEarned,
        newStamps,
        newCharms,
        rankedUpTo: nextRank.id !== prevRank.id ? nextRank : null,
        streakCount: withDrops.streakCount,
      };
    },
    [activeJourneyNodeId, progress],
  );

  const setLocale = useCallback((code: LocaleCode) => {
    updateProgress((prev) => ({ ...prev, locale: code }));
  }, [updateProgress]);

  const toggleNotifications = useCallback(async () => {
    const enabled = !progress.notificationsEnabled;
    let granted = progress.notificationsEnabled;
    if (enabled) {
      granted = await notificationService.requestNotificationPermission();
    }
    updateProgress((prev) => ({ ...prev, notificationsEnabled: granted }));
    if (granted) {
      await notificationService.scheduleOwlReminders(progress.locale, {
        hasAbandoned: !!progress.abandonedNodeId,
        heartsFullInMs: 0, // calculated elsewhere normally
      });
    } else {
      await notificationService.cancelOwlReminders();
    }
  }, [progress, updateProgress]);

  const sendTestReminder = useCallback(async () => {
    const res = await notificationService.sendTestNotification(progress.locale);
    if (res === 'web_fallback') {
      showToast(`${t('notifTestTitle')} — ${t('notifTestBody')}`, 'info');
    }
  }, [progress.locale, showToast, t]);

  const claimChest = useCallback((nodeId: string) => {
    const node = JOURNEY_NODES.find((n) => n.id === nodeId);
    if (!node || node.kind !== 'chest' || progress.claimedChests.includes(nodeId)) return;

    updateProgress((prev) => ({
      ...prev,
      claimedChests: [...prev.claimedChests, nodeId],
      xp: prev.xp + node.xpBonus,
      charms: prev.charms + node.charmBonus,
      goldCharms: prev.goldCharms + node.goldBonus,
    }));
    confettiService.fireChestConfetti();
    playCoinClink();
    showToast(`${t('chestUnlocked')}! +${node.xpBonus} XP`, 'gold');
  }, [progress.claimedChests, updateProgress, showToast, t]);

  const claimDailyQuest = useCallback((questId: 'answer' | 'clear' | 'combo') => {
    if (progress.dailyQuests.claimedIds.includes(questId)) return;

    const rewards = { xp: 50, charms: 10, gold: 2 };
    updateProgress((prev) => ({
      ...prev,
      xp: prev.xp + rewards.xp,
      charms: prev.charms + rewards.charms,
      goldCharms: prev.goldCharms + rewards.gold,
      dailyQuests: {
        ...prev.dailyQuests,
        claimedIds: [...prev.dailyQuests.claimedIds, questId],
      },
    }));
    confettiService.fireChestConfetti();
    playCoinClink();
    showToast(t(`dailyQuestClaimed_${questId}`), 'gold');
  }, [progress.dailyQuests.claimedIds, updateProgress, showToast, t]);

  const recordCombo = useCallback((combo: number) => {
    updateProgress((prev) => ({
      ...prev,
      dailyQuests: {
        ...prev.dailyQuests,
        maxCombo: Math.max(prev.dailyQuests.maxCombo, combo),
      },
    }));
  }, [updateProgress]);

  const dismissNudge = useCallback(() => setNudgeDismissed(true), []);

  const resetAllData = useCallback(() => {
    const fresh = resetProgress();
    setAudioMuted(fresh.muted);
    setProgress(fresh);
    showToast('Local passport wiped clean.', 'info');
  }, [showToast]);

  const value: GameContextValue = {
    progress,
    msUntilNextHeart,
    mascotMood,
    mascotLine,
    activeTab,
    setActiveTab,
    activeTier,
    activeNodeId,
    startCase,
    startNode,
    completeNode,
    exitCase,
    inspectingCharmId,
    openCharmInspector: setInspectingCharmId,
    closeCharmInspector: () => setInspectingCharmId(null),
    outOfHeartsOpen,
    setOutOfHeartsOpen,
    activeAd,
    triggerAd,
    completeActiveAd,
    cancelActiveAd: () => setActiveAd(null),
    lastReceipt,
    clearReceipt: () => setLastReceipt(null),
    toast,
    showToast,
    spendOneHeart,
    grantHearts,
    spendCharms,
    grantCharms,
    refillHeartsWithCharms,
    buyStreakFreeze,
    unlockCharmWithGold,
    setFavoriteCharm,
    buyStoreProduct,
    toggleMute,
    applyQuestionResult,
    finalizeCase,
    resetAllData,
    locale: progress.locale,
    setLocale,
    t,
    languageModalOpen,
    setLanguageModalOpen,
    remindersModalOpen,
    setRemindersModalOpen,
    toggleNotifications,
    sendTestReminder,
    claimChest,
    claimDailyQuest,
    recordCombo,
    dismissNudge,
    nudgeDismissed,
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
};

export function useGame(): GameContextValue {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used inside GameProvider');
  return ctx;
}
