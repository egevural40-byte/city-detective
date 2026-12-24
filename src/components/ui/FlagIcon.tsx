import React from 'react';
import * as Flags from 'country-flag-icons/react/3x2';

interface FlagIconProps {
  code: string;
  className?: string;
}

export const FlagIcon: React.FC<FlagIconProps> = ({ code, className = 'w-20 h-14' }) => {
  const upperCode = code.toUpperCase();
  const Flag = (Flags as Record<string, React.ComponentType<{ className?: string }>>)[upperCode];

  return (
    <div className={`${className} rounded-xl overflow-hidden shadow-[0_6px_16px_rgba(15,23,42,0.14)] ring-1 ring-black/10 relative shrink-0`}>
      {Flag ? (
        <Flag className="w-full h-full object-cover" />
      ) : (
        <div className="w-full h-full bg-slate-200 flex items-center justify-center text-slate-500 font-mono text-xs font-bold">
          {upperCode}
        </div>
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-black/5" />
    </div>
  );
};
