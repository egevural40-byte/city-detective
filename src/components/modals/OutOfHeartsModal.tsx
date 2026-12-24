import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Crown, Heart, Sparkles, Tv, X } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { formatCountdown, MAX_HEARTS } from '../../services/heartsService';
import { MascotSvg } from '../ui/MascotSvg';
import { TactileButton } from '../ui/TactileButton';

export const OutOfHeartsModal: React.FC = () => {
  const {
    progress,
    msUntilNextHeart,
    outOfHeartsOpen,
    setOutOfHeartsOpen,
    triggerAd,
    grantHearts,
    refillHeartsWithCharms,
    buyStoreProduct,
    showToast,
  } = useGame();

  const handleWatchAd = () => {
    setOutOfHeartsOpen(false);
    triggerAd('heart_refill', () => {
      grantHearts(1);
      showToast('Ad complete! +1 Heart restored.', 'teal');
    });
  };

  return (
    <AnimatePresence>
      {outOfHeartsOpen && (
        <motion.div
          className="fixed inset-0 z-40 flex items-end sm:items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setOutOfHeartsOpen(false)}
        >
          <motion.div
            className="surface-card w-full max-w-sm rounded-3xl p-6 bg-white shadow-xl border border-slate-100"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <MascotSvg mood="suspicious" size={54} />
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-800">
                    {progress.hearts === 0 ? 'Out of Hearts!' : 'Boarding Pass Hearts'}
                  </h3>
                  <p className="font-mono text-xs text-red-500 flex items-center gap-1">
                    <Heart className="h-3 w-3 fill-red-500" />
                    {progress.hearts}/{MAX_HEARTS} active
                  </p>
                </div>
              </div>
              <button
                onClick={() => setOutOfHeartsOpen(false)}
                className="rounded-full p-1.5 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {progress.hearts < MAX_HEARTS && (
              <div className="mt-4 flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs">
                <span className="flex items-center gap-1.5 text-slate-600">
                  <Clock className="h-4 w-4 text-sky-500" /> Next heart regenerates in
                </span>
                <span className="font-mono font-bold text-sky-600">
                  {formatCountdown(msUntilNextHeart)}
                </span>
              </div>
            )}

            <div className="mt-4 space-y-2.5">
              <TactileButton
                variant="teal"
                fullWidth
                onClick={handleWatchAd}
                className="flex items-center justify-between"
              >
                <span className="flex items-center gap-2">
                  <Tv className="h-4 w-4" /> Watch Quick Ad
                </span>
                <span className="font-mono text-xs">+1 Heart</span>
              </TactileButton>

              <TactileButton
                variant="navy"
                fullWidth
                onClick={() => {
                  if (refillHeartsWithCharms()) setOutOfHeartsOpen(false);
                }}
                className="flex items-center justify-between"
              >
                <span className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-teal" /> Refill 1 Heart
                </span>
                <span className="font-mono text-xs text-teal-600">40 Charms</span>
              </TactileButton>

              <TactileButton
                variant="gold"
                fullWidth
                onClick={() => {
                  buyStoreProduct('vip_pass_monthly');
                  setOutOfHeartsOpen(false);
                }}
                className="flex items-center justify-between"
              >
                <span className="flex items-center gap-2">
                  <Crown className="h-4 w-4" /> Go VIP — Unlimited Hearts
                </span>
                <span className="font-mono text-xs">$4.99</span>
              </TactileButton>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
