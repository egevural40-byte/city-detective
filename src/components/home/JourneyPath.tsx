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

/** Local x/y coords (viewBox 300x340) creating a winding S-curve per tier. */
const NODE_COORDS = [
  { x: 78, y: 68 },
  { x: 222, y: 170 },
  { x: 100, y: 272 },
];

const CONNECTOR_D = 'M 30 4 C 55 22, 78 40, 78 68 C 78 120, 240 112, 222 170 C 205 226, 86 222, 100 272 C 108 300, 140 320, 150 336';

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
    <div className="space-y-5 pb-28">
      <div className="flex items-center justify-between px-1">
        <h2 className="font-display text-base font-bold text-white">Passport Journey</h2>
        <span className="rounded-full border-2 border-navy-700 bg-navy-900 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-light">
          {completedNodeIds.length}/12 CLEARED
        </span>
      </div>

      {JOURNEY_TIERS.map((tierId) => {
        const meta = TIER_LIST.find((tier) => tier.id === tierId);
        const nodes = getNodesByTier(tierId);
        const cleared = nodes.filter((node) => completedNodeIds.includes(node.id)).length;
        if (!meta) return null;

        return (
          <section key={tierId} className="space-y-2">
            {/* Tactile tier banner */}
            <div
              className="tactile-pill flex items-center justify-between rounded-2xl px-3 py-2"
              style={{ borderColor: `${meta.accent}55`, borderBottomColor: `${meta.accent}99` }}
            >
              <div className="flex items-center gap-2">
                <span
                  className="flex h-7 w-7 items-center justify-center rounded-xl border-2 border-b-4 border-navy-950 font-mono text-[10px] font-bold text-navy-950"
                  style={{ background: meta.accent }}
                >
                  0{TIER_LIST.indexOf(meta) + 1}
                </span>
                <div>
                  <h3 className="font-display text-sm font-bold leading-none text-white">{meta.title}</h3>
                  <p className="mt-0.5 text-[10px] text-slate-400">{meta.subtitle}</p>
                </div>
              </div>
              <span className="font-mono text-[11px] font-bold" style={{ color: meta.accent }}>
                {cleared}/3
              </span>
            </div>

            {/* Winding trail canvas */}
            <div className="relative h-[340px] w-full">
              <svg
                className="pointer-events-none absolute inset-0 h-full w-full"
                viewBox="0 0 300 340"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d={CONNECTOR_D}
                  fill="none"
                  stroke="#3B5587"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeDasharray="1 11"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>

              {nodes.map((node, i) => {
                const coord = NODE_COORDS[i];
                const status = getJourneyStatus(node.id, completedNodeIds);
                return (
                  <div
                    key={node.id}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `${(coord.x / 300) * 100}%`, top: `${(coord.y / 340) * 100}%` }}
                  >
                    <JourneyNode
                      iconKey={node.iconKey}
                      status={status}
                      selected={selectedNodeId === node.id}
                      shaking={shakeId === node.id}
                      label={`${node.title} (${status})`}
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
