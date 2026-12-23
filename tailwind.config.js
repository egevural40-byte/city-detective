/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#0E172A',
          900: '#16223B',
          850: '#1A2846',
          800: '#1E2E4D',
          700: '#2A3F66',
        },
        emerald: {
          DEFAULT: '#22C55E',
          dark: '#15803D',
          light: '#4ADE80',
        },
        gold: {
          DEFAULT: '#F59E0B',
          dark: '#B45309',
          light: '#FCD34D',
        },
        coral: {
          DEFAULT: '#EF4444',
          dark: '#B91C1C',
          light: '#FCA5A5',
        },
        teal: {
          DEFAULT: '#06B6D4',
          dark: '#0E7490',
          light: '#67E8F9',
        },
        parchment: '#F4F1EA',
      },
      fontFamily: {
        display: ['"Fredoka"', 'system-ui', 'sans-serif'],
        sans: ['"Nunito"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        glass: '0 8px 32px rgba(4, 9, 20, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.06)',
        'glow-gold': '0 0 24px rgba(245, 158, 11, 0.35)',
        'glow-teal': '0 0 24px rgba(6, 182, 212, 0.32)',
        'glow-coral': '0 0 24px rgba(239, 68, 68, 0.35)',
        'glow-emerald': '0 0 26px rgba(34, 197, 94, 0.4)',
        tactile: '0 10px 0 rgba(0, 0, 0, 0.35)',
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
