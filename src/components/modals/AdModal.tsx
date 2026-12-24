import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Tv, CheckCircle2 } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { TactileButton } from '../ui/TactileButton';

export const AdModal: React.FC = () => {
  const { activeAd, completeActiveAd, cancelActiveAd } = useGame();
  const [remaining, setRemaining] = useState(0);

  useEffect(() => {
    if (!activeAd) return;
    setRemaining(activeAd.durationSec);
    const id = window.setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [activeAd]);

  return (
    <AnimatePresence>
      {activeAd && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-5 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="surface-card w-full max-w-xs rounded-3xl p-6 text-center bg-white shadow-xl border border-slate-100"
            initial={{ scale: 0.9, y: 16 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.92, opacity: 0 }}
          >
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-50 border border-sky-200">
              {remaining > 0 ? (
                <Tv className="h-7 w-7 text-sky-500 animate-pulse" />
              ) : (
                <CheckCircle2 className="h-7 w-7 text-amber-500" />
              )}
            </div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
              Mock Ad Preview • Offline Test
            </p>
            <h3 className="mt-1 font-display text-lg font-bold text-slate-800">{activeAd.title}</h3>
            <p className="mt-1 text-xs text-slate-500">Reward: {activeAd.rewardLabel}</p>

            <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-teal-400 to-amber-400"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: activeAd.durationSec, ease: 'linear' }}
              />
            </div>

            <div className="mt-5 flex flex-col gap-2">
              <TactileButton
                variant={remaining > 0 ? 'navy' : 'gold'}
                fullWidth
                disabled={remaining > 0}
                onClick={completeActiveAd}
              >
                {remaining > 0 ? `Claim in ${remaining}s...` : 'Claim Reward'}
              </TactileButton>
              {activeAd.placement !== 'interstitial' && (
                <TactileButton variant="ghost" size="sm" fullWidth onClick={cancelActiveAd}>
                  Cancel
                </TactileButton>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
