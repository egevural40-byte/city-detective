import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, HeartCrack, Shield, ArrowRight } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { MascotSvg } from '../ui/MascotSvg';
import { TactileButton } from '../ui/TactileButton';
import { ConfettiBurst } from './ConfettiBurst';

export interface FeedbackDrawerProps {
  open: boolean;
  wasCorrect: boolean;
  title: string;
  explanation: string;
  charmsEarned: number;
  goldEarned: number;
  shieldSaved?: boolean;
  isLast: boolean;
  onNext: () => void;
}

export const FeedbackDrawer: React.FC<FeedbackDrawerProps> = ({
  open, wasCorrect, title, explanation, charmsEarned, goldEarned, shieldSaved, isLast, onNext
}) => {
  const { t } = useGame();
  return (
  <AnimatePresence>
    {open && (
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', stiffness: 420, damping: 28 }}
        className={`fixed inset-x-0 bottom-0 z-40 mx-auto max-w-md rounded-t-3xl p-5 safe-bottom shadow-[0_-12px_36px_rgba(15,23,42,0.12)] ${
          wasCorrect
            ? 'bg-[#ECFDF5] border-t-2 border-emerald-300'
            : 'bg-[#FEF2F2] border-t-2 border-red-300'
        }`}
      >
        {wasCorrect && <ConfettiBurst triggerKey={title} charmsEarned={charmsEarned} goldEarned={goldEarned} />}

        <div className="flex items-center gap-4 mb-4">
          <div className="relative">
            <MascotSvg mood={wasCorrect ? 'happy' : 'angry'} size={56} />
            {!wasCorrect && (
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="absolute -top-2 -right-2"
              >
                {shieldSaved ? <Shield size={24} className="text-amber-500" /> : <HeartCrack size={24} className="text-red-500" />}
              </motion.div>
            )}
          </div>
          <div className="flex-1">
            <h3 className={`font-display text-lg font-bold ${wasCorrect ? 'text-emerald-800' : 'text-red-800'}`}>
              {wasCorrect && <CheckCircle2 size={20} className="inline mr-2" />}
              {title}
            </h3>
            {!wasCorrect && shieldSaved && (
              <span className="inline-block px-2 py-0.5 bg-amber-100 text-amber-800 text-[10px] font-bold uppercase rounded-md border border-amber-200 mt-1">
                {t('shieldSaved')}
              </span>
            )}
          </div>
        </div>

        <p className={`text-xs leading-relaxed mb-6 ${wasCorrect ? 'text-emerald-900/80' : 'text-red-900/80'}`}>
          {explanation}
        </p>

        <TactileButton
          variant={wasCorrect ? 'emerald' : 'coral'}
          size="lg"
          fullWidth
          onClick={onNext}
          className="group"
        >
          <span className="font-display">{isLast ? t('finish') : t('continue')}</span>
          {!isLast && <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />}
        </TactileButton>
      </motion.div>
    )}
  </AnimatePresence>
  );
};
