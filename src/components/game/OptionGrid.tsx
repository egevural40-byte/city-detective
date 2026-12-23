import React from 'react';

interface OptionGridProps {
  options: string[];
  correctIndex: number;
  selectedOpt: number | null;
  revealed: boolean;
  hiddenOpts: Set<number>;
  onSelect: (index: number) => void;
}

export const OptionGrid: React.FC<OptionGridProps> = ({
  options, correctIndex, selectedOpt, revealed, hiddenOpts, onSelect
}) => {
  return (
    <div className="grid grid-cols-2 gap-2">
      {options.map((opt, i) => {
        if (hiddenOpts.has(i)) {
          return (
            <div key={opt} className="rounded-2xl border border-white/5 bg-navy-900/20 py-3.5 text-center text-xs text-slate-600 line-through">
              {opt}
            </div>
          );
        }

        const isCorrect = i === correctIndex;
        const styles = revealed
          ? isCorrect
            ? 'border-emerald-dark bg-emerald/25 text-emerald-light'
            : selectedOpt === i
            ? 'border-coral-dark bg-coral/25 text-coral-light'
            : 'border-white/5 bg-navy-900/40 text-slate-500'
          : 'border-white/12 bg-navy-900 text-white hover:border-gold/40';

        return (
          <button
            key={opt}
            disabled={revealed}
            onClick={() => onSelect(i)}
            className={`rounded-2xl border-2 border-b-4 px-3 py-3.5 text-xs font-bold transition active:translate-y-1 active:border-b-0 ${styles}`}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
};
