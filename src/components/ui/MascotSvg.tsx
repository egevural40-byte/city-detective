import React from 'react';
import { motion } from 'framer-motion';
import type { MascotMood } from '../../types/game';

interface MascotSvgProps {
  mood: MascotMood;
  size?: number;
  className?: string;
}

const AURA: Record<MascotMood, string> = {
  idle: 'rgba(245,158,11,0.2)',
  happy: 'rgba(34,197,94,0.32)',
  suspicious: 'rgba(245,158,11,0.3)',
  angry: 'rgba(239,68,68,0.34)',
};

const BODY_ANIM: Record<MascotMood, Record<string, number | number[]>> = {
  idle: { y: [0, -2, 0], scale: [1, 1.025, 1] },
  happy: { y: [0, -10, 0], scale: [1, 1.08, 1], rotate: [0, -4, 4, 0] },
  suspicious: { rotate: [-5, -5, -3, -5], y: [0, -1, 0] },
  angry: { x: [0, -4, 4, -3, 3, 0], rotate: [0, -3, 3, -2, 2, 0] },
};

const BODY_TRANSITION: Record<MascotMood, Record<string, number | string>> = {
  idle: { repeat: Infinity, duration: 3, ease: 'easeInOut' },
  happy: { repeat: Infinity, duration: 0.9, ease: 'easeInOut' },
  suspicious: { repeat: Infinity, duration: 2.4, ease: 'easeInOut' },
  angry: { repeat: Infinity, duration: 0.55, ease: 'easeInOut' },
};

export const MascotSvg: React.FC<MascotSvgProps> = ({ mood, size = 76, className = '' }) => {
  const eyeColor = mood === 'angry' ? '#EF4444' : mood === 'happy' ? '#22C55E' : '#F59E0B';
  const isHappy = mood === 'happy';
  const isAngry = mood === 'angry';
  const isSuspicious = mood === 'suspicious';

  return (
    <motion.div
      className={`relative inline-flex shrink-0 items-center justify-center ${className}`}
      style={{ width: size, height: size }}
      animate={BODY_ANIM[mood]}
      transition={BODY_TRANSITION[mood]}
    >
      <div className="pointer-events-none absolute inset-0 rounded-full blur-xl" style={{ background: AURA[mood] }} />

      <motion.svg
        viewBox="0 0 100 100"
        className="relative h-full w-full drop-shadow-lg"
        aria-label={`Agent Hoot (${mood})`}
        animate={isAngry ? { rotate: [-2, 2, -2] } : isSuspicious ? { rotate: -6 } : {}}
        transition={{ repeat: isAngry ? Infinity : 0, duration: 0.3 }}
      >
        {/* Red steam puffs when angry */}
        {isAngry && (
          <motion.g fill="#FCA5A5" animate={{ opacity: [0.4, 1, 0.4], scale: [0.9, 1.15, 0.9] }} transition={{ repeat: Infinity, duration: 0.5 }}>
            <circle cx="14" cy="24" r="4.5" />
            <circle cx="86" cy="24" r="4.5" />
            <circle cx="8" cy="16" r="2.5" />
            <circle cx="92" cy="16" r="2.5" />
          </motion.g>
        )}

        {/* Emerald/gold sparkles when happy */}
        {isHappy && (
          <motion.g fill="#FCD34D" animate={{ opacity: [0.5, 1, 0.5], scale: [0.85, 1.2, 0.85] }} transition={{ repeat: Infinity, duration: 0.7 }}>
            <path d="M14 22l2 4 4 2-4 2-2 4-2-4-4-2 4-2z" />
            <path d="M87 18l1.5 3 3 1.5-3 1.5-1.5 3-1.5-3-3-1.5 3-1.5z" />
            <circle cx="88" cy="42" r="2" fill="#4ADE80" />
            <circle cx="11" cy="48" r="1.8" fill="#4ADE80" />
          </motion.g>
        )}

        {/* Detective Trench Collar */}
        <path d="M20 92 L33 71 L50 81 L67 71 L80 92 Z" fill="#1E2E4D" stroke="#2A3F66" strokeWidth="2.5" />
        <path d="M34 72 L50 87 L66 72" fill="none" stroke="#F59E0B" strokeWidth="2.2" opacity="0.65" />
        {/* Ear Tufts */}
        <path d="M25 27 L16 10 L38 21 Z" fill="#2A3F66" />
        <path d="M75 27 L84 10 L62 21 Z" fill="#2A3F66" />
        {/* Head */}
        <rect x="19" y="19" width="62" height="59" rx="27" fill="#24365A" stroke="#3B5587" strokeWidth="3" />
        {/* Detective Hat */}
        <ellipse cx="50" cy="22" rx="35" ry="7.5" fill="#101A2E" stroke="#F59E0B" strokeWidth="1.8" />
        <path d="M28 22 C30 7 70 7 72 22 Z" fill="#1B2A47" />
        <rect x="29" y="17" width="42" height="4.5" rx="2" fill="#F59E0B" />
        {/* Facial Mask */}
        <circle cx="38" cy="49" r="13.5" fill="#101A2E" />
        <circle cx="62" cy="49" r="13.5" fill="#101A2E" />

        {/* Eyes: arched smile lines when happy, glowing rounds otherwise */}
        {isHappy ? (
          <g fill="none" stroke="#4ADE80" strokeWidth="4" strokeLinecap="round">
            <path d="M31 51 Q38 42 45 51" />
            <path d="M55 51 Q62 42 69 51" />
          </g>
        ) : (
          <>
            <circle cx="38" cy="49" r="6.8" fill={eyeColor} />
            <circle cx="62" cy="49" r="6.8" fill={eyeColor} />
            <circle cx="38" cy="49" r="3" fill="#0E172A" />
            <circle cx="62" cy="49" r="3" fill="#0E172A" />
            <circle cx="40" cy="46.8" r="1.5" fill="#FFFFFF" />
            <circle cx="64" cy="46.8" r="1.5" fill="#FFFFFF" />
          </>
        )}

        {/* Brass Monocle */}
        <circle cx="62" cy="49" r="11" fill="none" stroke="#F59E0B" strokeWidth="2.4" />
        <path d="M73 52 Q79 65 73 78" fill="none" stroke="#F59E0B" strokeWidth="1.3" opacity="0.75" />

        {/* Expressive Brows */}
        {isAngry && (
          <g stroke="#EF4444" strokeWidth="3.8" strokeLinecap="round">
            <line x1="24" y1="35" x2="45" y2="43" />
            <line x1="76" y1="35" x2="55" y2="43" />
          </g>
        )}
        {isSuspicious && (
          <g stroke="#FCD34D" strokeWidth="3.2" strokeLinecap="round" fill="none">
            <line x1="26" y1="41" x2="46" y2="42" />
            <path d="M53 37 Q62 31 73 38" />
          </g>
        )}
        {isHappy && (
          <g stroke="#4ADE80" strokeWidth="3" strokeLinecap="round" fill="none">
            <path d="M27 38 Q37 30 46 38" />
            <path d="M54 38 Q63 30 73 38" />
          </g>
        )}

        {/* Beak */}
        <path d="M44 55 L56 55 L50 67 Z" fill="#F59E0B" />
        {isAngry && <path d="M44 60 L56 60" stroke="#7F1D1D" strokeWidth="1.6" />}
      </motion.svg>
    </motion.div>
  );
};
