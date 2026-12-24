import React from 'react';
import { Shield, Stamp } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { getRankForXp } from '../../services/gameEngine';
import { COUNTRIES } from '../../utils/worldMapData';

export const PassportBook: React.FC = () => {
  const { progress, t } = useGame();
  const { current: rank } = getRankForXp(progress.xp);
  const stampCount = Object.keys(progress.stamps).length;
  const accuracy = progress.totalAnswered > 0 ? Math.round((progress.totalCorrect / progress.totalAnswered) * 100) : 0;

  return (
    <div className="space-y-6">
      <div className="surface-card-warm bg-[#FFFDF7] border border-amber-200 rounded-3xl p-5 shadow-sm">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-medium text-amber-800/70">{t('travelerPassport')}</p>
            <h3 className="mt-1 font-display text-2xl font-bold text-slate-800">{rank.title}</h3>
            <p className="mt-1 font-mono text-xs text-slate-600">ID: {progress.passportId}</p>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-700 border border-amber-300 shadow-sm">
            <Shield className="h-6 w-6 fill-current" />
          </div>
        </div>
        <div className="mt-6 grid grid-cols-3 gap-3 text-center">
          {[
            { label: t('stampsTab'), val: `${stampCount}/${COUNTRIES.length}`, color: 'text-sky-700' },
            { label: 'Accuracy', val: `${accuracy}%`, color: 'text-amber-700' },
            { label: 'Cases', val: progress.casesCompleted, color: 'text-slate-800' },
          ].map((stat) => (
            <div key={stat.label}>
              <p className={`font-mono text-lg font-bold ${stat.color}`}>{stat.val}</p>
              <p className="text-[10px] font-medium text-slate-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-[#FFFDF7] border border-stone-200 rounded-3xl p-5 shadow-card">
        <div className="mb-4 flex items-center justify-between">
          <h4 className="flex items-center gap-2 font-display text-sm font-bold text-slate-800">
            <Stamp className="h-4 w-4 text-sky-600" /> {t('fieldStamps')}
          </h4>
          <span className="font-mono text-[10px] font-medium text-slate-400">{stampCount} {t('collected')}</span>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {COUNTRIES.map((country) => {
            const stamp = progress.stamps[country.code];
            return (
              <div key={country.code} className="flex items-center justify-center aspect-square">
                {stamp ? (
                  <div
                    className="group relative flex h-20 w-20 flex-col items-center justify-center rounded-full border-4 border-double border-dashed text-center transition-transform hover:scale-105 cursor-help mix-blend-multiply"
                    style={{ borderColor: country.stampColor, transform: `rotate(${stamp.rotationDeg || 0}deg)` }}
                  >
                    <span className="font-mono text-[7px] font-bold tracking-widest uppercase" style={{ color: country.stampColor }}>{t('cleared')}</span>
                    <span className="font-display text-sm font-black text-slate-800 leading-none my-0.5">{country.passportCode}</span>
                    <span className="max-w-[60px] text-[7px] leading-tight font-semibold text-slate-600">{country.name}</span>
                  </div>
                ) : (
                  <div className="flex h-20 w-20 flex-col items-center justify-center rounded-full border-2 border-dashed border-stone-200 text-center opacity-40">
                    <span className="font-mono text-xs font-medium text-stone-400">{country.passportCode}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
