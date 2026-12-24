import React, { useState } from 'react';
import { Lock, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { useGame } from '../../context/GameContext';
import { ALL_CHARMS } from '../../services/gameEngine';
import type { CharmRarity } from '../../types/game';
import { CharmArtwork } from '../ui/CharmArtwork';

const FILTERS: ('all' | CharmRarity)[] = ['all', 'common', 'rare', 'epic', 'legendary'];
const SPRING = { stiffness: 420, damping: 22 };

const RARITY_COLORS: Record<CharmRarity, string> = {
  common: 'border-slate-200 text-slate-500',
  rare: 'border-sky-300 text-sky-600',
  epic: 'border-violet-300 text-violet-600',
  legendary: 'border-amber-400 text-amber-600',
};

export const CharmVault: React.FC = () => {
  const { progress, openCharmInspector } = useGame();
  const [filter, setFilter] = useState<'all' | CharmRarity>('all');

  const visible = filter === 'all' ? ALL_CHARMS : ALL_CHARMS.filter((c) => c.rarity === filter);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap justify-center gap-1.5">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-full transition-all ${
              filter === f ? 'bg-amber-500 text-white shadow-card-sm' : 'bg-white border border-stone-200 text-slate-600'
            }`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4">
        {visible.map((charm) => {
          const unlocked = progress.unlockedCharms.includes(charm.id);
          const isFav = progress.favoriteCharmId === charm.id;
          const rimClass = RARITY_COLORS[charm.rarity];

          return (
            <motion.button
              key={charm.id}
              whileTap={{ scale: 0.96 }}
              transition={SPRING}
              onClick={() => unlocked && openCharmInspector(charm.id)}
              className={`relative flex flex-col items-center p-4 rounded-3xl border-2 transition-all ${
                unlocked ? `bg-white shadow-card-sm ${rimClass}` : 'bg-white border-stone-100 opacity-60 grayscale'
              }`}
            >
              {isFav && unlocked && (
                <div className="absolute -top-2 -right-2 z-10 p-1 rounded-full bg-amber-400 text-white shadow-lg">
                  <Star className="h-3 w-3 fill-current" />
                </div>
              )}

              {!unlocked && (
                <div className="absolute top-2 right-2 p-1 rounded-lg bg-stone-100 text-stone-400 border border-stone-200">
                  <Lock className="h-3 w-3" />
                </div>
              )}

              <div className="relative z-10 mb-3 flex h-24 w-24 items-center justify-center">
                <CharmArtwork charmId={charm.id} locked={!unlocked} className="h-20 w-20 drop-shadow-sm" />
              </div>

              <p className={`font-display text-xs font-bold truncate w-full text-center ${unlocked ? 'text-slate-800' : 'text-slate-400'}`}>
                {unlocked ? charm.name : 'Unknown'}
              </p>
              <span className={`mt-1 font-mono text-[9px] font-bold uppercase ${unlocked ? RARITY_COLORS[charm.rarity].split(' ')[1] : 'text-stone-400'}`}>
                {charm.rarity}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};
