import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        base: 'var(--bg-base)',
        surface: 'var(--bg-surface)',
        'surface-elevated': 'var(--bg-surface-elevated)',
        ink: 'var(--text-primary)',
        ash: 'var(--text-secondary)',
        ember: {
          DEFAULT: '#F2660A',
          flame: '#FF8A1E',
          gold: '#FACC15',
          glow: '#7C2D12',
        },
        border: 'var(--border-color)',
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        ember: '0 0 32px -6px rgba(242, 102, 10, 0.45)',
        'ember-lg': '0 12px 48px -8px rgba(242, 102, 10, 0.35)',
        card: '0 20px 50px -15px rgba(0, 0, 0, 0.55)',
      },
      backgroundImage: {
        'ember-gradient': 'linear-gradient(135deg, #F2660A 0%, #FF8A1E 55%, #FACC15 100%)',
        'ember-radial': 'radial-gradient(circle at center, rgba(242,102,10,0.22) 0%, rgba(124,45,18,0.08) 45%, transparent 70%)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        marquee: 'marquee 32s linear infinite',
      },
    },
  },
  plugins: [],
};

export default config;
