import React from 'react';
import { Shield, Stamp } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { getRankForXp } from '../../services/gameEngine';
import { COUNTRIES } from '../../utils/worldMapData';

export const PassportBook: React.FC = () => {
  const { progress } = useGame();
  const { current: rank } = getRankForXp(progress.xp);
  const stampCount = Object.keys(progress.stamps).length;
  const accuracy = progress.totalAnswered > 0 ? Math.round((progress.totalCorrect / progress.totalAnswered) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Dossier Header */}
      <div className="tactile-card-gold relative overflow-hidden rounded-3xl p-5 border-2 border-b-4 border-gold-dark shadow-xl">
        <div className="flex items-start justify-between">
          <div>
            <p className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-gold-light/85">
               Agency Official Document
            </p>
            <h3 className="mt-1 font-display text-2xl font-black text-white uppercase italic">{rank.title}</h3>
            <p className="mt-1 font-mono text-xs font-bold text-slate-200">ID: {progress.passportId}</p>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-b-4 border-gold-dark bg-gold text-navy-950 shadow-md">
            <Shield className="h-6 w-6 fill-current" />
          </div>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-3 divide-gold/25 border-gold/25 pt-4 text-center">
          {[
            { label: 'STAMPS', val: `${stampCount}/${COUNTRIES.length}`, color: 'text-teal-light' },
            { label: 'ACCURACY', val: `${accuracy}%`, color: 'text-gold-light' },
            { label: 'CASES', val: progress.casesCompleted, color: 'text-white' },
          ].map((stat) => (
            <div key={stat.label}>
              <p className={`font-mono text-lg font-black ${stat.color}`}>{stat.val}</p>
              <p className="text-[8px] font-black uppercase tracking-wider text-gold-light/70">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Stamps Grid */}
      <div className="tactile-card relative rounded-3xl p-5 border-2 border-b-4 border-navy-800 bg-navy-900 shadow-lg">
        <div className="mb-4 flex items-center justify-between">
          <h4 className="flex items-center gap-2 font-display text-sm font-black text-white uppercase">
            <Stamp className="h-4 w-4 text-teal-light" /> Field Stamps
          </h4>
          <span className="font-mono text-[10px] font-bold text-slate-400">{stampCount} COLLECTED</span>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {COUNTRIES.map((country) => {
            const stamp = progress.stamps[country.code];
            return (
              <div key={country.code} className="flex items-center justify-center aspect-square">
                {stamp ? (
                  <div
                    className="group relative flex h-20 w-20 flex-col items-center justify-center rounded-full border-4 border-double border-dashed text-center transition-transform hover:scale-110 cursor-help"
                    style={{
                      borderColor: country.stampColor,
                      transform: `rotate(${stamp.rotationDeg || (Math.random() * 18 - 9)}deg)`,
                      boxShadow: `0 0 15px ${country.stampColor}44`,
                    }}
                  >
                    <span className="font-mono text-[7px] font-black tracking-widest uppercase" style={{ color: country.stampColor }}>Cleared</span>
                    <span className="font-display text-sm font-black text-white leading-none my-0.5">{country.passportCode}</span>
                    <span className="max-w-[68px] text-[7px] leading-tight line-clamp-2 font-bold text-slate-300">{country.name}</span>
                  </div>
                ) : (
                  <div className="flex h-20 w-20 flex-col items-center justify-center rounded-full border-2 border-dashed border-white/10 text-center grayscale opacity-30 group-hover:opacity-50 transition-opacity">
                    <span className="font-mono text-xs font-black text-slate-500">{country.passportCode}</span>
                    <span className="mt-1 text-[8px] font-bold text-slate-600 uppercase">Locked</span>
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
