import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CharmInspectorModal } from './components/charms/CharmInspectorModal';
import { CaseSession } from './components/game/CaseSession';
import { PlayHub } from './components/home/PlayHub';
import { BottomNav } from './components/layout/BottomNav';
import { TopHud } from './components/layout/TopHud';
import { MapExplorerTab } from './components/map/MapExplorerTab';
import { AdModal } from './components/modals/AdModal';
import { OutOfHeartsModal } from './components/modals/OutOfHeartsModal';
import { LanguageModal } from './components/modals/LanguageModal';
import { RemindersModal } from './components/modals/RemindersModal';
import { PassportTab } from './components/passport/PassportTab';
import { ShopTab } from './components/shop/ShopTab';
import { GameProvider, useGame } from './context/GameContext';

const AppShell: React.FC = () => {
  const { activeTab, activeTier, toast } = useGame();

  return (
    <div className="min-h-screen w-full text-slate-800">
      <TopHud />

      <main className="mx-auto w-full max-w-md px-3.5 pt-4">
        <motion.div
          key={activeTier ? `case-${activeTier}` : activeTab}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.16 }}
        >
          {activeTier ? (
            <CaseSession tier={activeTier} />
          ) : (
            <>
              {activeTab === 'play' && <PlayHub />}
              {activeTab === 'map' && <MapExplorerTab />}
              {activeTab === 'passport' && <PassportTab />}
              {activeTab === 'shop' && <ShopTab />}
            </>
          )}
        </motion.div>
      </main>

      {!activeTier && <BottomNav />}

      <CharmInspectorModal />
      <OutOfHeartsModal />
      <AdModal />
      <LanguageModal />
      <RemindersModal />

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <div className="pointer-events-none fixed inset-x-4 top-16 z-50 flex justify-center">
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              className={`max-w-sm rounded-2xl border px-4 py-2 text-center text-xs font-bold leading-snug shadow-dock bg-white text-slate-800 ${
                toast.tone === 'gold'
                  ? 'border-amber-300 text-amber-800'
                  : toast.tone === 'teal'
                    ? 'border-sky-300 text-sky-800'
                    : toast.tone === 'coral'
                      ? 'border-red-300 text-red-700'
                      : 'border-stone-200 text-slate-800'
              }`}
            >
              {toast.message}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export function App() {
  return (
    <GameProvider>
      <AppShell />
    </GameProvider>
  );
}

export default App;
