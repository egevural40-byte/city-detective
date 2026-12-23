import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, HeartCrack, Shield, ArrowRight } from 'lucide-react';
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
}) => (
  <AnimatePresence>
    {open && (
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', stiffness: 420, damping: 28 }}
        className={`fixed inset-x-0 bottom-0 z-40 mx-auto max-w-md rounded-t-3xl p-5 safe-bottom ${
          wasCorrect
            ? 'bg-[#0B2E1E]/95 border-t-4 border-emerald shadow-[0_-12px_40px_rgba(34,197,94,0.28)]'
            : 'bg-[#331014]/95 border-t-4 border-coral shadow-[0_-12px_40px_rgba(239,68,68,0.28)]'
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
                className="absolute -top-2 -right-2 text-coral-light"
              >
                {shieldSaved ? <Shield size={24} className="text-gold" /> : <HeartCrack size={24} />}
              </motion.div>
            )}
          </div>
          <div className="flex-1">
            <h3 className={`font-display text-lg font-bold ${wasCorrect ? 'text-emerald-light' : 'text-coral-light'}`}>
              {wasCorrect && <CheckCircle2 size={20} className="inline mr-2" />}
              {title}
            </h3>
            {!wasCorrect && shieldSaved && (
              <span className="inline-block px-2 py-0.5 bg-gold-dark/30 text-gold-light text-[10px] font-bold uppercase rounded-md border border-gold-dark/50 mt-1">
                Second Chance shield saved your Heart!
              </span>
            )}
          </div>
        </div>

        <p className={`text-xs leading-relaxed mb-6 ${wasCorrect ? 'text-emerald-50/90' : 'text-coral-50/90'}`}>
          {explanation}
        </p>

        <TactileButton
          variant={wasCorrect ? 'emerald' : 'coral'}
          size="lg"
          fullWidth
          onClick={onNext}
          className="group"
        >
          <span className="font-display">{isLast ? 'FINISH' : 'CONTINUE'}</span>
          {!isLast && <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />}
        </TactileButton>
      </motion.div>
    )}
  </AnimatePresence>
);
