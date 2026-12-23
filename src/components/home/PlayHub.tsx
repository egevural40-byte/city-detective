import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Crown, Flame, Sparkles } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { ALL_CHARMS, getRankForXp } from '../../services/gameEngine';
import { getJourneyStatus } from '../../services/journeyService';
import type { JourneyNode } from '../../types/game';
import { CharmArtwork } from '../ui/CharmArtwork';
import { MascotSvg } from '../ui/MascotSvg';
import { JourneyPath } from './JourneyPath';
import { NodePreviewCard } from './NodePreviewCard';

const MOOD_BADGE = {
  idle: { label: 'FRESH SHIFT', cls: 'border-gold-dark bg-gold/15 text-gold-light' },
  happy: { label: 'ON FIRE', cls: 'border-emerald-dark bg-emerald/20 text-emerald-light' },
  suspicious: { label: 'ON THE CASE', cls: 'border-gold-dark bg-gold/15 text-gold-light' },
  angry: { label: 'STREAK ALERT', cls: 'border-coral-dark bg-coral/20 text-coral-light' },
} as const;

export const PlayHub: React.FC = () => {
  const { progress, mascotMood, mascotLine, startNode, openCharmInspector, showToast } = useGame();
  const [selectedNode, setSelectedNode] = useState<JourneyNode | null>(null);

  const { current: rank, next: nextRank, progressPct } = getRankForXp(progress.xp);
  const favCharm = ALL_CHARMS.find((c) => c.id === progress.favoriteCharmId) ?? ALL_CHARMS[0];
  const badge = MOOD_BADGE[mascotMood];

  return (
    <div className="space-y-4">
      {/* Compact Detective Hero Banner */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="tactile-card-gold relative overflow-hidden rounded-3xl p-3.5"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <MascotSvg mood={mascotMood} size={64} />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className={`rounded-full border-2 px-2 py-0.5 font-mono text-[9px] font-bold ${badge.cls}`}>
                  {badge.label}
                </span>
                {progress.isVip && (
                  <span className="inline-flex items-center gap-0.5 rounded-full border-2 border-gold-dark bg-gold/25 px-2 py-0.5 font-mono text-[9px] font-bold text-gold-light">
                    <Crown className="h-2.5 w-2.5" /> VIP
                  </span>
                )}
              </div>
              <h1 className="mt-1 font-display text-lg font-bold leading-tight text-white">City Detective</h1>
              <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-slate-300">{mascotLine}</p>
            </div>
          </div>

          {/* Pinned favorite Charm 3D badge (tap to inspect) */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 420, damping: 22 }}
            onClick={() => openCharmInspector(favCharm.id)}
            className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-2xl border-2 border-b-4 border-gold-dark bg-navy-900 p-1.5 shadow-glow-gold"
            title={`Inspect ${favCharm.name}`}
          >
            <CharmArtwork charmId={favCharm.id} className="h-9 w-9" />
            <span className="font-mono text-[7px] uppercase tracking-wider text-gold-light">3D Pin</span>
          </motion.button>
        </div>

        {/* Rank / XP spring progress bar */}
        <div className="mt-3 rounded-2xl border-2 border-navy-700 bg-navy-950/70 p-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-display font-bold text-white">
              {rank.title} <span className="font-mono text-[10px] text-slate-400">({rank.badgeCode})</span>
            </span>
            <span className="font-mono text-[11px] font-bold text-gold-light">
              {progress.xp} XP {nextRank ? `/ ${nextRank.minXp}` : 'MAX'}
            </span>
          </div>
          <div className="mt-1.5 h-3 overflow-hidden rounded-full border-2 border-navy-950 bg-navy-800">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-emerald via-teal to-gold"
              initial={{ width: 0 }}
              animate={{ width: `${progressPct}%` }}
              transition={{ type: 'spring', stiffness: 420, damping: 22 }}
            />
          </div>
          <div className="mt-1.5 flex items-center justify-between font-mono text-[10px] text-slate-400">
            <span className="flex items-center gap-1">
              <Flame className="h-3 w-3 text-coral" /> {progress.streakCount}-day streak
            </span>
            <span className="flex items-center gap-1">
              <Sparkles className="h-3 w-3 text-emerald-light" /> {Object.keys(progress.stamps).length} stamps
            </span>
          </div>
        </div>
      </motion.section>

      {/* Winding Passport Journey Path */}
      <JourneyPath
        completedNodeIds={progress.completedNodeIds}
        selectedNodeId={selectedNode?.id ?? null}
        onSelectNode={setSelectedNode}
        onLockedTap={() => showToast('Complete the previous case to unlock this node!', 'coral')}
      />

      {/* Case preview overlay */}
      <AnimatePresence>
        {selectedNode && (
          <NodePreviewCard
            key={selectedNode.id}
            node={selectedNode}
            status={getJourneyStatus(selectedNode.id, progress.completedNodeIds)}
            onClose={() => setSelectedNode(null)}
            onStart={(node) => {
              setSelectedNode(null);
              startNode(node.id, node.tier);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
};
