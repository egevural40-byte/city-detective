import React, { useMemo, useRef, useState } from 'react';
import { geoPath } from 'd3-geo';
import { Minus, Plus, RotateCcw } from 'lucide-react';
import {
  COUNTRY_BY_NUMERIC,
  createWorldProjection,
  getWorldFeatures,
  normalizeNumericId,
} from '../../utils/worldMapData';
import { MAP_WIDTH, MAP_HEIGHT, calculateMapCoords, calculatePanning } from './mapHelpers';

export type WorldMapMode = 'explore' | 'country_select' | 'pin_drop';

interface WorldMapSvgProps {
  mode: WorldMapMode;
  stampedCodes?: Set<string>;
  selectedCountryCode?: string | null;
  correctCountryCode?: string | null;
  wrongCountryCode?: string | null;
  droppedPin?: { lat: number; lng: number } | null;
  targetPin?: { lat: number; lng: number; label?: string } | null;
  revealPin?: boolean;
  onSelectCountry?: (code: string) => void;
  onDropPin?: (coords: { lat: number; lng: number }) => void;
  heightClass?: string;
}

export const WorldMapSvg: React.FC<WorldMapSvgProps> = ({
  mode,
  stampedCodes = new Set(),
  selectedCountryCode = null,
  correctCountryCode = null,
  wrongCountryCode = null,
  droppedPin = null,
  targetPin = null,
  revealPin = false,
  onSelectCountry,
  onDropPin,
  heightClass = 'h-60',
}) => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const dragRef = useRef({ active: false, moved: false, x: 0, y: 0, px: 0, py: 0 });

  const features = useMemo(() => getWorldFeatures(), []);
  const projection = useMemo(() => createWorldProjection(MAP_WIDTH, MAP_HEIGHT), []);
  const pathGen = useMemo(() => geoPath(projection), [projection]);

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    dragRef.current = { active: true, moved: false, x: e.clientX, y: e.clientY, px: pan.x, py: pan.y };
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!dragRef.current.active || !svgRef.current) return;
    const dx = e.clientX - dragRef.current.x;
    const dy = e.clientY - dragRef.current.y;
    if (Math.hypot(dx, dy) > 6) dragRef.current.moved = true;
    setPan(calculatePanning(dx, dy, svgRef.current.getBoundingClientRect(), zoom, dragRef.current.px, dragRef.current.py));
  };

  const handlePointerUp = (e: React.PointerEvent<SVGSVGElement>) => {
    const wasMoved = dragRef.current.moved;
    dragRef.current.active = false;
    if (wasMoved || mode !== 'pin_drop' || !onDropPin || revealPin || !svgRef.current) return;
    const pt = calculateMapCoords(e.clientX, e.clientY, svgRef.current.getBoundingClientRect(), pan, zoom);
    const inv = projection.invert ? projection.invert(pt) : null;
    if (inv) onDropPin({ lng: inv[0], lat: inv[1] });
  };

  const droppedXy = droppedPin ? projection([droppedPin.lng, droppedPin.lat]) : null;
  const targetXy = targetPin && revealPin ? projection([targetPin.lng, targetPin.lat]) : null;

  return (
    <div className={`relative w-full overflow-hidden rounded-2xl border border-sky-200/90 bg-gradient-to-b from-[#CBE6FA] to-[#E2F2FD] shadow-inner ${heightClass}`}>
      <svg
        ref={svgRef}
        viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
        className={`h-full w-full touch-none select-none ${mode === 'pin_drop' && !revealPin ? 'cursor-crosshair' : 'cursor-grab active:cursor-grabbing'}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={() => { dragRef.current.active = false; }}
      >
        <g transform={`translate(${MAP_WIDTH / 2 + pan.x}, ${MAP_HEIGHT / 2 + pan.y}) scale(${zoom}) translate(${-MAP_WIDTH / 2}, ${-MAP_HEIGHT / 2})`}>
          {features.map((feat, idx) => {
            const numId = normalizeNumericId(feat.id);
            const country = COUNTRY_BY_NUMERIC.get(numId);
            const code = country?.code;
            const d = pathGen(feat);
            if (!d) return null;

            let fill = '#F5EFE3';
            let stroke = '#C4B9A3';
            if (code && stampedCodes.has(code) && mode === 'explore') { fill = '#6EE7B7'; stroke = '#059669'; }
            if (code && code === selectedCountryCode) { fill = '#FCD34D'; stroke = '#B45309'; }
            if (code && code === wrongCountryCode) { fill = '#FCA5A5'; stroke = '#B91C1C'; }
            if (code && code === correctCountryCode) { fill = '#34D399'; stroke = '#047857'; }

            return (
              <path
                key={numId || idx}
                d={d}
                fill={fill}
                stroke={stroke}
                strokeWidth={code && (code === selectedCountryCode || code === correctCountryCode || code === wrongCountryCode) ? 1.5 : 0.7}
                className={code && mode !== 'pin_drop' ? 'cursor-pointer transition-colors hover:fill-[#E8DEC8]' : ''}
                onClick={(ev) => {
                  if (dragRef.current.moved || !code || mode === 'pin_drop' || !onSelectCountry) return;
                  ev.stopPropagation();
                  onSelectCountry(code);
                }}
              />
            );
          })}

          {droppedXy && targetXy && (
            <line x1={droppedXy[0]} y1={droppedXy[1]} x2={targetXy[0]} y2={targetXy[1]} stroke="#D97706" strokeWidth="2.2" strokeDasharray="6 4" />
          )}

          {droppedXy && (
            <g transform={`translate(${droppedXy[0]}, ${droppedXy[1]})`}>
              <circle r="10" fill="rgba(245,185,66,0.28)" />
              <circle r="4.8" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="2" />
            </g>
          )}

          {targetXy && (
            <g transform={`translate(${targetXy[0]}, ${targetXy[1]})`}>
              <circle r="13" fill="rgba(45,212,191,0.3)" />
              <circle r="5.5" fill="#10B981" stroke="#FFFFFF" strokeWidth="2" />
            </g>
          )}
        </g>
      </svg>

      <div className="absolute bottom-2.5 right-2.5 flex flex-col gap-1">
        <button onClick={() => setZoom((z) => Math.min(4.2, +(z + 0.65).toFixed(2)))} className="flex h-7 w-7 items-center justify-center rounded-xl border border-stone-200 bg-white/95 text-slate-700 shadow-card-sm active:scale-90" aria-label="Zoom in"><Plus className="h-3.5 w-3.5" /></button>
        <button onClick={() => setZoom((z) => Math.max(1, +(z - 0.65).toFixed(2)))} className="flex h-7 w-7 items-center justify-center rounded-xl border border-stone-200 bg-white/95 text-slate-700 shadow-card-sm active:scale-90" aria-label="Zoom out"><Minus className="h-3.5 w-3.5" /></button>
        <button onClick={() => { setZoom(1); setPan({ x: 0, y: 0 }); }} className="flex h-7 w-7 items-center justify-center rounded-xl border border-stone-200 bg-white/95 text-slate-700 shadow-card-sm active:scale-90" aria-label="Reset map"><RotateCcw className="h-3 w-3" /></button>
      </div>
    </div>
  );
};
