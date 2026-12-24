import React from 'react';
import { motion } from 'framer-motion';
import { Gift, CheckCircle2 } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { TactileButton } from '../ui/TactileButton';

interface Quest {
  id: 'answer' | 'clear' | 'combo';
  label: string;
  target: number;
  current: number;
  rewards: { charms: number; gold: number };
  color: string;
}

export const DailyQuestsWidget: React.FC = () => {
  const { progress, t, claimDailyQuest } = useGame();

  const quests: Quest[] = [
    {
      id: 'answer',
      label: t('questAnswer'),
      target: 5,
      current: progress.dailyQuests.answered,
      rewards: { charms: 25, gold: 0 },
      color: 'bg-emerald-500'
    },
    {
      id: 'clear',
      label: t('questClear'),
      target: 1,
      current: progress.dailyQuests.casesCleared,
      rewards: { charms: 30, gold: 3 },
      color: 'bg-amber-500'
    },
    {
      id: 'combo',
      label: t('questCombo'),
      target: 3,
      current: progress.dailyQuests.maxCombo,
      rewards: { charms: 20, gold: 2 },
      color: 'bg-sky-500'
    },
  ];

  return (
    <div className="surface-card rounded-3xl p-4 space-y-2.5 shadow-card-sm">
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-display text-sm font-bold text-slate-800">{t('dailyQuests')}</h3>
        <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 text-amber-600 border border-amber-100">
          <Gift size={12} />
          <span className="font-mono text-[10px] font-bold">{quests.filter(q => q.current >= q.target && !progress.dailyQuests.claimedIds.includes(q.id)).length}</span>
        </div>
      </div>

      <div className="space-y-3">
        {quests.map((q) => {
          const isReady = q.current >= q.target;
          const isClaimed = progress.dailyQuests.claimedIds.includes(q.id);
          const progressPct = Math.min(100, (q.current / q.target) * 100);

          return (
            <div key={q.id} className="group flex items-center gap-3">
              <div className="flex-1 space-y-1.5">
                <div className="flex justify-between text-[10px] font-bold text-slate-500 uppercase tracking-wide">
                  <span>{q.label}</span>
                  <span>{q.current}/{q.target}</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-stone-100">
                  <motion.div
                    className={`h-full ${q.color}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${progressPct}%` }}
                    transition={{ type: 'spring', stiffness: 100, damping: 15 }}
                  />
                </div>
              </div>

              <div className="w-24 shrink-0 flex justify-end">
                {isClaimed ? (
                  <div className="flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-emerald-600 border border-emerald-100">
                    <CheckCircle2 size={12} />
                    <span className="text-[10px] font-bold">{t('claimed')}</span>
                  </div>
                ) : isReady ? (
                  <motion.div
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                  >
                    <TactileButton
                      variant="gold"
                      size="sm"
                      onClick={() => claimDailyQuest(q.id)}
                      className="h-7 px-3 text-[10px] font-bold"
                    >
                      {t('claim')}
                    </TactileButton>
                  </motion.div>
                ) : (
                  <div className="text-[10px] font-mono text-slate-400 text-right">
                    +{q.rewards.charms}<span className="text-amber-400">✧</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
