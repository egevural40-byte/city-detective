import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Play, ShieldCheck, X } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { COUNTRIES, COUNTRY_BY_CODE } from '../../utils/worldMapData';
import { WorldMapSvg } from './WorldMapSvg';
import { TactileButton } from '../ui/TactileButton';
import { FlagIcon } from '../ui/FlagIcon';

const REGIONS = ['All', 'Europe', 'Asia', 'Americas', 'Africa', 'Oceania'];

export const MapExplorerTab: React.FC = () => {
  const { progress, startCase, t } = useGame();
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
    <div className="space-y-4 pb-28">
      <div className="flex items-end justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold text-slate-800">{t('worldAtlas')}</h2>
        </div>
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-right">
          <p className="font-mono text-sm font-bold text-emerald-600">
            {stampedInRegion}/{filteredCountries.length} {t('stamped')}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5 pb-1">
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

      <div className="surface-card rounded-3xl p-3 bg-white shadow-sm">
        <WorldMapSvg
          mode="explore"
          stampedCodes={stampedSet}
          selectedCountryCode={selectedCode}
          onSelectCountry={setSelectedCode}
          heightClass="h-64"
        />
      </div>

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
              <span className={`font-mono text-[10px] ml-2 ${stamped ? 'text-white/90' : 'text-slate-500'}`}>{c.passportCode}</span>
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
            className="surface-card rounded-3xl p-4 bg-white shadow-sm border border-slate-100"
          >
            <div className="flex items-start justify-between">
              <div className="flex gap-3">
                <FlagIcon code={selectedCountry.code} className="h-10 w-12 rounded-md object-cover shadow-sm" />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-slate-500">
                      {selectedCountry.passportCode}
                    </span>
                    {stampedSet.has(selectedCountry.code) && (
                      <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-600 border border-emerald-100">
                        <ShieldCheck className="h-3 w-3" /> {t('stamped')}
                      </span>
                    )}
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-800">{selectedCountry.name}</h3>
                  <p className="text-xs text-slate-500 flex items-center gap-1">
                    <MapPin className="h-3 w-3 text-sky-500" /> {selectedCountry.capital} • {selectedCountry.region}
                  </p>
                </div>
              </div>
              <button onClick={() => setSelectedCode(null)} className="rounded-full p-1 text-slate-400 hover:bg-slate-100">
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-600">{selectedCountry.fact}</p>
            <TactileButton
              variant="teal"
              fullWidth
              onClick={() => startCase(stampedSet.has(selectedCountry.code) ? 'field_agent' : 'tourist')}
              className="mt-3 flex items-center justify-center gap-2"
            >
              <Play className="h-3.5 w-3.5 fill-current" /> {t('launchDossier')}
            </TactileButton>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
