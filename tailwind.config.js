/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#121816',
        petrol: { DEFAULT: '#133F3C', 700: '#0E302E', 600: '#1A4E4A', 100: '#E4ECEA' },
        paper: '#FAF8F4',
        stone: { 50: '#F4F1EB', 100: '#ECE7DE', 200: '#DDD5C8' },
        muted: '#6A716E',
        line: 'rgba(18,24,22,0.10)',
        gold: '#B8975E',
      },
      fontFamily: {
        sans: ['"Geist Variable"', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      letterSpacing: { tightest: '-0.045em', tighter2: '-0.03em' },
      boxShadow: {
        card: '0 1px 2px rgba(18,24,22,.04), 0 8px 24px -12px rgba(18,24,22,.12)',
        float: '0 2px 6px rgba(18,24,22,.06), 0 24px 60px -24px rgba(18,24,22,.35)',
      },
      transitionTimingFunction: { premium: 'cubic-bezier(.22,1,.36,1)' },
    },
  },
  plugins: [],
};
