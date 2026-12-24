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
  hasMultipleChoice, usedHints, shieldActive, disabled, onUseHint,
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
            className={`relative flex flex-col items-center justify-center p-2 text-center transition border-2 border-b-4 rounded-2xl active:translate-y-[3px] active:border-b-2 font-display font-bold ${
              isArmed
                ? 'bg-amber-50 border-amber-400 border-b-amber-600 text-amber-800 animate-pulse ring-4 ring-amber-200/50'
                : blocked
                ? 'bg-stone-100 border-stone-200 text-stone-400 opacity-70 cursor-not-allowed'
                : 'bg-white border-stone-200 border-b-stone-300 text-slate-700 shadow-card-sm hover:border-stone-300'
            }`}
          >
            <Icon className="h-5 w-5 mb-1" />
            <span className="text-[11px] uppercase leading-tight">{hint.shortLabel}</span>
            <div className="mt-1.5 flex items-center gap-1 font-mono text-[9px] px-1.5 py-0.5 rounded-full bg-slate-100 text-slate-500">
              {isArmed ? 'ARMED' : used ? 'USED' : (
                <>
                  <Sparkles className="h-2 w-2 text-amber-500" /> {hint.charmCost}
                </>
              )}
            </div>
          </motion.button>
        );
      })}
    </div>
  );
};
