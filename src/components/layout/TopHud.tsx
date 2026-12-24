import React from 'react';
import { motion } from 'framer-motion';
import { Flame, Gem, Heart, Sparkles, Volume2, VolumeX, Bell, BellRing } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { formatCountdown, MAX_HEARTS } from '../../services/heartsService';
import { SUPPORTED_LOCALES } from '../../types/i18n';
import { FlagIcon } from '../ui/FlagIcon';

const POP_SPRING = { type: 'spring' as const, stiffness: 420, damping: 22 };

const PopValue: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
  <motion.span
    initial={{ scale: 0.7 }}
    animate={{ scale: [1, 1.28, 1] }}
    transition={POP_SPRING}
    className={`inline-block ${className ?? ''}`}
  >
    {children}
  </motion.span>
);

export const TopHud: React.FC = () => {
  const { progress, msUntilNextHeart, toggleMute, setOutOfHeartsOpen, setActiveTab, setLanguageModalOpen, setRemindersModalOpen } = useGame();

  return (
    <header className="safe-top sticky top-0 z-30 border-b border-stone-200/80 bg-white/85 backdrop-blur-md shadow-[0_2px_10px_rgba(15,23,42,0.04)]">
      <div className="mx-auto flex max-w-md items-center justify-between gap-1 px-2 py-2">
        {/* Resources Group */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => (progress.isVip ? setActiveTab('shop') : setOutOfHeartsOpen(true))}
            className="flex items-center gap-1 rounded-full border shadow-card-sm bg-rose-50 border-rose-200 px-2 py-1 font-mono text-[10px] font-bold text-rose-600"
          >
            <Heart className="h-3 w-3 fill-rose-600 text-rose-600" />
            <PopValue key={`hearts-${progress.hearts}`}>
              {progress.isVip ? '∞' : `${progress.hearts}/${MAX_HEARTS}`}
            </PopValue>
            {!progress.isVip && progress.hearts < MAX_HEARTS && msUntilNextHeart > 0 && (
              <span className="ml-1 opacity-70">{formatCountdown(msUntilNextHeart)}</span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('shop')}
            className="flex items-center gap-1 rounded-full border shadow-card-sm bg-sky-50 border-sky-200 px-2 py-1 font-mono text-[10px] font-bold text-sky-700"
          >
            <Sparkles className="h-3 w-3" />
            <PopValue key={`charms-${progress.charms}`}>{progress.charms}</PopValue>
          </button>
        </div>

        {/* Center Status Group */}
        <div className="flex items-center gap-1">
           <button
            onClick={() => setActiveTab('shop')}
            className="flex items-center gap-1 rounded-full border shadow-card-sm bg-amber-50 border-amber-200 px-2 py-1 font-mono text-[10px] font-bold text-amber-700"
          >
            <Gem className="h-3 w-3" />
            <PopValue key={`gold-${progress.goldCharms}`}>{progress.goldCharms}</PopValue>
          </button>

          <button
            onClick={() => setActiveTab('play')}
            className="flex items-center gap-1 rounded-full border shadow-card-sm bg-orange-50 border-orange-200 px-2 py-1 font-mono text-[10px] font-bold text-orange-600"
          >
            <Flame className="h-3 w-3" />
            <PopValue key={`streak-${progress.streakCount}`}>{progress.streakCount}</PopValue>
          </button>
        </div>

        {/* Settings Group */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => setLanguageModalOpen(true)}
            className="flex h-7 w-7 items-center justify-center rounded-full border border-stone-200 bg-white shadow-card-sm overflow-hidden"
            aria-label="Change Language"
          >
            <FlagIcon code={SUPPORTED_LOCALES.find((l) => l.code === progress.locale)?.flagCode ?? 'US'} className="h-full w-full rounded-none shadow-none ring-0" />
          </button>

          <button
            onClick={() => setRemindersModalOpen(true)}
            className="relative flex h-7 w-7 items-center justify-center rounded-full border border-stone-200 bg-white text-slate-600 shadow-card-sm"
            aria-label="Notifications"
          >
            {progress.notificationsEnabled ? <BellRing className="h-3.5 w-3.5" /> : <Bell className="h-3.5 w-3.5" />}
            {progress.notificationsEnabled && (
               <span className="absolute -right-0.5 -top-0.5 flex h-2 w-2">
                 <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                 <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
               </span>
            )}
          </button>

          <button
            onClick={toggleMute}
            className="flex h-7 w-7 items-center justify-center rounded-full border border-stone-200 bg-white text-slate-600 shadow-card-sm"
            aria-label={progress.muted ? 'Unmute' : 'Mute'}
          >
            {progress.muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>
    </header>
  );
};
