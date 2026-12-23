import React from 'react';
import { motion } from 'framer-motion';
import {
  BadgeCheck,
  Clock,
  Compass,
  Crown,
  Flag,
  Globe2,
  KeyRound,
  Lock,
  Map as MapIcon,
  MapPin,
  Radar,
  ShieldCheck,
  Stamp,
} from 'lucide-react';
import type { JourneyNodeStatus } from '../../types/game';

const NODE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  stamp: Stamp,
  flag: Flag,
  compass: Compass,
  globe: Globe2,
  map: MapIcon,
  key: KeyRound,
  pin: MapPin,
  shield: ShieldCheck,
  radar: Radar,
  clock: Clock,
  crown: Crown,
};

interface JourneyNodeProps {
  iconKey: string;
  status: JourneyNodeStatus;
  selected: boolean;
  shaking: boolean;
  label: string;
  onPress: () => void;
}

export const JourneyNode: React.FC<JourneyNodeProps> = ({
  iconKey,
  status,
  selected,
  shaking,
  label,
  onPress,
}) => {
  const Icon = status === 'completed' ? Crown : status === 'locked' ? Lock : NODE_ICONS[iconKey] ?? Stamp;

  const face =
    status === 'completed'
      ? 'bg-gradient-to-b from-emerald to-emerald-dark border-emerald-dark text-navy-950 shadow-[0_0_18px_rgba(34,197,94,0.4)]'
      : status === 'active'
        ? 'bg-gradient-to-b from-emerald-light to-emerald border-emerald-dark text-navy-950 shadow-glow-emerald'
        : 'bg-gradient-to-b from-navy-800 to-navy-900 border-navy-950 text-slate-500';

  return (
    <motion.button
      type="button"
      onClick={onPress}
      aria-label={label}
      whileTap={{ scale: 0.92 }}
      animate={
        shaking
          ? { x: [0, -7, 7, -5, 5, 0], rotate: [0, -4, 4, -2, 2, 0] }
          : status === 'active'
            ? { scale: [1, 1.05, 1] }
            : { scale: 1 }
      }
      transition={
        shaking
          ? { duration: 0.4 }
          : { repeat: status === 'active' ? Infinity : 0, duration: 1.5, ease: 'easeInOut' }
      }
      className="relative flex flex-col items-center"
    >
      {/* Floating PLAY badge + pulsing ring for the current unlocked node */}
      {status === 'active' && (
        <motion.span
          className="absolute -top-6 z-10 rounded-full border-2 border-b-4 border-emerald-dark bg-gold px-2 py-0.5 font-display text-[10px] font-bold text-navy-950 shadow-md"
          animate={{ y: [0, -5, 0] }}
          transition={{ repeat: Infinity, duration: 1.1, ease: 'easeInOut' }}
        >
          PLAY
        </motion.span>
      )}

      <span
        className={`relative flex h-[68px] w-[68px] items-center justify-center rounded-full border-[3px] border-b-[7px] transition ${
          selected ? 'ring-4 ring-gold ring-offset-2 ring-offset-navy-950' : ''
        } ${face}`}
      >
        {status === 'active' && (
          <motion.span
            className="pointer-events-none absolute inset-0 rounded-full border-4 border-emerald-light"
            animate={{ scale: [1, 1.5], opacity: [0.75, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeOut' }}
          />
        )}
        <Icon className="h-7 w-7" />
        {status === 'completed' && (
          <span className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-gold-dark bg-gold text-navy-950">
            <BadgeCheck className="h-3.5 w-3.5" />
          </span>
        )}
      </span>
    </motion.button>
  );
};
