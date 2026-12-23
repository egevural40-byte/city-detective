import React, { useState } from 'react';
import { Lock, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { useGame } from '../../context/GameContext';
import { ALL_CHARMS } from '../../services/gameEngine';
import type { CharmRarity } from '../../types/game';
import { CharmArtwork } from '../ui/CharmArtwork';

const FILTERS: ('all' | CharmRarity)[] = ['all', 'common', 'rare', 'epic', 'legendary'];
const SPRING = { stiffness: 420, damping: 22 };

const RARITY_CONFIG: Record<CharmRarity, { rim: string; glow: string; accent: string }> = {
  common: { rim: 'border-slate-400', glow: 'shadow-slate-500/20', accent: 'text-slate-300' },
  rare: { rim: 'border-teal', glow: 'shadow-teal-500/30', accent: 'text-teal-light' },
  epic: { rim: 'border-violet-400', glow: 'shadow-violet-500/40', accent: 'text-violet-300' },
  legendary: { rim: 'border-gold', glow: 'shadow-gold-500/50', accent: 'text-gold-light' },
};

export const CharmVault: React.FC = () => {
  const { progress, openCharmInspector } = useGame();
  const [filter, setFilter] = useState<'all' | CharmRarity>('all');

  const visible = filter === 'all' ? ALL_CHARMS : ALL_CHARMS.filter((c) => c.rarity === filter);

  return (
    <div className="space-y-6">
      {/* Tactical Filter Pills */}
      <div className="flex flex-wrap justify-center gap-1.5">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`shrink-0 px-2.5 py-1.5 text-[10px] font-black uppercase rounded-xl border-2 border-b-4 transition-all active:translate-y-1 active:border-b-0 ${
              filter === f
                ? 'bg-gold border-gold-dark text-navy-950'
                : 'bg-navy-900 border-navy-800 text-slate-400 hover:text-slate-300'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Enamel Tile Grid */}
      <div className="grid grid-cols-2 gap-4">
        {visible.map((charm) => {
          const unlocked = progress.unlockedCharms.includes(charm.id);
          const isFav = progress.favoriteCharmId === charm.id;
          const conf = RARITY_CONFIG[charm.rarity];

          return (
            <motion.button
              key={charm.id}
              whileTap={{ scale: 0.96 }}
              transition={SPRING}
              onClick={() => unlocked && openCharmInspector(charm.id)}
              className={`relative flex flex-col items-center p-4 rounded-2xl border-2 border-b-4 transition-all ${
                unlocked
                  ? `${conf.rim} ${conf.glow} bg-gradient-to-br from-navy-800 to-navy-950`
                  : 'border-navy-900 bg-navy-950 opacity-60 grayscale'
              }`}
            >
              {/* Glossy Sheen Overlay */}
              {unlocked && <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-transparent via-white/5 to-white/10 rounded-2xl" />}

              {isFav && unlocked && (
                <div className="absolute -top-2 -right-2 z-10 p-1 rounded-full bg-gold-light text-gold-dark shadow-lg">
                  <Star className="h-3 w-3 fill-current" />
                </div>
              )}

              {!unlocked && (
                <div className="absolute top-2 right-2 p-1 rounded-lg bg-navy-900 text-slate-500 border border-white/10">
                  <Lock className="h-3 w-3" />
                </div>
              )}

              <div className="relative z-10 mb-3 flex h-24 w-24 items-center justify-center">
                <CharmArtwork charmId={charm.id} locked={!unlocked} className="h-20 w-20 drop-shadow-2xl" />
              </div>

              <p className={`font-display text-xs font-black uppercase italic truncate w-full text-center ${unlocked ? 'text-white' : 'text-slate-600'}`}>
                {unlocked ? charm.name : '???'}
              </p>
              <span className={`mt-1 font-mono text-[9px] font-black uppercase tracking-tighter ${unlocked ? conf.accent : 'text-slate-700'}`}>
                {charm.rarity}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};
