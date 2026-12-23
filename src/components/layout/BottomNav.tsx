import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Compass, Map as MapIcon, ShoppingBag } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { playClick } from '../../services/soundService';
import type { GameTab } from '../../types/game';

const TABS: { id: GameTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'play', label: 'Play', icon: Compass },
  { id: 'map', label: 'Map', icon: MapIcon },
  { id: 'passport', label: 'Passport', icon: BookOpen },
  { id: 'shop', label: 'Shop', icon: ShoppingBag },
];

export const BottomNav: React.FC = () => {
  const { activeTab, setActiveTab } = useGame();

  return (
    <nav className="safe-bottom fixed bottom-0 left-0 right-0 z-30 border-t-2 border-navy-800 bg-navy-950/95 backdrop-blur-md">
      <div className="mx-auto grid max-w-md grid-cols-4 gap-2 px-3 pt-2">
        {TABS.map(({ id, label, icon: Icon }) => {
          const active = activeTab === id;
          return (
            <motion.button
              key={id}
              whileTap={{ scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 420, damping: 22 }}
              onClick={() => {
                playClick();
                setActiveTab(id);
              }}
              className={`relative flex flex-col items-center justify-center rounded-2xl border-2 px-2 pb-2 pt-2 text-[11px] font-bold transition-colors ${
                active
                  ? 'border-emerald-dark border-b-4 bg-emerald text-navy-950 shadow-[inset_0_2px_0_rgba(255,255,255,0.3)]'
                  : 'border-navy-800 border-b-4 border-b-navy-950 bg-navy-900 text-slate-400'
              }`}
            >
              <motion.span
                animate={active ? { scale: [1, 1.22, 1], y: [0, -2, 0] } : { scale: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 420, damping: 22 }}
              >
                <Icon className={`h-5 w-5 ${active ? 'text-navy-950' : 'text-slate-400'}`} />
              </motion.span>
              <span className={`mt-0.5 tracking-wide ${active ? 'text-navy-950' : 'text-slate-400'}`}>{label}</span>
            </motion.button>
          );
        })}
      </div>
    </nav>
  );
};
