import React, { Suspense, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Box, Gem, Lock, Pin, Sparkles, X } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { ALL_CHARMS } from '../../services/gameEngine';
import { CharmFoilCard } from './CharmFoilCard';
import { TactileButton } from '../ui/TactileButton';

const LazyCharmModel3D = React.lazy(() => import('./CharmModel3D'));
let manifestPromise: Promise<{ models: string[] }> | null = null;

async function getManifest() {
  if (manifestPromise) return manifestPromise;
  manifestPromise = fetch('/assets/charms/manifest.json').then(res => res.json()).catch(() => ({ models: [] }));
  return manifestPromise;
}

export const CharmInspectorModal: React.FC = () => {
  const { progress, inspectingCharmId, closeCharmInspector, setFavoriteCharm, unlockCharmWithGold } = useGame();
  const [hasGlb, setHasGlb] = useState(false);
  const charm = inspectingCharmId ? ALL_CHARMS.find((c) => c.id === inspectingCharmId) ?? null : null;

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeCharmInspector();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [closeCharmInspector]);

  useEffect(() => {
    let alive = true;
    setHasGlb(false);
    if (!charm) return;
    getManifest().then(({ models }) => {
      if (alive) setHasGlb(models.includes(charm.id));
    });
    return () => { alive = false; };
  }, [charm]);

  const unlocked = charm ? progress.unlockedCharms.includes(charm.id) : false;
  const isPinned = charm ? progress.favoriteCharmId === charm.id : false;

  return (
    <AnimatePresence>
      {charm && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={closeCharmInspector}
        >
          <motion.div
            className="glass-card w-full max-w-xs rounded-3xl p-5"
            initial={{ scale: 0.9, y: 18 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-start justify-between gap-2">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-widest text-gold-light">{charm.rarity} charm</p>
                <h3 className="font-display text-lg font-bold text-white">{unlocked ? charm.name : 'Sealed Relic'}</h3>
              </div>
              <TactileButton variant="ghost" size="sm" onClick={closeCharmInspector} className="p-1.5 rounded-full" aria-label="Close">
                <X className="h-4 w-4" />
              </TactileButton>
            </div>

            {hasGlb && unlocked ? (
              <Suspense fallback={<CharmFoilCard charm={charm} locked={false} />}>
                <LazyCharmModel3D modelPath={charm.modelPath} />
              </Suspense>
            ) : (
              <CharmFoilCard charm={charm} locked={!unlocked} />
            )}

            <div className="mt-3 flex items-center justify-center gap-1.5 rounded-full border border-white/10 bg-navy-950/70 px-3 py-1 font-mono text-[9px] text-slate-300">
              {hasGlb ? <><Box className="h-3 w-3 text-teal" /> 3D GLB Model Active • Drag to spin</> : <><Sparkles className="h-3 w-3 text-gold" /> Enamel Foil 3D • Drag to tilt</>}
            </div>

            <p className="mt-3 text-center text-xs leading-relaxed text-slate-300">
              {unlocked ? charm.description : charm.unlockHint}
            </p>

            <div className="mt-4 space-y-2">
              {unlocked ? (
                <TactileButton
                  variant={isPinned ? 'navy' : 'gold'}
                  fullWidth
                  disabled={isPinned}
                  onClick={() => setFavoriteCharm(charm.id)}
                >
                  <Pin className="h-3.5 w-3.5" /> {isPinned ? 'Pinned on Home Screen' : 'Pin to Home Screen'}
                </TactileButton>
              ) : charm.goldPrice ? (
                <TactileButton variant="gold" fullWidth onClick={() => unlockCharmWithGold(charm.id)}>
                  <Gem className="h-3.5 w-3.5" /> Unlock for {charm.goldPrice} Gold Charms
                </TactileButton>
              ) : (
                <div className="flex items-center justify-center gap-1.5 rounded-2xl border border-white/10 bg-navy-900 py-2.5 text-xs text-slate-400">
                  <Lock className="h-3.5 w-3.5" /> Locked — keep solving cases
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
