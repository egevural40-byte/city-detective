import React from 'react';
import { X } from 'lucide-react';
import { motion } from 'framer-motion';
import { useGame } from '../../context/GameContext';
import { getNextPlayableNode, JOURNEY_NODES } from '../../services/journeyService';
import { MascotSvg } from '../ui/MascotSvg';
import { TactileButton } from '../ui/TactileButton';

export const NudgeBanner: React.FC = () => {
  const { progress, t, nudgeDismissed, dismissNudge, startNode } = useGame();
  const abandonedNode = progress.abandonedNodeId
    ? JOURNEY_NODES.find((n) => n.id === progress.abandonedNodeId)
    : undefined;
  const abandoned = Boolean(abandonedNode);
  const playedToday = progress.streakDays.includes(new Date().toISOString().split('T')[0]);

  if (nudgeDismissed || (!abandoned && playedToday)) return null;

  const title = abandoned ? t('nudgeAbandonedTitle') : t('nudgeDailyTitle');
  const body = abandoned ? t('nudgeAbandonedBody') : t('nudgeDailyBody');
  const btnText = abandoned ? t('resumeCase') : t('start');

  const handleAction = () => {
    if (abandonedNode) {
      startNode(abandonedNode.id, abandonedNode.tier);
      return;
    }
    const next = getNextPlayableNode(progress.completedNodeIds, progress.claimedChests);
    if (next && next.kind === 'case') startNode(next.id, next.tier);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative z-20 mb-6"
    >
      <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-3 shadow-card-sm flex items-center gap-3">
        <MascotSvg mood={abandoned ? 'suspicious' : 'idle'} size={48} />
        <div className="flex-1 min-w-0">
          <h4 className="font-display text-sm font-bold leading-tight text-amber-900">{title}</h4>
          <p className="text-[11px] text-amber-700/80 leading-tight line-clamp-2">{body}</p>
        </div>
        <div className="flex items-center gap-2">
          <TactileButton variant="emerald" size="sm" onClick={handleAction}>
            {btnText}
          </TactileButton>
          <button
            onClick={dismissNudge}
            className="p-1 h-6 w-6 flex items-center justify-center rounded-full hover:bg-amber-200/50 text-amber-400 transition-colors"
            aria-label="Dismiss"
          >
            <X size={14} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};
