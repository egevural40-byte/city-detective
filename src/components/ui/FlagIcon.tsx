import React from 'react';
import { FLAG_DATA } from './flagData';

interface FlagIconProps {
  code: string;
  className?: string;
}

/** Crisp inline SVG flags so trap comparisons render identically on Windows & Android. */
export const FlagIcon: React.FC<FlagIconProps> = ({ code, className = 'w-20 h-14' }) => {
  const c = code.toUpperCase();

  const renderFlag = () => {
    const renderer = FLAG_DATA[c];
    if (renderer) return renderer();
    return (
      <>
        <rect width="30" height="20" fill="#1B2B4B" />
        <text x="15" y="13" fontSize="8" fill="#F5B942" textAnchor="middle" fontFamily="monospace">
          {c}
        </text>
      </>
    );
  };

  return (
    <svg
      viewBox="0 0 30 20"
      className={`${className} rounded-md overflow-hidden shadow-md ring-1 ring-white/20 shrink-0`}
      role="img"
      aria-label={`Flag ${c}`}
    >
      {renderFlag()}
    </svg>
  );
};
