import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { playPurchaseFanfare } from '../../services/soundService';
import { ConfettiBurst } from '../game/ConfettiBurst';
import { MascotSvg } from '../ui/MascotSvg';
import { TactileButton } from '../ui/TactileButton';

interface UnlockModalProps {
  receipt: { title: string; summary: string } | null;
  onClose: () => void;
}

export const UnlockModal: React.FC<UnlockModalProps> = ({ receipt, onClose }) => {
  useEffect(() => {
    if (receipt) playPurchaseFanfare();
  }, [receipt]);

  if (!receipt) return null;

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="tactile-card-gold w-full max-w-xs overflow-hidden rounded-3xl p-6 text-center"
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ stiffness: 420, damping: 22, type: 'spring' }}
        onClick={(e) => e.stopPropagation()}
      >
        <ConfettiBurst triggerKey={receipt.title} />
        <div className="mb-4 flex justify-center">
          <MascotSvg mood="happy" size={68} />
        </div>
        <div className="mb-2 inline-block rounded-full bg-gold px-3 py-1 font-display text-xs font-black text-navy-950">
          UNLOCKED!
        </div>
        <h3 className="font-display text-2xl font-bold text-white">{receipt.title}</h3>
        <p className="mt-2 font-sans text-sm text-slate-300">{receipt.summary}</p>
        <TactileButton variant="emerald" size="lg" fullWidth onClick={onClose} className="mt-6">
          AWESOME
        </TactileButton>
      </motion.div>
    </motion.div>
  );
};
