import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock } from 'lucide-react';
import { TactileButton } from '../ui/TactileButton';

export interface CaseHeaderProps {
  index: number;
  total: number;
  revealed: boolean;
  timeLeft: number | null;
  onExit: () => void;
}

export const CaseHeader: React.FC<CaseHeaderProps> = ({
  index,
  total,
  revealed,
  timeLeft,
  onExit,
}) => {
  const progress = ((index + (revealed ? 1 : 0)) / total) * 100;

  return (
    <div className="flex items-center gap-4 py-2">
      <TactileButton variant="navy" size="sm" onClick={onExit} aria-label="Exit case">
        <ArrowLeft className="h-4 w-4" />
      </TactileButton>

      <div className="flex-1 flex items-center gap-3">
        <div className="h-3.5 flex-1 rounded-full border-2 border-navy-950 bg-navy-800 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ type: 'spring', stiffness: 420, damping: 22 }}
            className="h-full bg-gradient-to-r from-emerald via-teal to-gold"
          />
        </div>
        <span className="font-mono text-xs font-bold text-slate-300 whitespace-nowrap">
          {index + 1}/{total}
        </span>
      </div>

      {timeLeft !== null && (
        <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full border-2 font-mono text-sm font-bold transition-colors ${
          timeLeft <= 6
            ? 'bg-coral border-coral-dark text-white animate-pulse'
            : 'bg-navy-900 border-navy-950 text-gold'
        }`}>
          <Clock className="h-3.5 w-3.5" />
          <span>{timeLeft}s</span>
        </div>
      )}
    </div>
  );
};
