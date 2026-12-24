import React, { useEffect, useState } from 'react';
import { TIER_LIST } from '../../services/gameEngine';
import { getJourneyStatus, getNodesByTier, JOURNEY_TIERS } from '../../services/journeyService';
import type { JourneyNode as JourneyNodeType } from '../../types/game';
import { JourneyNode } from './JourneyNode';

interface JourneyPathProps {
  completedNodeIds: string[];
  selectedNodeId: string | null;
  onSelectNode: (node: JourneyNodeType) => void;
  onLockedTap: () => void;
}

const NODE_COORDS = [
  { x: 86, y: 66 },
  { x: 234, y: 166 },
  { x: 102, y: 264 },
];

const CONNECTOR_D = 'M 86 66 C 86 118, 234 110, 234 166 C 234 220, 102 214, 102 264';

const TIER_STYLES: Record<string, { bg: string; text: string }> = {
  tourist: { bg: 'bg-sky-50', text: 'text-sky-700' },
  traveler: { bg: 'bg-emerald-50', text: 'text-emerald-700' },
  field_agent: { bg: 'bg-amber-50', text: 'text-amber-700' },
  master_detective: { bg: 'bg-violet-50', text: 'text-violet-700' },
};

export const JourneyPath: React.FC<JourneyPathProps> = ({
  completedNodeIds,
  selectedNodeId,
  onSelectNode,
  onLockedTap,
}) => {
  const [shakeId, setShakeId] = useState<string | null>(null);

  useEffect(() => {
    if (!shakeId) return;
    const id = window.setTimeout(() => setShakeId(null), 450);
    return () => window.clearTimeout(id);
  }, [shakeId]);

  return (
    <div className="space-y-6 pb-28">
      <div className="flex items-center justify-between px-1">
        <h2 className="font-display text-lg font-bold text-slate-800">Your Journey</h2>
        <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-600 border border-emerald-200">
          {completedNodeIds.length}/12
        </span>
      </div>

      {JOURNEY_TIERS.map((tierId) => {
        const meta = TIER_LIST.find((tier) => tier.id === tierId);
        const nodes = getNodesByTier(tierId);
        const cleared = nodes.filter((node) => completedNodeIds.includes(node.id)).length;
        if (!meta) return null;

        const style = TIER_STYLES[tierId] || TIER_STYLES.tourist;

        return (
          <section key={tierId} className="space-y-3">
            <div className={`flex items-center justify-between rounded-2xl p-2 shadow-sm border border-stone-200 ${style.bg}`}>
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-white border border-stone-200 font-mono text-[10px] font-bold text-slate-600">
                  {TIER_LIST.indexOf(meta) + 1}
                </span>
                <h3 className={`font-display text-sm font-bold ${style.text}`}>{meta.title}</h3>
              </div>
              <span className={`font-mono text-[11px] font-bold ${style.text}`}>
                {cleared}/3
              </span>
            </div>

            <div className="relative mx-auto h-[330px] w-[320px]">
              <svg
                className="pointer-events-none absolute inset-0 h-full w-full"
                viewBox="0 0 320 330"
                aria-hidden="true"
              >
                <path
                  d={CONNECTOR_D}
                  fill="none"
                  stroke="#CBD5E1"
                  strokeWidth="6"
                  strokeDasharray="2 14"
                  strokeLinecap="round"
                />
              </svg>

              {nodes.map((node, i) => {
                const coord = NODE_COORDS[i % NODE_COORDS.length];
                const status = getJourneyStatus(node.id, completedNodeIds);
                return (
                  <div
                    key={node.id}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `${(coord.x / 320) * 100}%`, top: `${(coord.y / 330) * 100}%` }}
                  >
                    <JourneyNode
                      title={node.title}
                      iconKey={node.iconKey}
                      status={status}
                      selected={selectedNodeId === node.id}
                      shaking={shakeId === node.id}
                      onPress={() => {
                        if (status === 'locked') {
                          setShakeId(node.id);
                          onLockedTap();
                          return;
                        }
                        onSelectNode(node);
                      }}
                    />
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
};
