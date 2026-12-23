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
    <div className="relative mx-auto flex h-44 w-full max-w-[240px] items-center justify-center overflow-hidden rounded-2xl border border-teal/25 bg-[#081322] bg-atlas-grid">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(45,212,191,0.16),transparent_68%)]" />
      <svg viewBox="0 0 176 176" className="relative h-40 w-40">
        <circle cx="88" cy="88" r="68" fill="none" stroke="rgba(45,212,191,0.18)" strokeDasharray="4 4" />
        <circle cx="88" cy="88" r="44" fill="none" stroke="rgba(45,212,191,0.12)" />
        <g transform={rotateDeg ? `rotate(${rotateDeg} 88 88)` : undefined}>
          {path && (
            <path
              d={path}
              fill="rgba(45, 212, 191, 0.34)"
              stroke="#6EE7DA"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
          )}
        </g>
      </svg>
      {rotateDeg !== 0 && (
        <span className="absolute right-2 top-2 rounded-full border border-coral/40 bg-coral/15 px-2 py-0.5 font-mono text-[9px] font-bold text-coral-light">
          ROTATED {rotateDeg}°
        </span>
      )}
    </div>
  );
};
