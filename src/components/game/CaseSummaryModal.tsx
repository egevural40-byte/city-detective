import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Award, Gem, Sparkles, Trophy } from 'lucide-react';
import { ALL_CHARMS } from '../../services/gameEngine';
import type { CaseSummaryResult } from '../../types/game';
import { CharmArtwork } from '../ui/CharmArtwork';
import { MascotSvg } from '../ui/MascotSvg';
import { TactileButton } from '../ui/TactileButton';
import { playStampSlam } from '../../services/soundService';

interface CaseSummaryModalProps {
  summary: CaseSummaryResult;
  onInspectCharm: (id: string) => void;
  onClose: () => void;
}

export const CaseSummaryModal: React.FC<CaseSummaryModalProps> = ({ summary, onInspectCharm, onClose }) => {
  useEffect(() => { playStampSlam(); }, []);
  const newCharms = summary.newCharms.map(id => ALL_CHARMS.find(c => c.id === id)).filter(Boolean) as typeof ALL_CHARMS;

  return (
    <motion.div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <motion.div className="w-full max-w-sm rounded-[32px] bg-navy-900 p-6 text-center shadow-2xl" initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} transition={{ type: 'spring', stiffness: 420, damping: 22 }}>
        <div className="relative mb-6 flex justify-center">
          <motion.div
            initial={{ scale: 2.8, rotate: -22, opacity: 0 }} animate={{ scale: 1, rotate: -8, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 480, damping: 20 }}
            className="z-10 flex h-28 w-28 items-center justify-center rounded-full border-4 border-dashed border-emerald-400 bg-navy-950 text-white shadow-xl"
          >
            <span className="font-display text-xs font-black uppercase tracking-tighter">Case<br/>Closed</span>
          </motion.div>
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i} className="absolute h-2 w-2 rounded-full bg-gold-light"
              initial={{ x: 0, y: 0, opacity: 1 }}
              animate={{ x: Math.cos(i * Math.PI / 4) * 60, y: Math.sin(i * Math.PI / 4) * 60, opacity: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            />
          ))}
        </div>
        <MascotSvg mood={summary.correctCount >= 3 ? 'happy' : 'suspicious'} size={80} className="mx-auto mb-2" />
        <h2 className="font-display text-3xl font-black text-white mb-6">{summary.correctCount} / {summary.totalCount} Solved</h2>
        <div className="grid grid-cols-3 gap-3 mb-6">
          {[ { icon: Award, val: summary.xpEarned, lab: 'XP', col: 'text-sky-400' }, { icon: Sparkles, val: summary.charmsEarned, lab: 'Charms', col: 'text-teal-light' }, { icon: Gem, val: summary.goldEarned, lab: 'Gold', col: 'text-gold-light' } ].map((s, i) => (
            <div key={i} className="tactile-card flex flex-col items-center justify-center p-3 rounded-2xl bg-navy-800 border-b-4 border-navy-950">
              <s.icon className={`h-5 w-5 ${s.col}`} />
              <span className="font-mono text-lg font-black text-white mt-1">+{s.val}</span>
              <span className="text-[10px] uppercase font-bold text-slate-400">{s.lab}</span>
            </div>
          ))}
        </div>
        {summary.rankedUpTo && (
          <div className="tactile-card-gold mx-auto mb-6 flex items-center justify-center gap-2 p-3 rounded-2xl bg-gold/20 border-b-4 border-gold-dark text-gold-light font-black text-sm italic">
            <Trophy className="h-4 w-4" /> RANK UP: {summary.rankedUpTo.title}
          </div>
        )}
        {newCharms.length > 0 && (
          <div className="mb-6 p-3 rounded-2xl bg-navy-950/50 border border-teal/30">
             <p className="text-[10px] font-black uppercase tracking-widest text-teal-light mb-3">Unlocked Treasures</p>
             <div className="flex flex-wrap justify-center gap-2">
               {newCharms.map(c => (
                 <button key={c.id} onClick={() => onInspectCharm(c.id)} className="tactile-card p-1.5 flex items-center gap-2 bg-navy-800 border-b-4 border-navy-900 active:translate-y-1 active:border-b-0 transition-all">
                   <CharmArtwork charmId={c.id} className="h-8 w-8" />
                   <span className="text-xs font-bold text-white mr-1">{c.name}</span>
                 </button>
               ))}
             </div>
          </div>
        )}
        <TactileButton variant="emerald" size="lg" fullWidth onClick={onClose}>CONTINUE</TactileButton>
      </motion.div>
    </motion.div>
  );
};
