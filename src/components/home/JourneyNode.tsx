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
  title: string;
  iconKey: string;
  status: JourneyNodeStatus;
  selected: boolean;
  shaking: boolean;
  onPress: () => void;
}

export const JourneyNode: React.FC<JourneyNodeProps> = ({
  title,
  iconKey,
  status,
  selected,
  shaking,
  onPress,
}) => {
  const Icon = status === 'completed' ? Crown : status === 'locked' ? Lock : NODE_ICONS[iconKey] ?? Stamp;

  const faceCls =
    status === 'completed'
      ? 'bg-gradient-to-b from-emerald-400 to-emerald-500 border-emerald-600 text-white shadow-[0_8px_18px_rgba(34,197,94,0.28)]'
      : status === 'active'
        ? 'bg-gradient-to-b from-emerald-300 to-emerald-400 border-emerald-500 text-white shadow-card-sm'
        : 'bg-gradient-to-b from-stone-100 to-stone-200 border-stone-300 text-stone-400 shadow-card-sm';

  return (
    <motion.button
      type="button"
      onClick={onPress}
      aria-label={title}
      whileTap={{ scale: 0.92 }}
      animate={
        shaking
          ? { x: [0, -5, 5, -3, 3, 0], rotate: [0, -3, 3, -2, 2, 0] }
          : status === 'active'
            ? { scale: [1, 1.05, 1] }
            : { scale: 1 }
      }
      transition={
        shaking
          ? { duration: 0.4 }
          : { repeat: status === 'active' ? Infinity : 0, duration: 1.5, ease: 'easeInOut' }
      }
      className="relative flex flex-col items-center gap-2"
    >
      {status === 'active' && (
        <motion.span
          className="absolute -top-8 z-10 rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-emerald-600 shadow-card-sm border border-emerald-100"
          animate={{ y: [0, -4, 0] }}
          transition={{ repeat: Infinity, duration: 1.2, ease: 'easeInOut' }}
        >
          Start
        </motion.span>
      )}

      <span
        className={`relative flex h-16 w-16 items-center justify-center rounded-full border-2 transition ${
          selected ? 'ring-4 ring-emerald-200 ring-offset-2 ring-offset-transparent' : ''
        } ${faceCls}`}
      >
        {status === 'active' && (
          <motion.span
            className="pointer-events-none absolute inset-0 rounded-full border-2 border-emerald-400"
            animate={{ scale: [1, 1.4], opacity: [0.6, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeOut' }}
          />
        )}
        <Icon className="h-7 w-7" />
        {status === 'completed' && (
          <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-yellow-400 text-white border border-yellow-600 shadow-sm">
            <BadgeCheck className="h-3 w-3" />
          </span>
        )}
      </span>

      <span className="max-w-[144px] leading-tight text-center line-clamp-2 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-semibold text-slate-700 shadow-sm border border-stone-200/70">
        {title}
      </span>
    </motion.button>
  );
};
