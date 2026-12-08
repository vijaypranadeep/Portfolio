import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#0D0D0D',
        void: '#080808',
        charcoal: '#151515',
        graphite: '#262626',
        signal: '#FF6838',
        ivory: '#FFFFFF',
        ash: '#A1A1A1',
      },
      fontFamily: {
        display: ['"Malinton"', 'system-ui', '-apple-system', 'sans-serif'],
        editorial: ['"Apple Garamond"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.04em',
        editorial: '-0.025em',
        widest: '0.2em',
      },
      transitionTimingFunction: {
        cinema: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
