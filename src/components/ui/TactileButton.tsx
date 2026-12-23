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
  emerald: 'bg-emerald border-emerald-dark text-navy-950',
  gold: 'bg-gold border-gold-dark text-navy-950',
  coral: 'bg-coral border-coral-dark text-white',
  teal: 'bg-teal border-teal-dark text-navy-950',
  navy: 'bg-navy-800 border-navy-950 text-white',
  ghost: 'bg-transparent border-navy-700 text-slate-200',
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
      className={`relative inline-flex select-none items-center justify-center border-2 border-b-4 font-display font-bold uppercase tracking-wide shadow-[inset_0_2px_0_rgba(255,255,255,0.28)] transition-[transform,border] duration-100 active:translate-y-1 active:border-b-0 disabled:pointer-events-none disabled:opacity-50 ${
        VARIANT_CLASSES[variant]
      } ${SIZE_CLASSES[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...rest}
    >
      {children}
    </motion.button>
  );
};
