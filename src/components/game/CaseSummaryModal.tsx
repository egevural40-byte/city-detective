import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Award, Gem, Sparkles, Trophy } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { confettiService } from '../../services/confettiService';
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
  const { t } = useGame();
  useEffect(() => {
    playStampSlam();
    confettiService.fireVictoryConfetti();
  }, []);
  const newCharms = summary.newCharms.map(id => ALL_CHARMS.find(c => c.id === id)).filter(Boolean) as typeof ALL_CHARMS;

  return (
    <motion.div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <motion.div className="w-full max-w-sm rounded-3xl bg-white p-6 text-center shadow-dock" initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} transition={{ type: 'spring', stiffness: 420, damping: 22 }}>
        <div className="relative mb-6 flex justify-center">
          <motion.div
            initial={{ scale: 2.8, rotate: -22, opacity: 0 }} animate={{ scale: 1, rotate: -8, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 480, damping: 20 }}
            className="z-10 flex h-28 w-28 items-center justify-center rounded-full border-4 border-dashed border-emerald-600 bg-emerald-50/80 px-2 text-emerald-700 shadow-sm"
          >
            <span className="font-display text-xs font-black uppercase leading-tight tracking-tighter">{t('caseClosed')}</span>
          </motion.div>
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i} className="absolute h-2 w-2 rounded-full bg-amber-400"
              initial={{ x: 0, y: 0, opacity: 1 }}
              animate={{ x: Math.cos(i * Math.PI / 4) * 60, y: Math.sin(i * Math.PI / 4) * 60, opacity: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            />
          ))}
        </div>
        <MascotSvg mood={summary.correctCount >= 3 ? 'happy' : 'suspicious'} size={80} className="mx-auto mb-2" />
        <h2 className="font-display text-3xl font-black text-[#1E293B] mb-6">{summary.correctCount} / {summary.totalCount} {t('solved')}</h2>
        <div className="grid grid-cols-3 gap-3 mb-6">
          {[ { icon: Award, val: summary.xpEarned, lab: t('xpLabel'), cls: 'bg-sky-50 text-sky-700' }, { icon: Sparkles, val: summary.charmsEarned, lab: t('charmsLabel'), cls: 'bg-emerald-50 text-emerald-700' }, { icon: Gem, val: summary.goldEarned, lab: t('goldLabel'), cls: 'bg-amber-50 text-amber-700' } ].map((s, i) => (
            <div key={i} className={`${s.cls} flex flex-col items-center justify-center p-3 rounded-2xl shadow-sm border border-white/50`}>
              <s.icon className="h-5 w-5" />
              <span className="font-mono text-lg font-black mt-1">+{s.val}</span>
              <span className="text-[10px] uppercase font-bold opacity-70">{s.lab}</span>
            </div>
          ))}
        </div>
        {summary.rankedUpTo && (
          <div className="mx-auto mb-6 flex items-center justify-center gap-2 p-3 rounded-2xl bg-amber-50 border border-amber-200 text-amber-800 font-black text-sm">
            <Trophy className="h-4 w-4" /> {t('rankUp')} {summary.rankedUpTo.title}
          </div>
        )}
        {newCharms.length > 0 && (
          <div className="mb-6 p-3 rounded-2xl bg-stone-50 border border-stone-200">
             <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-3">{t('unlockedTreasures')}</p>
             <div className="flex flex-wrap justify-center gap-2">
               {newCharms.map(c => (
                 <button key={c.id} onClick={() => onInspectCharm(c.id)} className="p-1.5 flex items-center gap-2 bg-white border border-stone-200 shadow-sm rounded-xl active:translate-y-0.5 transition-all">
                   <CharmArtwork charmId={c.id} className="h-8 w-8" />
                   <span className="text-xs font-bold text-slate-700 mr-1">{c.name}</span>
                 </button>
               ))}
             </div>
          </div>
        )}
        <TactileButton variant="emerald" size="lg" fullWidth onClick={onClose}>{t('continue')}</TactileButton>
      </motion.div>
    </motion.div>
  );
};
