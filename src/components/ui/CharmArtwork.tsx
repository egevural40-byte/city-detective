import React from 'react';

interface CharmArtworkProps {
  charmId: string;
  locked?: boolean;
  className?: string;
}

/** Multi-layer bespoke SVG vector art for all 10 charms (used in Vault & 3D Foil Fallback). */
export const CharmArtwork: React.FC<CharmArtworkProps> = ({
  charmId,
  locked = false,
  className = 'w-full h-full',
}) => {
  const filterClass = locked ? 'brightness-0 opacity-30' : '';

  const renderInner = () => {
    switch (charmId) {
      case 'magnifying_glass':
        return (
          <g>
            <line x1="60" y1="60" x2="82" y2="82" stroke="#C98F1E" strokeWidth="10" strokeLinecap="round" />
            <line x1="62" y1="62" x2="80" y2="80" stroke="#1E293B" strokeWidth="6" strokeLinecap="round" />
            <circle cx="42" cy="42" r="24" fill="#0F2C3D" stroke="#CBD5E1" strokeWidth="6" />
            <circle cx="42" cy="42" r="19" fill="#2DD4BF" opacity="0.28" />
            <path d="M31 33 Q38 26 49 30" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
          </g>
        );
      case 'brass_compass':
        return (
          <g>
            <circle cx="50" cy="14" r="6" fill="none" stroke="#F5B942" strokeWidth="4" />
            <circle cx="50" cy="54" r="34" fill="#131F36" stroke="#F5B942" strokeWidth="6" />
            <circle cx="50" cy="54" r="27" fill="none" stroke="#6EE7DA" strokeWidth="1" opacity="0.4" />
            <polygon points="50,30 57,54 50,59 43,54" fill="#FF5D5D" />
            <polygon points="50,78 57,54 50,49 43,54" fill="#F4F1EA" />
            <circle cx="50" cy="54" r="4" fill="#F5B942" />
          </g>
        );
      case 'airplane_ticket':
        return (
          <g transform="rotate(-12 50 50)">
            <rect x="12" y="28" width="76" height="44" rx="7" fill="#F4F1EA" stroke="#2DD4BF" strokeWidth="4" />
            <rect x="12" y="28" width="76" height="12" rx="4" fill="#2DD4BF" />
            <circle cx="12" cy="50" r="5" fill="#0B1220" />
            <circle cx="88" cy="50" r="5" fill="#0B1220" />
            <path d="M34 57 L48 53 L56 44 L61 46 L56 54 L66 56 L66 60 L53 60 L48 66 L44 65 L47 59 L35 61 Z" fill="#131F36" />
            <rect x="22" y="45" width="8" height="18" rx="1" fill="#131F36" opacity="0.25" />
          </g>
        );
      case 'tokyo_torii':
        return (
          <g>
            <rect x="26" y="42" width="10" height="42" rx="2" fill="#E11D48" />
            <rect x="64" y="42" width="10" height="42" rx="2" fill="#E11D48" />
            <rect x="22" y="78" width="18" height="7" rx="2" fill="#1E293B" />
            <rect x="60" y="78" width="18" height="7" rx="2" fill="#1E293B" />
            <rect x="20" y="40" width="60" height="8" rx="2" fill="#FF5D5D" />
            <path d="M12 24 Q50 32 88 24 L85 33 Q50 39 15 33 Z" fill="#FF5D5D" stroke="#1E293B" strokeWidth="2.5" />
            <rect x="45" y="30" width="10" height="12" rx="1.5" fill="#F5B942" />
          </g>
        );
      case 'paris_croissant_tower':
        return (
          <g>
            <path d="M50 14 L56 54 L68 78 L58 78 L50 61 L42 78 L32 78 L44 54 Z" fill="#F5B942" stroke="#C98F1E" strokeWidth="2" />
            <path d="M40 50 H60 M36 63 H64" stroke="#131F36" strokeWidth="2" />
            <path d="M24 72 C24 55 76 55 76 72 C68 67 60 76 50 76 C40 76 32 67 24 72 Z" fill="#D97706" stroke="#FFD479" strokeWidth="2.5" />
            <path d="M37 61 L41 72 M50 58 V75 M63 61 L59 72" stroke="#92400E" strokeWidth="2" />
          </g>
        );
      case 'london_phone_booth':
        return (
          <g>
            <rect x="28" y="80" width="44" height="7" rx="2" fill="#1E293B" />
            <path d="M30 28 C30 16 70 16 70 28 Z" fill="#E11D48" stroke="#9F1239" strokeWidth="2" />
            <rect x="30" y="28" width="40" height="52" rx="2" fill="#FF5D5D" stroke="#9F1239" strokeWidth="2" />
            <rect x="34" y="31" width="32" height="6" rx="1" fill="#F4F1EA" />
            <rect x="36" y="42" width="28" height="32" rx="1.5" fill="#7DD3FC" opacity="0.85" stroke="#131F36" strokeWidth="2" />
            <path d="M50 42 V74 M36 52 H64 M36 63 H64" stroke="#131F36" strokeWidth="2" />
          </g>
        );
      case 'istanbul_galata':
        return (
          <g>
            <rect x="34" y="40" width="32" height="44" rx="3" fill="#CBD5E1" stroke="#475569" strokeWidth="2" />
            <path d="M31 40 L50 12 L69 40 Z" fill="#2DD4BF" stroke="#0F766E" strokeWidth="2" />
            <circle cx="50" cy="10" r="3" fill="#F5B942" />
            <rect x="31" y="38" width="38" height="6" rx="2" fill="#F5B942" />
            <path d="M40 53 A4 4 0 0 1 48 53 V62 H40 Z M52 53 A4 4 0 0 1 60 53 V62 H52 Z" fill="#131F36" />
            <path d="M44 70 A6 6 0 0 1 56 70 V84 H44 Z" fill="#131F36" />
          </g>
        );
      case 'holo_passport_seal':
        return (
          <g>
            <circle cx="50" cy="50" r="36" fill="#4C1D95" stroke="#A78BFA" strokeWidth="5" strokeDasharray="8 4" />
            <circle cx="50" cy="50" r="28" fill="#131F36" stroke="#2DD4BF" strokeWidth="3" />
            <ellipse cx="50" cy="50" rx="13" ry="22" fill="none" stroke="#6EE7DA" strokeWidth="2" />
            <ellipse cx="50" cy="50" rx="22" ry="9" fill="none" stroke="#A78BFA" strokeWidth="2" />
            <polygon points="50,31 53,39 62,39 55,44 57,52 50,47 43,52 45,44 38,39 47,39" fill="#F5B942" />
          </g>
        );
      case 'stealth_agent_badge':
        return (
          <g>
            <polygon points="50,12 82,27 76,68 50,88 24,68 18,27" fill="#0F172A" stroke="#38BDF8" strokeWidth="4" />
            <polygon points="50,21 73,32 68,63 50,78 32,63 27,32" fill="#131F36" stroke="#2DD4BF" strokeWidth="1.8" opacity="0.9" />
            <path d="M33 45 L50 37 L67 45 L61 59 L50 53 L39 59 Z" fill="#F5B942" />
            <circle cx="43" cy="48" r="2.8" fill="#0F172A" />
            <circle cx="57" cy="48" r="2.8" fill="#0F172A" />
          </g>
        );
      case 'golden_spinning_globe':
      default:
        return (
          <g>
            <ellipse cx="50" cy="52" rx="37" ry="13" fill="none" stroke="#F5B942" strokeWidth="3.5" transform="rotate(-24 50 52)" />
            <circle cx="50" cy="52" r="24" fill="#1E3A8A" stroke="#FFD479" strokeWidth="4" />
            <path d="M38 42 Q47 38 51 48 Q45 58 37 54 Z M54 44 Q64 46 62 59 Q53 64 52 53 Z" fill="#F5B942" />
            <ellipse cx="50" cy="52" rx="37" ry="13" fill="none" stroke="#FFD479" strokeWidth="3.5" transform="rotate(28 50 52)" opacity="0.85" />
            <path d="M50 12 L53 20 L61 23 L53 26 L50 34 L47 26 L39 23 L47 20 Z" fill="#FFD479" />
          </g>
        );
    }
  };

  return (
    <svg viewBox="0 0 100 100" className={`${className} ${filterClass} drop-shadow-md`} aria-hidden="true">
      {renderInner()}
    </svg>
  );
};
