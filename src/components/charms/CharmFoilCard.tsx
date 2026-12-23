import React, { useState } from 'react';
import { motion } from 'framer-motion';
import type { Charm } from '../../types/game';
import { CharmArtwork } from '../ui/CharmArtwork';

interface CharmFoilCardProps {
  charm: Charm;
  locked: boolean;
}

const RIM_STYLES: Record<Charm['rarity'], string> = {
  common: 'border-slate-400 bg-gradient-to-br from-slate-400/20 via-navy-900 to-slate-600/20',
  rare: 'border-cyan-400 bg-gradient-to-br from-cyan-400/30 via-navy-900 to-teal-500/30',
  epic: 'border-violet-500 bg-gradient-to-br from-violet-500/40 via-navy-900 to-amber-400/30',
  legendary: 'border-yellow-400 bg-gradient-to-br from-yellow-400/50 via-amber-900 to-orange-500/50 shadow-glow-gold',
};

export const CharmFoilCard: React.FC<CharmFoilCardProps> = ({ charm, locked }) => {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({ rx: (0.5 - py) * 20, ry: (px - 0.5) * 20, gx: px * 100, gy: py * 100 });
  };

  return (
    <div className="flex justify-center py-1" style={{ perspective: 1000 }}>
      <motion.div
        onPointerMove={handleMove}
        onPointerLeave={() => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 })}
        animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
        transition={{ type: 'spring', stiffness: 420, damping: 22 }}
        className={`relative flex h-56 w-44 flex-col items-center justify-center overflow-hidden rounded-3xl border-2 border-b-4 p-4 select-none touch-none cursor-grab active:cursor-grabbing ${RIM_STYLES[charm.rarity]}`}
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{ background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.4), transparent 60%)` }}
        />
        {(charm.rarity === 'epic' || charm.rarity === 'legendary') && !locked && (
          <div className="pointer-events-none absolute inset-0 foil-holo opacity-50 mix-blend-overlay" />
        )}
        <div className="relative flex h-28 w-28 items-center justify-center" style={{ transform: 'translateZ(30px)' }}>
          <CharmArtwork charmId={charm.id} locked={locked} className="h-24 w-24 drop-shadow-xl" />
        </div>
        <span
          className="relative mt-2 rounded-full border border-white/20 bg-navy-950/80 px-2.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-widest text-white"
          style={{ transform: 'translateZ(20px)' }}
        >
          {charm.rarity}
        </span>
      </motion.div>
    </div>
  );
};
