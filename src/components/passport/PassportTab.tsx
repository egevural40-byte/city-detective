import React, { useState } from 'react';
import { BookOpen, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { useGame } from '../../context/GameContext';
import { ALL_CHARMS } from '../../services/gameEngine';
import { CharmVault } from './CharmVault';
import { PassportBook } from './PassportBook';

const SPRING = { stiffness: 420, damping: 22 };

export const PassportTab: React.FC = () => {
  const { progress, t } = useGame();
  const [view, setView] = useState<'passport' | 'vault'>('passport');

  return (
    <div className="space-y-6 pb-24">
      <div className="flex items-baseline justify-between">
        <h2 className="font-display text-2xl font-bold text-slate-800">{t('passportTitle')}</h2>
        <span className="rounded-full bg-stone-200/80 px-3 py-1 text-[11px] font-semibold text-slate-600">
          {view === 'passport' ? `${Object.keys(progress.stamps).length} ${t('stampsTab')}` : `${progress.unlockedCharms.length}/${ALL_CHARMS.length} ${t('charmsTab')}`}
        </span>
      </div>

      <div className="relative grid grid-cols-2 gap-1 rounded-2xl bg-stone-200/80 p-1">
        {(['passport', 'vault'] as const).map((mode) => (
          <button
            key={mode}
            onClick={() => setView(mode)}
            className={`relative z-10 flex items-center justify-center gap-2 py-2 text-xs font-semibold transition-colors ${
              view === mode ? 'text-slate-800' : 'text-slate-500'
            }`}
          >
            {mode === 'passport' ? <BookOpen className="h-3.5 w-3.5" /> : <Sparkles className="h-3.5 w-3.5" />}
            {mode === 'passport' ? t('stampsTab') : t('charmsTab')}
            {view === mode && (
              <motion.div
                layoutId="passport-tab-pill"
                transition={SPRING}
                className="absolute inset-0 z-[-1] rounded-xl bg-white shadow-card-sm"
              />
            )}
          </button>
        ))}
      </div>

      <motion.div key={view} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={SPRING}>
        {view === 'passport' ? <PassportBook /> : <CharmVault />}
      </motion.div>
    </div>
  );
};
