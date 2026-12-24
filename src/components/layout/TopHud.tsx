import React from 'react';
import { motion } from 'framer-motion';
import { Flame, Gem, Heart, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { formatCountdown, MAX_HEARTS } from '../../services/heartsService';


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
  const { progress, msUntilNextHeart, toggleMute, setOutOfHeartsOpen, setActiveTab } = useGame();

  return (
    <header className="safe-top sticky top-0 z-30 border-b border-stone-200/80 bg-white/85 backdrop-blur-md shadow-[0_2px_10px_rgba(15,23,42,0.04)]">
      <div className="mx-auto flex max-w-md items-center justify-between gap-2 px-3 py-2">
        {/* Hearts */}
        <button
          onClick={() => (progress.isVip ? setActiveTab('shop') : setOutOfHeartsOpen(true))}
          className="flex items-center gap-1.5 rounded-full border shadow-card-sm bg-rose-50 border-rose-200 px-2.5 py-1 font-mono text-xs font-bold text-rose-600"
        >
          <Heart className="h-3.5 w-3.5 fill-rose-600 text-rose-600" />
          <PopValue key={`hearts-${progress.hearts}`}>
            {progress.isVip ? '∞' : `${progress.hearts}/${MAX_HEARTS}`}
          </PopValue>
          {!progress.isVip && progress.hearts < MAX_HEARTS && msUntilNextHeart > 0 && (
            <span className="ml-1 font-mono text-[10px] opacity-70">{formatCountdown(msUntilNextHeart)}</span>
          )}
        </button>

        {/* Currencies */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('shop')}
            className="flex items-center gap-1 rounded-full border shadow-card-sm bg-sky-50 border-sky-200 px-2.5 py-1 font-mono text-xs font-bold text-sky-700"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <PopValue key={`charms-${progress.charms}`}>{progress.charms}</PopValue>
          </button>
          <button
            onClick={() => setActiveTab('shop')}
            className="flex items-center gap-1 rounded-full border shadow-card-sm bg-amber-50 border-amber-200 px-2.5 py-1 font-mono text-xs font-bold text-amber-700"
          >
            <Gem className="h-3.5 w-3.5" />
            <PopValue key={`gold-${progress.goldCharms}`}>{progress.goldCharms}</PopValue>
          </button>
        </div>

        {/* Streak + Mute */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('play')}
            className="flex items-center gap-1 rounded-full border shadow-card-sm bg-orange-50 border-orange-200 px-2.5 py-1 font-mono text-xs font-bold text-orange-600"
          >
            <Flame className="h-3.5 w-3.5" />
            <PopValue key={`streak-${progress.streakCount}`}>{progress.streakCount}</PopValue>
          </button>
          <button
            onClick={toggleMute}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-stone-200 bg-white text-slate-600 shadow-card-sm"
            aria-label={progress.muted ? 'Unmute' : 'Mute'}
          >
            {progress.muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>
    </header>
  );
};
