import React from 'react';
import { motion } from 'framer-motion';
import { playClick } from '../../services/soundService';

export type TactileVariant = 'emerald' | 'gold' | 'coral' | 'teal' | 'navy' | 'ghost';
export type TactileSize = 'sm' | 'md' | 'lg';

interface TactileButtonProps extends Omit<React.ComponentProps<typeof motion.button>, 'children'> {
  variant?: TactileVariant;
  size?: TactileSize;
  fullWidth?: boolean;
  sound?: boolean;
  children?: React.ReactNode;
}

const VARIANT_CLASSES: Record<TactileVariant, string> = {
  emerald: 'bg-[#22C55E] border-[#16A34A] text-white',
  gold: 'bg-[#F59E0B] border-[#D97706] text-white',
  coral: 'bg-[#EF4444] border-[#DC2626] text-white',
  teal: 'bg-[#0EA5E9] border-[#0284C7] text-white',
  navy: 'bg-white border-[#CBD5E1] text-slate-800',
  ghost: 'bg-stone-100 border-stone-300 text-slate-700',
};

const SIZE_CLASSES: Record<TactileSize, string> = {
  sm: 'gap-1.5 rounded-xl px-3 py-1.5 text-xs',
  md: 'gap-2 rounded-2xl px-5 py-2.5 text-sm',
  lg: 'gap-2.5 rounded-2xl px-6 py-3.5 text-base',
};

const SPRING = { type: 'spring' as const, stiffness: 420, damping: 22 };

export const TactileButton: React.FC<TactileButtonProps> = ({
  variant = 'emerald',
  size = 'md',
  fullWidth = false,
  sound = true,
  className = '',
  onClick,
  disabled,
  children,
  ...rest
}) => {
  return (
    <motion.button
      type="button"
      disabled={disabled}
      whileHover={disabled ? undefined : { scale: 1.02 }}
      whileTap={disabled ? undefined : { scale: 0.96 }}
      transition={SPRING}
      onClick={(event) => {
        if (disabled) return;
        if (sound) playClick();
        onClick?.(event);
      }}
      className={`relative inline-flex select-none items-center justify-center border border-b-4 font-display font-semibold tracking-normal shadow-[0_6px_14px_rgba(15,23,42,0.10)] transition-[transform,border] duration-100 active:translate-y-[3px] active:border-b disabled:pointer-events-none disabled:opacity-50 ${
        VARIANT_CLASSES[variant]
      } ${SIZE_CLASSES[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...rest}
    >
      {children}
    </motion.button>
  );
};
