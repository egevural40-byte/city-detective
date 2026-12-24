import React from 'react';
import { ShieldAlert, Stamp } from 'lucide-react';
import type { Question } from '../../types/game';
import { COUNTRY_BY_CODE } from '../../utils/worldMapData';
import { CountrySilhouette } from '../map/CountrySilhouette';
import { WorldMapSvg } from '../map/WorldMapSvg';
import { FlagIcon } from '../ui/FlagIcon';

interface QuestionVisualProps {
  question: Question;
  revealed: boolean;
  selectedCountryCode: string | null;
  droppedPin: { lat: number; lng: number } | null;
  onSelectCountry: (code: string) => void;
  onDropPin: (coords: { lat: number; lng: number }) => void;
}

export const QuestionVisual: React.FC<QuestionVisualProps> = ({
  question, revealed, selectedCountryCode, droppedPin, onSelectCountry, onDropPin,
}) => {
  const country = COUNTRY_BY_CODE.get(question.countryCode);

  if (question.type === 'flag_trap' && question.flagCodes?.length) {
    return (
      <div className="flex items-center justify-center gap-4 rounded-2xl border border-stone-200/80 bg-stone-50 py-6 px-4">
        {question.flagCodes.map((code, idx) => (
          <div key={code} className="flex flex-col items-center gap-1.5">
            <FlagIcon
              code={code}
              className={question.flagCodes!.length === 1 ? 'w-36 h-24' : 'w-24 h-16'}
            />
            {question.flagCodes!.length > 1 && (
              <span className="text-[11px] font-semibold text-slate-500 uppercase">
                {idx === 0 ? 'Target' : 'Lookalike'}
              </span>
            )}
          </div>
        ))}
      </div>
    );
  }

  if (question.type === 'silhouette' && country) {
    return <CountrySilhouette isoNumeric={country.isoNumeric} rotateDeg={question.rotateDeg ?? 0} />;
  }

  if (question.type === 'passport_visa' && question.visaMeta) {
    const v = question.visaMeta;
    return (
      <div className="rounded-2xl border-2 border-dashed border-amber-300 bg-[#FFFDF7] p-4 shadow-sm text-slate-800 font-mono">
        <div className="flex items-center justify-between text-[10px]">
          <span className="flex items-center gap-1 font-bold">
            <Stamp className="h-3.5 w-3.5" /> {v.code}
          </span>
          <span>YR {v.stampYear}</span>
        </div>
        <p className="mt-2 text-xs font-bold tracking-wider">{v.entryPort}</p>
        <p className="mt-2 rounded-lg border border-sky-200 bg-sky-50 px-2.5 py-2 text-[11px] tracking-wide text-sky-800">
          {v.cipher}
        </p>
        <div className="mt-2 flex items-center gap-1 text-[9px] uppercase tracking-widest text-slate-400">
          <ShieldAlert className="h-3 w-3" /> Classified border clearance
        </div>
      </div>
    );
  }

  if (question.type === 'map_tap') {
    const wrong = revealed && selectedCountryCode !== question.countryCode ? selectedCountryCode : null;
    return (
      <WorldMapSvg
        mode="country_select"
        selectedCountryCode={!revealed ? selectedCountryCode : null}
        correctCountryCode={revealed ? question.countryCode : null}
        wrongCountryCode={wrong}
        onSelectCountry={onSelectCountry}
        heightClass="h-56"
      />
    );
  }

  if (question.type === 'pin_drop' && question.targetCoords) {
    return (
      <WorldMapSvg
        mode="pin_drop"
        droppedPin={droppedPin}
        targetPin={question.targetCoords}
        revealPin={revealed}
        onDropPin={onDropPin}
        heightClass="h-60"
      />
    );
  }

  return null;
};
