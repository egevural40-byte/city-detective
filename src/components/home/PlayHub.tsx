import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useGame } from '../../context/GameContext';
import { getJourneyStatus } from '../../services/journeyService';
import type { JourneyNode } from '../../types/game';
import { JourneyPath } from './JourneyPath';
import { NodePreviewCard } from './NodePreviewCard';
import { NudgeBanner } from './NudgeBanner';
import { StreakWidget } from './StreakWidget';
import { DailyQuestsWidget } from './DailyQuestsWidget';

export const PlayHub: React.FC = () => {
  const { progress, startNode, claimChest, showToast } = useGame();
  const [selectedNode, setSelectedNode] = useState<JourneyNode | null>(null);

  const handleNodeSelect = (node: JourneyNode) => {
    if (node.kind === 'chest') {
      const status = getJourneyStatus(node.id, progress.completedNodeIds, progress.claimedChests);
      if (status === 'locked') {
         showToast('This treasure is locked! Advance further to reach it.', 'coral');
         return;
      }
      claimChest(node.id);
      return;
    }
    setSelectedNode(node);
  };

  return (
    <div className="space-y-6 max-w-screen-md mx-auto px-4 py-6">
      <NudgeBanner />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <StreakWidget />
        <DailyQuestsWidget />
      </div>

      <JourneyPath
        completedNodeIds={progress.completedNodeIds}
        selectedNodeId={selectedNode?.id ?? null}
        onSelectNode={handleNodeSelect}
        onLockedTap={() => showToast('Complete the previous case to unlock this node!', 'coral')}
      />

      <AnimatePresence>
        {selectedNode && (
          <NodePreviewCard
            key={selectedNode.id}
            node={selectedNode}
            status={getJourneyStatus(selectedNode.id, progress.completedNodeIds, progress.claimedChests)}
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
