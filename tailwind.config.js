/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#F6F4EF',
        paper: '#FFFDF7',
        ink: '#1E293B',
        muted: '#64748B',
        navy: {
          950: '#0E172A',
          900: '#16223B',
          850: '#1A2846',
          800: '#1E2E4D',
          700: '#2A3F66',
        },
        emerald: {
          DEFAULT: '#22C55E',
          light: '#4ADE80',
          dark: '#16A34A',
          soft: '#ECFDF5',
        },
        gold: {
          DEFAULT: '#F59E0B',
          light: '#FCD34D',
          dark: '#D97706',
          soft: '#FFFBEB',
        },
        teal: {
          DEFAULT: '#0EA5E9',
          light: '#38BDF8',
          dark: '#0284C7',
          soft: '#F0F9FF',
        },
        coral: {
          DEFAULT: '#EF4444',
          light: '#FCA5A5',
          dark: '#DC2626',
          soft: '#FEF2F2',
        },
      },
      fontFamily: {
        display: ['"Fredoka"', 'system-ui', 'sans-serif'],
        sans: ['"Nunito"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        card: '0 2px 6px rgba(15, 23, 42, 0.05), 0 12px 28px -8px rgba(15, 23, 42, 0.10)',
        'card-sm': '0 1px 3px rgba(15, 23, 42, 0.06), 0 6px 16px -4px rgba(15, 23, 42, 0.08)',
        dock: '0 8px 30px rgba(15, 23, 42, 0.12)',
        'btn-3d': '0 6px 14px rgba(15, 23, 42, 0.10)',
        'glow-gold': '0 0 24px rgba(245, 158, 11, 0.2)',
        'glow-teal': '0 0 24px rgba(14, 165, 233, 0.2)',
        'glow-coral': '0 0 24px rgba(239, 68, 68, 0.2)',
        'glow-emerald': '0 0 26px rgba(34, 197, 94, 0.2)',
        tactile: '0 4px 0 rgba(0, 0, 0, 0.15)',
      },
      keyframes: {
        shimmer: {
          '0%': { transform: 'translateX(-120%) skewX(-18deg)' },
          '100%': { transform: 'translateX(220%) skewX(-18deg)' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.85)', opacity: '0.85' },
          '100%': { transform: 'scale(1.75)', opacity: '0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '20%': { transform: 'translateX(-5px) rotate(-0.5deg)' },
          '40%': { transform: 'translateX(5px) rotate(0.5deg)' },
          '60%': { transform: 'translateX(-4px)' },
          '80%': { transform: 'translateX(4px)' },
        },
      },
      animation: {
        shimmer: 'shimmer 3.2s ease-in-out infinite',
        'pulse-ring': 'pulse-ring 1.6s ease-out infinite',
        float: 'float 3.6s ease-in-out infinite',
        shake: 'shake 0.38s cubic-bezier(.36,.07,.19,.97) both',
      },
    },
  },
  plugins: [],
};
