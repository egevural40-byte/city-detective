import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useGame } from '../../context/GameContext';
import { ALL_CHARMS, getRankForXp } from '../../services/gameEngine';
import { getJourneyStatus } from '../../services/journeyService';
import type { JourneyNode } from '../../types/game';
import { CharmArtwork } from '../ui/CharmArtwork';
import { MascotSvg } from '../ui/MascotSvg';
import { JourneyPath } from './JourneyPath';
import { NodePreviewCard } from './NodePreviewCard';

export const PlayHub: React.FC = () => {
  const { progress, mascotMood, mascotLine, startNode, openCharmInspector, showToast } = useGame();
  const [selectedNode, setSelectedNode] = useState<JourneyNode | null>(null);

  const { current: rank, next: nextRank, progressPct } = getRankForXp(progress.xp);
  const favCharm = ALL_CHARMS.find((c) => c.id === progress.favoriteCharmId) ?? ALL_CHARMS[0];

  return (
    <div className="space-y-6">
      {/* Greeting Card */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="surface-card rounded-3xl p-4 shadow-card-sm"
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <MascotSvg mood={mascotMood} size={64} />
            <div className="min-w-0">
              <h1 className="font-display text-lg font-bold text-slate-800">City Detective</h1>
              <div className="flex items-baseline gap-2">
                <span className="font-display text-sm font-semibold text-slate-600">{rank.title}</span>
                <span className="font-mono text-[10px] text-slate-400">{progress.xp} / {nextRank?.minXp ?? 'MAX'} XP</span>
              </div>
              <p className="mt-1 text-xs text-slate-500">{mascotLine}</p>
            </div>
          </div>

          <motion.button
            whileTap={{ scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 420, damping: 22 }}
            onClick={() => openCharmInspector(favCharm.id)}
            className="h-14 w-14 shrink-0 rounded-2xl border border-amber-200 bg-amber-50/60 shadow-card-sm p-1.5"
            title={`Inspect ${favCharm.name}`}
          >
            <CharmArtwork charmId={favCharm.id} className="h-full w-full" />
          </motion.button>
        </div>

        {/* XP Progress */}
        <div className="mt-4 space-y-1.5">
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-stone-100">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-sky-400"
              initial={{ width: 0 }}
              animate={{ width: `${progressPct}%` }}
              transition={{ type: 'spring', stiffness: 420, damping: 22 }}
            />
          </div>
        </div>
      </motion.section>

      <JourneyPath
        completedNodeIds={progress.completedNodeIds}
        selectedNodeId={selectedNode?.id ?? null}
        onSelectNode={setSelectedNode}
        onLockedTap={() => showToast('Complete the previous case to unlock this node!', 'coral')}
      />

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
