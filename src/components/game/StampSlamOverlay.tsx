import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { playStampSlam } from '../../services/soundService';

interface StampSlamOverlayProps {
  countryName: string | null;
  passportCode: string | null;
  color?: string;
}

export const StampSlamOverlay: React.FC<StampSlamOverlayProps> = ({ countryName, passportCode, color = '#2DD4BF' }) => {
  useEffect(() => { if (countryName) playStampSlam(); }, [countryName]);

  return (
    <AnimatePresence>
      {countryName && passportCode && (
        <motion.div className="pointer-events-none fixed inset-0 z-40 flex items-center justify-center">
          <motion.div
            initial={{ scale: 2.8, rotate: -22, opacity: 0 }}
            animate={{ scale: 1, rotate: -8, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 480, damping: 20 }}
            className="relative flex h-44 w-44 flex-col items-center justify-center rounded-full border-[6px] border-dashed bg-navy-950/75 text-center shadow-2xl"
            style={{ borderColor: color }}
          >
            <div className="absolute inset-3 rounded-full border-2 border-dashed" style={{ borderColor: color }} />
            <span className="font-mono text-[10px] font-black tracking-[0.2em] uppercase" style={{ color }}>Verified</span>
            <span className="font-display text-3xl font-black tracking-tighter text-white">{passportCode}</span>
            <span className="max-w-[120px] truncate text-xs font-bold uppercase text-slate-200">{countryName}</span>
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: color, left: '50%', top: '50%' }}
                initial={{ x: 0, y: 0, opacity: 1 }}
                animate={{ x: Math.cos(i * Math.PI / 6) * 100, y: Math.sin(i * Math.PI / 6) * 100, opacity: 0 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
              />
            ))}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
