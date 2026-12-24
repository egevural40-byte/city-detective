import React from 'react';

interface CharmArtworkProps {
  charmId: string;
  locked?: boolean;
  className?: string;
}

const WEBP_CHARMS = [
  'magnifying_glass', 'brass_compass', 'airplane_ticket', 'tokyo_torii',
  'paris_croissant_tower', 'london_phone_booth', 'istanbul_galata',
  'holo_passport_seal', 'stealth_agent_badge'
];

export const CharmArtwork: React.FC<CharmArtworkProps> = ({
  charmId,
  locked = false,
  className = 'w-full h-full',
}) => {
  if (WEBP_CHARMS.includes(charmId)) {
    return (
      <img
        src={`./assets/art/charms/${charmId}.webp`}
        alt=""
        className={`object-contain ${locked ? 'brightness-0 opacity-20' : 'drop-shadow-[0_4px_8px_rgba(15,23,42,0.16)]'} ${className}`}
        draggable={false}
      />
    );
  }

  return (
    <svg viewBox="0 0 100 100" className={`${className} ${locked ? 'brightness-0 opacity-20' : ''} drop-shadow-md`} aria-hidden="true">
      <g>
        <ellipse cx="50" cy="52" rx="37" ry="13" fill="none" stroke="#F5B942" strokeWidth="3.5" transform="rotate(-24 50 52)" />
        <circle cx="50" cy="52" r="24" fill="url(#globeGrad)" stroke="#FFD479" strokeWidth="4" />
        <defs>
          <radialGradient id="globeGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#1E3A8A" />
          </radialGradient>
        </defs>
        <path d="M38 42 Q47 38 51 48 Q45 58 37 54 Z M54 44 Q64 46 62 59 Q53 64 52 53 Z" fill="#F5B942" />
        <ellipse cx="50" cy="52" rx="37" ry="13" fill="none" stroke="#FFD479" strokeWidth="3.5" transform="rotate(28 50 52)" opacity="0.85" />
        <rect x="47" y="76" width="6" height="12" rx="1" fill="#5C4033" />
        <ellipse cx="50" cy="88" rx="12" ry="4" fill="#3D2B22" />
        <circle cx="45" cy="45" r="8" fill="white" opacity="0.2" />
      </g>
    </svg>
  );
};
