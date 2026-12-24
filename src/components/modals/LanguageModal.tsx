import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, Check } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { SUPPORTED_LOCALES } from '../../types/i18n';
import { FlagIcon } from '../ui/FlagIcon';

export const LanguageModal: React.FC = () => {
  const { locale, setLocale, languageModalOpen, setLanguageModalOpen, t } = useGame();

  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setLanguageModalOpen(false);
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [setLanguageModalOpen]);

  if (!languageModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="surface-card rounded-3xl p-5 w-full max-w-sm bg-white shadow-xl relative"
      >
        <button
          onClick={() => setLanguageModalOpen(false)}
          className="absolute right-4 top-4 h-8 w-8 rounded-full bg-stone-100 text-slate-500 hover:bg-stone-200 transition-colors"
          aria-label="Close"
        >
          <X className="h-4 w-4 mx-auto mt-1.5" />
        </button>

        <h2 className="font-display text-xl font-bold text-slate-800 mb-5 pr-8">{t('languageTitle')}</h2>

        <div className="grid grid-cols-2 gap-3">
          {SUPPORTED_LOCALES.map((l) => {
            const isActive = locale === l.code;
            return (
              <button
                key={l.code}
                onClick={() => {
                  setLocale(l.code);
                  setLanguageModalOpen(false);
                }}
                className={`flex items-center gap-3 p-3 rounded-2xl border-2 transition-all text-left ${
                  isActive ? 'border-emerald-500 bg-emerald-50/50' : 'border-stone-100 hover:border-stone-200 bg-white'
                }`}
              >
                <FlagIcon code={l.flagCode} className="h-6 w-9" />
                <span className={`text-sm font-bold ${isActive ? 'text-emerald-700' : 'text-slate-600'}`}>{l.nativeName}</span>
                {isActive && <Check className="ml-auto h-4 w-4 text-emerald-600" />}
              </button>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
};
