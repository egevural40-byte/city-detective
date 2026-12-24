import React from 'react';
import { motion } from 'framer-motion';
import { X, BellRing } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { MascotSvg } from '../ui/MascotSvg';
import { TactileButton } from '../ui/TactileButton';

export const RemindersModal: React.FC = () => {
  const { progress, toggleNotifications, sendTestReminder, remindersModalOpen, setRemindersModalOpen, t } = useGame();
  const { notificationsEnabled } = progress;

  if (!remindersModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="surface-card rounded-3xl p-6 w-full max-w-sm bg-white shadow-xl relative text-center"
      >
        <button
          onClick={() => setRemindersModalOpen(false)}
          className="absolute right-4 top-4 h-8 w-8 rounded-full bg-stone-100 text-slate-500 hover:bg-stone-200 transition-colors"
          aria-label="Close"
        >
          <X className="h-4 w-4 mx-auto mt-1.5" />
        </button>

        <MascotSvg mood={notificationsEnabled ? 'happy' : 'idle'} size={72} className="mx-auto mb-4" />
        <h2 className="font-display text-xl font-bold text-slate-800 mb-2">{t('remindersTitle')}</h2>
        <p className="text-sm text-slate-500 mb-6 px-4">{t('remindersDesc')}</p>

        <div className="mb-6 flex items-center justify-between p-3 rounded-2xl bg-stone-50 border border-stone-200">
          <span className="text-sm font-bold text-slate-700 ml-2">{t('remindersToggle')}</span>
          <button
            onClick={toggleNotifications}
            className={`relative h-6 w-11 rounded-full transition-colors duration-200 outline-none ${
              notificationsEnabled ? 'bg-emerald-500' : 'bg-stone-300'
            }`}
          >
            <div className={`absolute top-1 left-1 h-4 w-4 rounded-full bg-white transition-transform duration-200 ${
              notificationsEnabled ? 'translate-x-5' : 'translate-x-0'
            }`} />
          </button>
        </div>

        <div className="space-y-2 mb-6">
          {[
            { label: t('remUnfinished'), icon: '🧩' },
            { label: t('remDaily'), icon: '🔥' },
            { label: t('remHearts'), icon: '❤️' },
          ].map((row, i) => (
            <div key={i} className="flex items-center gap-3 p-2 text-xs font-medium text-slate-600 bg-white border border-stone-100 rounded-xl">
              <span className="text-sm">{row.icon}</span>
              <span>{row.label}</span>
            </div>
          ))}
        </div>

        <TactileButton variant="teal" fullWidth onClick={sendTestReminder}>
          <BellRing className="h-4 w-4 mr-2" />
          {t('testReminder')}
        </TactileButton>
      </motion.div>
    </div>
  );
};
