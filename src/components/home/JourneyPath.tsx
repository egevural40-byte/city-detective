import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useGame } from '../../context/GameContext';
import { getJourneyStatus, getNodesByUnit } from '../../services/journeyService';
import { TIER_LIST } from '../../services/gameEngine';
import type { JourneyNode as JourneyNodeType } from '../../types/game';
import { JourneyNode } from './JourneyNode';

interface JourneyPathProps {
  completedNodeIds: string[];
  selectedNodeId: string | null;
  onSelectNode: (node: JourneyNodeType) => void;
  onLockedTap: () => void;
}

const UNIT_CONFIG = [
  { unit: 1, key: 'unit1', color: 'from-emerald-400 to-emerald-600', accent: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
  { unit: 2, key: 'unit2', color: 'from-sky-400 to-sky-600', accent: 'bg-sky-50', text: 'text-sky-700', border: 'border-sky-200' },
  { unit: 3, key: 'unit3', color: 'from-amber-400 to-amber-600', accent: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' },
  { unit: 4, key: 'unit4', color: 'from-rose-400 to-rose-600', accent: 'bg-rose-50', text: 'text-rose-700', border: 'border-rose-200' },
  { unit: 5, key: 'unit5', color: 'from-indigo-400 to-indigo-600', accent: 'bg-indigo-50', text: 'text-indigo-700', border: 'border-indigo-200' },
  { unit: 6, key: 'unit6', color: 'from-violet-400 to-violet-600', accent: 'bg-violet-50', text: 'text-violet-700', border: 'border-violet-200' },
];

const NODE_COORDS = [
  { x: 86, y: 58 }, { x: 230, y: 142 }, { x: 90, y: 226 }, { x: 230, y: 310 }, { x: 160, y: 392 },
];

const SCENERY = [
  { img: '/assets/art/charms/istanbul_galata.webp', x: 215, y: 28 },
  { img: '/assets/art/charms/tokyo_torii.webp', x: 26, y: 148 },
  { img: '/assets/art/charms/paris_croissant_tower.webp', x: 228, y: 210 },
  { img: '/assets/art/charms/london_phone_booth.webp', x: 24, y: 320 },
];

export const JourneyPath: React.FC<JourneyPathProps> = ({
  completedNodeIds, selectedNodeId, onSelectNode, onLockedTap,
}) => {
  const { progress, t } = useGame();
  const [shakeId, setShakeId] = useState<string | null>(null);

  useEffect(() => {
    if (!shakeId) return;
    const id = window.setTimeout(() => setShakeId(null), 450);
    return () => window.clearTimeout(id);
  }, [shakeId]);

  return (
    <div className="space-y-8 pb-28">
      {UNIT_CONFIG.map((cfg) => {
        const nodes = getNodesByUnit(cfg.unit);
        const cleared = nodes.filter((n) => (n.kind === 'chest' ? progress.claimedChests.includes(n.id) : completedNodeIds.includes(n.id))).length;
        const tierMeta = TIER_LIST.find((item) => item.id === nodes[0]?.tier);

        return (
          <section key={cfg.unit} className="space-y-4">
            <div className={`relative overflow-hidden rounded-3xl p-4 shadow-card-sm border-b-4 ${cfg.border} bg-gradient-to-br ${cfg.accent}`}>
              <div className={`absolute top-0 right-0 w-24 h-24 rounded-full blur-2xl opacity-20 bg-gradient-to-br ${cfg.color}`} />
              <div className="flex items-center justify-between relative z-10">
                <div className="flex items-center gap-3">
                  <div className={`flex h-8 w-8 items-center justify-center rounded-xl text-white font-display font-black shadow-md bg-gradient-to-br ${cfg.color}`}>
                    {cfg.unit}
                  </div>
                  <div>
                    <h3 className={`font-display text-lg font-bold ${cfg.text}`}>{t(cfg.key)}</h3>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">{tierMeta?.title ?? 'Detective Tier'}</p>
                  </div>
                </div>
                <div className={`px-3 py-1 rounded-full font-mono text-xs font-bold ${cfg.text} bg-white/80 border ${cfg.border}`}>
                  {cleared}/{nodes.length}
                </div>
              </div>
            </div>

            <div className="relative mx-auto h-[440px] w-[320px]">
              <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 320 440" aria-hidden="true">
                {NODE_COORDS.map((coord, i) => {
                  const next = NODE_COORDS[i + 1];
                  const nodeI = nodes[i];
                  if (!next || !nodeI) return null;
                  const done = nodeI.kind === 'chest' ? progress.claimedChests.includes(nodeI.id) : completedNodeIds.includes(nodeI.id);
                  return (
                    <motion.path
                      key={`path-${cfg.unit}-${i}`}
                      d={`M ${coord.x} ${coord.y} C ${coord.x} ${(coord.y + next.y) / 2}, ${next.x} ${(coord.y + next.y) / 2}, ${next.x} ${next.y}`}
                      fill="none"
                      stroke={done ? '#22C55E' : '#CBD5E1'}
                      strokeWidth="6"
                      strokeDasharray="2 12"
                      strokeLinecap="round"
                      initial={{ opacity: 0.25 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.6, delay: i * 0.1 }}
                    />
                  );
                })}
              </svg>

              {SCENERY.map((item, idx) => (
                <motion.img
                  key={`scene-${cfg.unit}-${idx}`}
                  src={item.img}
                  alt=""
                  className="absolute pointer-events-none opacity-85 drop-shadow-md w-12 h-12 object-contain"
                  style={{ left: item.x, top: item.y }}
                  animate={{ y: [0, -8, 0], rotate: [-2, 2, -2] }}
                  transition={{ repeat: Infinity, duration: 3 + idx * 0.7, ease: 'easeInOut' }}
                />
              ))}

              {nodes.map((node, i) => {
                const coord = NODE_COORDS[i % NODE_COORDS.length];
                const status = getJourneyStatus(node.id, completedNodeIds, progress.claimedChests);
                return (
                  <div key={node.id} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${(coord.x / 320) * 100}%`, top: `${(coord.y / 440) * 100}%` }}>
                    <JourneyNode
                      title={node.title}
                      iconKey={node.iconKey}
                      status={status}
                      selected={selectedNodeId === node.id}
                      shaking={shakeId === node.id}
                      kind={node.kind}
                      stars={progress.nodeStars[node.id] ?? 0}
                      onPress={() => {
                        if (status === 'locked') { setShakeId(node.id); onLockedTap(); return; }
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
