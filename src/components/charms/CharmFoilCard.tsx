import React, { useState } from 'react';
import { motion } from 'framer-motion';
import type { Charm } from '../../types/game';
import { CharmArtwork } from '../ui/CharmArtwork';

interface CharmFoilCardProps {
  charm: Charm;
  locked: boolean;
}

const RIM_GRADIENTS: Record<Charm['rarity'], string> = {
  common: 'border-slate-300 bg-gradient-to-br from-slate-100 via-white to-slate-200',
  rare: 'border-sky-300 bg-gradient-to-br from-sky-100 via-white to-sky-200',
  epic: 'border-violet-300 bg-gradient-to-br from-violet-100 via-white to-violet-200',
  legendary: 'border-amber-400 bg-gradient-to-br from-amber-100 via-white to-amber-200 shadow-sm',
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
        className={`relative flex h-56 w-44 flex-col items-center justify-center overflow-hidden rounded-3xl border-2 p-4 select-none touch-none cursor-grab active:cursor-grabbing ${RIM_GRADIENTS[charm.rarity]}`}
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{ background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.8), transparent 60%)` }}
        />
        <div className="relative flex h-28 w-28 items-center justify-center" style={{ transform: 'translateZ(30px)' }}>
          <CharmArtwork charmId={charm.id} locked={locked} className="h-24 w-24 drop-shadow-md" />
        </div>
        <span
          className="relative mt-2 rounded-full border border-stone-200 bg-white/80 px-2.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-widest text-slate-600"
          style={{ transform: 'translateZ(20px)' }}
        >
          {charm.rarity}
        </span>
      </motion.div>
    </div>
  );
};
