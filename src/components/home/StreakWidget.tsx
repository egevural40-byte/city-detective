import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useGame } from '../../context/GameContext';
import { ALL_CHARMS, getRankForXp } from '../../services/gameEngine';
import { MascotSvg } from '../ui/MascotSvg';
import { CharmArtwork } from '../ui/CharmArtwork';

export const StreakWidget: React.FC = () => {
  const { progress, mascotMood, t, openCharmInspector } = useGame();
  const { current: rank, progressPct } = getRankForXp(progress.xp);
  const favCharm = ALL_CHARMS.find((c) => c.id === progress.favoriteCharmId) ?? ALL_CHARMS[0];

  const weekDays = useMemo(() => {
    const now = new Date();
    const dayOfWeek = now.getDay(); // 0 (Sun) to 6 (Sat)
    const diffToMon = now.getDate() - dayOfWeek + (dayOfWeek === 0 ? -6 : 1);
    const monday = new Date(now.setDate(diffToMon));

    return Array.from({ length: 7 }).map((_, i) => {
      const date = new Date(monday);
      date.setDate(monday.getDate() + i);
      return date.toISOString().split('T')[0];
    });
  }, []);

  const todayStr = new Date().toISOString().split('T')[0];

  return (
    <div className="surface-card rounded-3xl p-4 space-y-3 shadow-card-sm">
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <MascotSvg mood={mascotMood} size={58} />
          <div className="min-w-0">
            <h2 className="font-display text-base font-bold text-slate-800">{t('appTitle')}</h2>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{rank.title}</span>
              <div className="h-1.5 flex-1 max-w-[100px] rounded-full bg-stone-100 overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-emerald-400 to-sky-400"
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          </div>
        </div>
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => openCharmInspector(favCharm.id)}
          className="h-12 w-12 rounded-2xl border border-amber-100 bg-amber-50/50 p-1.5 shadow-sm"
        >
          <CharmArtwork charmId={favCharm.id} className="h-full w-full" />
        </motion.button>
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-stone-100">
        <span className="font-display text-xs font-bold text-slate-600">
          {t('streakDays', { n: progress.streakCount })}
        </span>
        <div className="flex gap-2">
          {weekDays.map((date) => {
            const isCompleted = progress.streakDays.includes(date);
            const isToday = date === todayStr;
            return (
              <div key={date} className="relative flex items-center justify-center w-7 h-7">
                <div className={`w-4 h-4 rounded-full transition-all duration-500 ${
                  isCompleted
                    ? 'bg-gradient-to-tr from-orange-400 to-amber-300 shadow-[0_0_8px_rgba(245,158,11,0.5)]'
                    : 'bg-stone-200'
                }`} />
                {isToday && (
                  <div className="absolute inset-0 rounded-full border-2 border-emerald-400 animate-pulse" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
