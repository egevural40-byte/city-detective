import React from 'react';
import { motion } from 'framer-motion';
import type { MascotMood } from '../../types/game';

interface MascotSvgProps {
  mood: MascotMood;
  size?: number;
  className?: string;
}

const MOOD_ASSETS: Record<MascotMood, string> = {
  happy: './assets/art/mascot-happy.webp',
  angry: './assets/art/mascot-angry.webp',
  idle: './assets/art/mascot-idle.webp',
  suspicious: './assets/art/mascot-idle.webp',
};

const ANIMATIONS: Record<MascotMood, any> = {
  idle: { y: [0, -4, 0], transition: { repeat: Infinity, duration: 3, ease: 'easeInOut' } },
  happy: { y: [0, -8, 0], scale: [1, 1.05, 1], transition: { repeat: Infinity, duration: 0.8, ease: 'easeInOut' } },
  suspicious: { rotate: [0, -6, 0], transition: { repeat: Infinity, duration: 2, ease: 'easeInOut' } },
  angry: { x: [0, -2, 2, -2, 2, 0], transition: { repeat: Infinity, duration: 0.5, ease: 'linear' } },
};

export const MascotSvg: React.FC<MascotSvgProps> = ({ mood, size = 76, className = '' }) => {
  return (
    <motion.div
      className={`relative inline-flex shrink-0 items-center justify-center ${className}`}
      style={{ width: size, height: size }}
      animate={ANIMATIONS[mood]}
    >
      <div className="bg-white rounded-full shadow-card-sm ring-1 ring-stone-200/80 overflow-hidden w-full h-full flex items-center justify-center">
        <img
          src={MOOD_ASSETS[mood]}
          alt=""
          className="w-full h-full object-contain scale-105 mix-blend-multiply"
        />
      </div>
    </motion.div>
  );
};
