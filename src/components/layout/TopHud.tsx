import React from 'react';
import { motion } from 'framer-motion';
import { Flame, Gem, Heart, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { formatCountdown, MAX_HEARTS } from '../../services/heartsService';
import { TactileButton } from '../ui/TactileButton';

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
  const {
    progress,
    msUntilNextHeart,
    mascotMood,
    toggleMute,
    setOutOfHeartsOpen,
    setActiveTab,
  } = useGame();

  const streakPill =
    mascotMood === 'angry'
      ? 'border-coral/40 border-b-coral-dark bg-coral/15 text-coral-light'
      : mascotMood === 'happy'
        ? 'border-emerald/40 border-b-emerald-dark bg-emerald/15 text-emerald-light'
        : 'border-gold/40 border-b-gold-dark bg-gold/10 text-gold-light';

  return (
    <header className="sticky top-0 z-30 w-full border-b-2 border-navy-800 bg-navy-950/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-md items-center justify-between gap-1.5 px-3 py-2">
        {/* Hearts + live regen timer */}
        <button
          onClick={() => (progress.isVip ? setActiveTab('shop') : setOutOfHeartsOpen(true))}
          className="flex items-center gap-1.5 rounded-full border-2 border-b-4 border-coral/40 border-b-coral-dark bg-coral/15 px-2.5 py-1 font-mono text-xs font-bold text-coral-light active:translate-y-0.5 active:border-b-2"
          title="Boarding Pass Hearts"
        >
          <Heart className="h-3.5 w-3.5 fill-coral text-coral" />
          <PopValue key={`hearts-${progress.hearts}`}>
            {progress.isVip ? '∞' : `${progress.hearts}/${MAX_HEARTS}`}
          </PopValue>
          {!progress.isVip && progress.hearts < MAX_HEARTS && msUntilNextHeart > 0 && (
            <span className="font-mono text-[10px] text-coral-light/80">{formatCountdown(msUntilNextHeart)}</span>
          )}
        </button>

        {/* Currency pills */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setActiveTab('shop')}
            className="flex items-center gap-1 rounded-full border-2 border-b-4 border-teal/40 border-b-teal-dark bg-teal/15 px-2.5 py-1 font-mono text-xs font-bold text-teal-light active:translate-y-0.5 active:border-b-2"
            title="Soft Charms"
          >
            <Sparkles className="h-3.5 w-3.5 text-teal" />
            <PopValue key={`charms-${progress.charms}`}>{progress.charms}</PopValue>
          </button>
          <button
            onClick={() => setActiveTab('shop')}
            className="flex items-center gap-1 rounded-full border-2 border-b-4 border-gold/40 border-b-gold-dark bg-gold/15 px-2.5 py-1 font-mono text-xs font-bold text-gold-light active:translate-y-0.5 active:border-b-2"
            title="Gold Charms"
          >
            <Gem className="h-3.5 w-3.5 text-gold" />
            <PopValue key={`gold-${progress.goldCharms}`}>{progress.goldCharms}</PopValue>
          </button>
        </div>

        {/* Streak + audio toggle */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setActiveTab('play')}
            className={`flex items-center gap-1 rounded-full border-2 border-b-4 px-2 py-1 font-mono text-xs font-bold active:translate-y-0.5 active:border-b-2 ${streakPill}`}
            title="Daily Streak"
          >
            <Flame className="h-3.5 w-3.5" />
            <PopValue key={`streak-${progress.streakCount}`}>{progress.streakCount}</PopValue>
          </button>
          <TactileButton
            variant="navy"
            size="sm"
            sound={false}
            onClick={toggleMute}
            aria-label={progress.muted ? 'Unmute audio' : 'Mute audio'}
            className="h-8 w-8 !rounded-xl !p-0"
          >
            {progress.muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
          </TactileButton>
        </div>
      </div>
    </header>
  );
};
