import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

interface ConfettiBurstProps {
  triggerKey: string | number;
  charmsEarned?: number;
  goldEarned?: number;
}

export const ConfettiBurst: React.FC<ConfettiBurstProps> = ({ triggerKey, charmsEarned = 0, goldEarned = 0 }) => {
  const particles = useMemo(() => {
    const colors = ['#22C55E', '#F59E0B', '#06B6D4']; // Emerald, Gold, Teal
    return Array.from({ length: 18 }).map((_, i) => ({
      id: i,
      angle: (i * 20) * (Math.PI / 180),
      distance: 80 + (i % 3) * 40,
      color: colors[i % 3],
      shape: i % 2 === 0 ? 'rounded-full' : 'rounded-sm',
      size: i % 2 === 0 ? 8 : 6,
    }));
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-visible flex items-center justify-center">
      {particles.map(({ id, angle, distance, color, shape, size }) => (
        <motion.div
          key={`${triggerKey}-${id}`}
          className={`absolute ${shape}`}
          style={{ backgroundColor: color, width: size, height: size }}
          initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
          animate={{
            x: Math.cos(angle) * distance,
            y: Math.sin(angle) * distance,
            opacity: 0,
            scale: 0
          }}
          transition={{ type: 'spring', stiffness: 420, damping: 22, duration: 0.8 }}
        />
      ))}
      {(charmsEarned > 0 || goldEarned > 0) && (
        <div className="absolute right-4 -top-4 flex flex-col items-end gap-1.5">
          {[
            charmsEarned > 0 && (
              <motion.div
                key="charm-gain"
                initial={{ y: 8, opacity: 0 }}
                animate={{ y: -56, opacity: [0, 1, 1, 0] }}
                transition={{ duration: 1.4, times: [0, 0.15, 0.65, 1] }}
                className="px-3 py-1 bg-gold-light text-gold-dark font-display font-bold rounded-full shadow-[0_0_15px_rgba(245,158,11,0.5)] border-2 border-gold-dark"
              >
                +{charmsEarned} Charm ✨
              </motion.div>
            ),
            goldEarned > 0 && (
              <motion.div
                key="gold-gain"
                initial={{ y: 8, opacity: 0 }}
                animate={{ y: -56, opacity: [0, 1, 1, 0] }}
                transition={{ duration: 1.4, times: [0, 0.15, 0.65, 1] }}
                className="px-3 py-1 bg-emerald-light text-emerald-dark font-display font-bold rounded-full shadow-[0_0_15px_rgba(34,197,94,0.5)] border-2 border-emerald-dark"
              >
                +{goldEarned}G
              </motion.div>
            )
          ].filter(Boolean)}
        </div>
      )}
    </div>
  );
};
