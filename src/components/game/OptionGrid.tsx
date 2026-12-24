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
            <div key={opt} className="rounded-2xl border border-stone-200 bg-stone-50 py-3.5 text-center text-xs text-stone-400 line-through">
              {opt}
            </div>
          );
        }

        const isCorrect = i === correctIndex;
        const styles = revealed
          ? isCorrect
            ? 'bg-emerald-50 border-emerald-400 border-b-emerald-600 text-emerald-800'
            : selectedOpt === i
            ? 'bg-red-50 border-red-400 border-b-red-600 text-red-800'
            : 'bg-stone-100 border-stone-200 text-stone-400'
          : 'bg-white border-stone-200 border-b-stone-300 text-slate-800 hover:border-sky-300 hover:bg-sky-50/40';

        return (
          <button
            key={opt}
            disabled={revealed}
            onClick={() => onSelect(i)}
            className={`rounded-2xl border-2 border-b-4 px-3.5 py-3.5 text-sm font-semibold shadow-card-sm active:translate-y-[3px] active:border-b-2 transition ${styles}`}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
};
