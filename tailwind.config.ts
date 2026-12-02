import type { Config } from 'tailwindcss';

/**
 * Tokens oficiales Grow Lab (Manual de Marca v2.2).
 * 4 principales: morado, lavanda, naranja, mantequilla · 2 complementarios: crema, naranja cálido.
 * No agregar colores fuera de la paleta (el manual prohíbe morado neón, rosa, verde, azul).
 */
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        purple: { DEFAULT: '#23003F', 950: '#1A002F', 900: '#23003F', 800: '#2C0550', 700: '#3A0D63', 600: '#5A1A86' },
        lavender: '#BCACCE',
        orange: '#F94500',
        butter: '#FFE7A0',
        cream: '#FFEED9',
        warm: '#FF9D21',
        /* Alias que usan componentes externos (ej. orbital-image-wheel). Mapeados a la paleta oficial. */
        brand: { DEFAULT: '#F94500', light: '#FF9D21', lighter: '#FFE7A0', secondary: '#BCACCE' },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['"DM Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        hand: ['Caveat', 'cursive'],
        mono: ['"Space Mono"', 'ui-monospace', 'monospace'],
      },
      borderRadius: { brand: '22px' },
      maxWidth: { page: '1200px' },
      /* Equivalentes de Tailwind 4 que usan componentes externos (pocket-assistant-cards) */
      boxShadow: { xs: '0 1px 2px 0 rgba(35,0,63,.08)' },
      backdropBlur: { xs: '2px' },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        spin_slow: { to: { transform: 'rotate(360deg)' } },
        marquee: { to: { transform: 'translateX(-50%)' } },
        pulse_dot: { '0%,100%': { opacity: '0.35' }, '50%': { opacity: '1' } },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'spin-slow': 'spin_slow 40s linear infinite',
        marquee: 'marquee 40s linear infinite',
        'pulse-dot': 'pulse_dot 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
export default config;
