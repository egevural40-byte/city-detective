import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Compass, Map as MapIcon, ShoppingBag } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { playClick } from '../../services/soundService';
import type { GameTab } from '../../types/game';

const TABS: { id: GameTab; labelKey: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'play', labelKey: 'navPlay', icon: Compass },
  { id: 'map', labelKey: 'navMap', icon: MapIcon },
  { id: 'passport', labelKey: 'navPassport', icon: BookOpen },
  { id: 'shop', labelKey: 'navShop', icon: ShoppingBag },
];

export const BottomNav: React.FC = () => {
  const { activeTab, setActiveTab, t } = useGame();

  return (
    <nav className="safe-bottom fixed bottom-0 left-0 right-0 z-30 px-3 pb-2 pointer-events-none">
      <div className="pointer-events-auto mx-auto grid max-w-md grid-cols-4 gap-1 rounded-2xl border border-stone-200/90 bg-white/95 p-1.5 shadow-dock backdrop-blur-md">
        {TABS.map(({ id, labelKey, icon: Icon }) => {
          const active = activeTab === id;
          return (
            <motion.button
              key={id}
              whileTap={{ scale: 0.92 }}
              transition={{ type: 'spring', stiffness: 420, damping: 22 }}
              onClick={() => {
                playClick();
                setActiveTab(id);
              }}
              className={`relative flex flex-col items-center justify-center rounded-xl py-2 text-[10px] font-bold transition-colors ${
                active ? 'bg-emerald-50 text-emerald-700' : 'text-slate-400'
              }`}
            >
              <motion.span
                animate={active ? { scale: [1, 1.15, 1], y: [0, -1, 0] } : { scale: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 420, damping: 22 }}
              >
                <Icon className={`h-5 w-5 ${active ? 'text-emerald-700' : 'text-slate-400'}`} />
              </motion.span>
              <span className="mt-1">{t(labelKey)}</span>
            </motion.button>
          );
        })}
      </div>
    </nav>
  );
};
