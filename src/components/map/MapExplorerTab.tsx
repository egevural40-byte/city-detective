import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Play, ShieldCheck, X } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { COUNTRIES, COUNTRY_BY_CODE } from '../../utils/worldMapData';
import { WorldMapSvg } from './WorldMapSvg';
import { TactileButton } from '../ui/TactileButton';

const REGIONS = ['All', 'Europe', 'Asia', 'Americas', 'Africa', 'Oceania'];

export const MapExplorerTab: React.FC = () => {
  const { progress, startCase } = useGame();
  const [region, setRegion] = useState('All');
  const [selectedCode, setSelectedCode] = useState<string | null>(null);

  const stampedSet = useMemo(() => new Set(Object.keys(progress.stamps)), [progress.stamps]);
  const filteredCountries = useMemo(
    () => (region === 'All' ? COUNTRIES : COUNTRIES.filter((c) => c.region.includes(region))),
    [region],
  );
  const selectedCountry = selectedCode ? COUNTRY_BY_CODE.get(selectedCode) ?? null : null;
  const stampedInRegion = filteredCountries.filter((c) => stampedSet.has(c.code)).length;

  return (
    <div className="space-y-4 pb-24">
      <div className="flex items-end justify-between">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest text-teal-light">Global Atlas</p>
          <h2 className="font-display text-2xl font-bold text-white">World Tracker</h2>
        </div>
        <div className="rounded-xl border border-teal/30 bg-teal/10 px-3 py-1.5 text-right">
          <p className="font-mono text-sm font-bold text-teal-light">
            {stampedInRegion}/{filteredCountries.length}
          </p>
          <p className="text-[9px] uppercase tracking-wider text-slate-400">Stamped</p>
        </div>
      </div>

      <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        {REGIONS.map((r) => (
          <TactileButton
            key={r}
            size="sm"
            variant={region === r ? 'gold' : 'navy'}
            onClick={() => setRegion(r)}
            className="shrink-0 px-3 py-1 text-xs font-semibold"
          >
            {r}
          </TactileButton>
        ))}
      </div>

      <WorldMapSvg
        mode="explore"
        stampedCodes={stampedSet}
        selectedCountryCode={selectedCode}
        onSelectCountry={setSelectedCode}
        heightClass="h-64"
      />

      <div className="grid grid-cols-2 gap-2">
        {filteredCountries.slice(0, 8).map((c) => {
          const stamped = stampedSet.has(c.code);
          return (
            <TactileButton
              key={c.code}
              variant={stamped ? 'teal' : 'navy'}
              size="sm"
              onClick={() => setSelectedCode(c.code)}
              className="flex items-center justify-between text-left"
            >
              <span className="truncate font-semibold">{c.name}</span>
              <span className="font-mono text-[10px] text-slate-400 ml-2">{c.passportCode}</span>
            </TactileButton>
          );
        })}
      </div>

      <AnimatePresence>
        {selectedCountry && (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            className="tactile-card rounded-2xl p-4"
          >
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-gold-light">
                    {selectedCountry.passportCode}
                  </span>
                  {stampedSet.has(selectedCountry.code) && (
                    <span className="flex items-center gap-1 rounded-full bg-teal/15 px-2 py-0.5 text-[10px] font-bold text-teal-light">
                      <ShieldCheck className="h-3 w-3" /> STAMPED
                    </span>
                  )}
                </div>
                <h3 className="font-display text-lg font-bold text-white">{selectedCountry.name}</h3>
                <p className="text-xs text-slate-400 flex items-center gap-1">
                  <MapPin className="h-3 w-3 text-teal" /> {selectedCountry.capital} • {selectedCountry.region}
                </p>
              </div>
              <button onClick={() => setSelectedCode(null)} className="rounded-full p-1 text-slate-400 hover:bg-white/10">
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-300">{selectedCountry.fact}</p>
            <TactileButton
              variant="teal"
              fullWidth
              onClick={() => startCase(stampedSet.has(selectedCountry.code) ? 'field_agent' : 'tourist')}
              className="mt-3 flex items-center justify-center gap-2"
            >
              <Play className="h-3.5 w-3.5 fill-current" /> Launch Case Dossier
            </TactileButton>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
