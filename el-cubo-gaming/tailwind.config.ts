import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cube: {
          bg: '#050508',
          panel: '#0b0b14',
          panel2: '#10101c',
          border: '#20203a',
          blue: '#3b82ff',
          blueLight: '#6ea8ff',
          purple: '#8b5cf6',
          violet: '#a855f7',
          pink: '#ec4899',
          gold: '#f5c542',
        },
      },
      fontFamily: {
        display: ['var(--font-orbitron)', 'sans-serif'],
        sans: ['var(--font-inter)', 'sans-serif'],
      },
      boxShadow: {
        neon: '0 0 5px theme(colors.cube.blue), 0 0 20px theme(colors.cube.blue / 45%)',
        'neon-purple': '0 0 5px theme(colors.cube.purple), 0 0 20px theme(colors.cube.purple / 45%)',
        'neon-pink': '0 0 5px theme(colors.cube.pink), 0 0 20px theme(colors.cube.pink / 45%)',
      },
      backgroundImage: {
        'grid-glow':
          'linear-gradient(to right, rgba(59,130,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(59,130,255,0.08) 1px, transparent 1px)',
        'radial-fade': 'radial-gradient(circle at 50% 0%, rgba(139,92,246,0.25), transparent 60%)',
      },
      backgroundSize: {
        grid: '48px 48px',
      },
      animation: {
        'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
        float: 'float 6s ease-in-out infinite',
        'gradient-x': 'gradient-x 6s ease infinite',
        marquee: 'marquee 30s linear infinite',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.55' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        'gradient-x': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
