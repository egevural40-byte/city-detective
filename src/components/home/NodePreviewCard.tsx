import React from 'react';
import { motion } from 'framer-motion';
import { Gem, MapPin, Play, Sparkles, Stamp, Star, X } from 'lucide-react';
import { TIER_LIST } from '../../services/gameEngine';
import type { JourneyNode, JourneyNodeStatus } from '../../types/game';
import { TactileButton } from '../ui/TactileButton';

interface NodePreviewCardProps {
  node: JourneyNode;
  status: JourneyNodeStatus;
  onClose: () => void;
  onStart: (node: JourneyNode) => void;
}

const SPRING = { type: 'spring' as const, stiffness: 420, damping: 22 };

export const NodePreviewCard: React.FC<NodePreviewCardProps> = ({ node, status, onClose, onStart }) => {
  const tier = TIER_LIST.find((t) => t.id === node.tier);
  const completed = status === 'completed';

  return (
    <div className="fixed inset-0 z-40 flex items-end justify-center sm:items-center">
      <motion.button
        type="button"
        aria-label="Close preview"
        onClick={onClose}
        className="absolute inset-0 bg-navy-950/70 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />

      <motion.div
        initial={{ opacity: 0, y: 80, scale: 0.88 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 60, scale: 0.9 }}
        transition={SPRING}
        className="tactile-card-gold relative z-10 mb-24 w-[calc(100%-1.5rem)] max-w-md rounded-3xl p-4"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close case preview"
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-xl border-2 border-b-4 border-navy-950 bg-navy-800 text-slate-300 active:translate-y-0.5 active:border-b-2"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="rounded-full border-2 border-gold-dark bg-gold/20 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-gold-light">
            {tier?.title ?? node.tier}
          </span>
          <span className="rounded-full border-2 border-navy-700 bg-navy-900 px-2.5 py-0.5 font-mono text-[10px] font-bold text-slate-300">
            {node.rewardLabel}
          </span>
          {completed && (
            <span className="ml-auto flex items-center gap-1 rounded-full border-2 border-emerald-dark bg-emerald/20 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-light">
              <Stamp className="h-3 w-3" /> CLEARED
            </span>
          )}
        </div>

        <h3 className="mt-2 pr-8 font-display text-xl font-bold leading-tight text-white">{node.title}</h3>

        <div className="mt-1 flex flex-wrap items-center gap-2 font-mono text-[11px] text-slate-400">
          <span className="font-bold text-teal-light">{node.shortCode}</span>
          <span className="flex items-center gap-0.5">
            <MapPin className="h-3 w-3" /> {node.region}
          </span>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2">
          <div className="tactile-pill rounded-xl px-2 py-2 text-center">
            <Star className="mx-auto h-3.5 w-3.5 text-gold" />
            <p className="mt-0.5 font-mono text-xs font-bold text-gold-light">+{node.xpBonus} XP</p>
          </div>
          <div className="tactile-pill rounded-xl px-2 py-2 text-center">
            <Sparkles className="mx-auto h-3.5 w-3.5 text-emerald-light" />
            <p className="mt-0.5 font-mono text-xs font-bold text-emerald-light">+{node.charmBonus}</p>
          </div>
          <div className="tactile-pill rounded-xl px-2 py-2 text-center">
            <Gem className="mx-auto h-3.5 w-3.5 text-teal" />
            <p className="mt-0.5 font-mono text-xs font-bold text-teal-light">+{node.goldBonus} Gold</p>
          </div>
        </div>

        <TactileButton
          variant="emerald"
          size="lg"
          fullWidth
          onClick={() => onStart(node)}
          className="mt-4 text-lg"
        >
          <Play className="h-5 w-5 fill-navy-950" />
          {completed ? 'REPLAY' : 'START'}
        </TactileButton>
      </motion.div>
    </div>
  );
};
