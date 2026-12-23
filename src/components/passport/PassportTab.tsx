import React, { useState } from 'react';
import { BookOpen, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { useGame } from '../../context/GameContext';
import { ALL_CHARMS } from '../../services/gameEngine';
import { CharmVault } from './CharmVault';
import { PassportBook } from './PassportBook';

const SPRING = { stiffness: 420, damping: 22 };

export const PassportTab: React.FC = () => {
  const { progress } = useGame();
  const [view, setView] = useState<'passport' | 'vault'>('passport');

  return (
    <div className="space-y-6 pb-24">
      <div className="flex items-end justify-between">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest text-gold-light mb-1">
            Field Credentials
          </p>
          <h2 className="font-display text-3xl font-black text-white italic tracking-tight">
            {view === 'passport' ? 'PASSPORT BOOK' : 'CHARM VAULT'}
          </h2>
        </div>
        <span className="font-mono text-xs font-bold text-slate-400 bg-navy-900 px-2 py-1 rounded-lg border border-white/10">
          {view === 'passport'
            ? `${Object.keys(progress.stamps).length} STAMPS`
            : `${progress.unlockedCharms.length}/${ALL_CHARMS.length} CHARMS`}
        </span>
      </div>

      {/* Tactical Segmented Switch */}
      <div className="relative grid grid-cols-2 gap-2 rounded-2xl bg-navy-950 p-2 border-2 border-navy-900 shadow-inner">
        {(['passport', 'vault'] as const).map((mode) => (
          <button
            key={mode}
            onClick={() => setView(mode)}
            className={`relative z-10 flex items-center justify-center gap-2 py-3 text-xs font-black uppercase transition-colors ${
              view === mode ? 'text-white' : 'text-slate-500'
            }`}
          >
            {mode === 'passport' ? <BookOpen className="h-4 w-4" /> : <Sparkles className="h-4 w-4" />}
            {mode === 'passport' ? 'Stamps' : 'Vault'}
            {view === mode && (
              <motion.div
                layoutId="passport-tab-pill"
                transition={SPRING}
                className="absolute inset-0 z-[-1] rounded-xl bg-navy-800 border-2 border-b-4 border-navy-700 shadow-lg"
              />
            )}
          </button>
        ))}
      </div>

      <motion.div
        key={view}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={SPRING}
      >
        {view === 'passport' ? <PassportBook /> : <CharmVault />}
      </motion.div>
    </div>
  );
};
