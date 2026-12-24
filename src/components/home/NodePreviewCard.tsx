import React from 'react';
import { motion } from 'framer-motion';
import { Gem, MapPin, Play, Sparkles, Stamp, Star, X } from 'lucide-react';
import { useGame } from '../../context/GameContext';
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
  const { t } = useGame();
  const tier = TIER_LIST.find((t) => t.id === node.tier);
  const completed = status === 'completed';


  return (
    <div className="fixed inset-0 z-40 flex items-end justify-center sm:items-center">
      <motion.button
        type="button"
        aria-label="Close preview"
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/35 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />

      <motion.div
        initial={{ opacity: 0, y: 80, scale: 0.88 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 60, scale: 0.9 }}
        transition={SPRING}
        className="surface-card relative z-10 mb-24 w-[calc(100%-1.5rem)] max-w-md rounded-3xl p-5 shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close case preview"
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-stone-100 text-slate-500 active:bg-stone-200"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-[10px] font-bold text-slate-600 border border-stone-200">
            {tier?.title ?? node.tier}
          </span>
          <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[10px] font-bold text-indigo-600 border border-indigo-100">
            {node.rewardLabel}
          </span>
          {completed && (
            <span className="ml-auto flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-600 border border-emerald-100">
              <Stamp className="h-3 w-3" /> {t('cleared')}
            </span>
          )}

        </div>

        <h3 className="mt-3 pr-8 font-display text-xl font-bold leading-tight text-slate-800">{node.title}</h3>

        <div className="mt-1 flex flex-wrap items-center gap-2 font-mono text-[11px] text-slate-500">
          <span className="font-bold text-slate-700">{node.shortCode}</span>
          <span className="flex items-center gap-0.5">
            <MapPin className="h-3 w-3" /> {node.region}
          </span>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-3">
          <div className="rounded-2xl bg-amber-50 p-2 text-center border border-amber-100">
            <Star className="mx-auto h-3.5 w-3.5 text-amber-500" /><p className="mt-1 font-mono text-xs font-bold text-amber-700">+{node.xpBonus} {t('xpLabel')}</p>
          </div>
          <div className="rounded-2xl bg-emerald-50 p-2 text-center border border-emerald-100">
            <Sparkles className="mx-auto h-3.5 w-3.5 text-emerald-500" /><p className="mt-1 font-mono text-xs font-bold text-emerald-700">+{node.charmBonus} {t('charmsLabel')}</p>
          </div>
          {node.goldBonus > 0 && (
            <div className="rounded-2xl bg-sky-50 p-2 text-center border border-sky-100">
              <Gem className="mx-auto h-3.5 w-3.5 text-sky-500" /><p className="mt-1 font-mono text-xs font-bold text-sky-700">+{node.goldBonus} {t('goldLabel')}</p>
            </div>
          )}
        </div>


        <TactileButton
          variant="emerald"
          size="lg"
          fullWidth
          onClick={() => onStart(node)}
          className="mt-6 text-lg"
        >
          <Play className="h-5 w-5 mr-2 fill-current" />
          {completed ? t('replayCase') : t('startCase')}
        </TactileButton>

      </motion.div>
    </div>
  );
};
