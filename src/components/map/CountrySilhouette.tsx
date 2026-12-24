import React, { useMemo } from 'react';
import { getCountrySilhouettePath } from '../../utils/worldMapData';

interface CountrySilhouetteProps {
  isoNumeric: string;
  rotateDeg?: number;
}

export const CountrySilhouette: React.FC<CountrySilhouetteProps> = ({
  isoNumeric,
  rotateDeg = 0,
}) => {
  const path = useMemo(() => getCountrySilhouettePath(isoNumeric, 176, 20), [isoNumeric]);

  return (
    <div className="relative mx-auto flex h-44 w-full max-w-[240px] items-center justify-center overflow-hidden rounded-2xl border border-sky-200/80 bg-[#EEF6FC] shadow-inner">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(2,132,199,0.1),transparent_68%)]" />
      <svg viewBox="0 0 176 176" className="relative h-40 w-40">
        <circle cx="88" cy="88" r="68" fill="none" stroke="rgba(2,132,199,0.18)" strokeDasharray="4 4" />
        <circle cx="88" cy="88" r="44" fill="none" stroke="rgba(2,132,199,0.12)" />
        <g transform={rotateDeg ? `rotate(${rotateDeg} 88 88)` : undefined}>
          {path && (
            <path
              d={path}
              fill="rgba(14,165,233,0.28)"
              stroke="#0284C7"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
          )}
        </g>
      </svg>
      {rotateDeg !== 0 && (
        <span className="absolute right-2 top-2 rounded-full border border-red-200 bg-white px-2 py-0.5 font-mono text-[9px] font-bold text-red-600 shadow-sm">
          ROTATED {rotateDeg}°
        </span>
      )}
    </div>
  );
};
