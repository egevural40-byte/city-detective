import React from 'react';
import { motion } from 'framer-motion';
import { Eye, Shield, Sparkles, Scissors } from 'lucide-react';
import { playClick } from '../../services/soundService';
import hintsData from '../../data/hints.json';
import type { HintConfig, HintId } from '../../types/game';

const HINTS = hintsData as HintConfig[];

interface HintBarProps {
  hasMultipleChoice: boolean;
  usedHints: Set<HintId>;
  shieldActive: boolean;
  disabled: boolean;
  onUseHint: (hint: HintConfig) => void;
}

export const HintBar: React.FC<HintBarProps> = ({
  hasMultipleChoice,
  usedHints,
  shieldActive,
  disabled,
  onUseHint,
}) => {
  const iconFor = (id: HintId) => {
    if (id === 'fifty_fifty') return Scissors;
    if (id === 'detective_clue') return Eye;
    return Shield;
  };

  return (
    <div className="grid grid-cols-3 gap-3">
      {HINTS.map((hint) => {
        const Icon = iconFor(hint.id);
        const unavailable = hint.id === 'fifty_fifty' && !hasMultipleChoice;
        const used = usedHints.has(hint.id);
        const isArmed = hint.id === 'second_chance' && shieldActive;
        const blocked = disabled || used || unavailable;

        return (
          <motion.button
            key={hint.id}
            disabled={blocked}
            whileTap={{ scale: 0.94 }}
            onClick={() => {
              playClick();
              onUseHint(hint);
            }}
            className={`relative flex flex-col items-center justify-center p-2 text-center transition border-2 border-b-4 rounded-2xl active:translate-y-1 active:border-b-0 font-display font-bold ${
              isArmed
                ? 'bg-gold border-gold-dark text-navy-950 animate-pulse ring-4 ring-gold/30'
                : blocked
                ? 'bg-navy-900 border-navy-950 text-slate-600 opacity-60 cursor-not-allowed'
                : 'bg-navy-800 border-navy-950 text-slate-200 hover:border-teal/50'
            }`}
          >
            <Icon className="h-5 w-5 mb-1" />
            <span className="text-[11px] uppercase leading-tight">{hint.shortLabel}</span>
            <div className="mt-1.5 flex items-center gap-1 font-mono text-[9px] px-1.5 py-0.5 rounded-full bg-black/20 text-slate-300">
              {isArmed ? (
                'ARMED'
              ) : used ? (
                'USED'
              ) : (
                <>
                  <Sparkles className="h-2 w-2 text-teal-light" /> {hint.charmCost}
                </>
              )}
            </div>
          </motion.button>
        );
      })}
    </div>
  );
};
