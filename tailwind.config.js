/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0B2524',
        petrol: { DEFAULT: '#123E3C', 600: '#195250', 500: '#24706B', 300: '#7FB3A8' },
        sand: { DEFAULT: '#EDE6DA', 50: '#FAF7F2', 100: '#F4EFE6', 200: '#E4DACB', 300: '#D3C6B2' },
        mint: '#A9E0CB',
        gold: '#C8A46A',
        muted: '#5F6C68',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
      borderRadius: { '4xl': '2rem', '5xl': '2.75rem' },
      boxShadow: {
        soft: '0 1px 2px rgba(11,37,36,.04), 0 12px 32px -12px rgba(11,37,36,.18)',
        lift: '0 2px 4px rgba(11,37,36,.05), 0 30px 60px -20px rgba(11,37,36,.35)',
        glow: '0 0 0 1px rgba(169,224,203,.35), 0 20px 60px -10px rgba(36,112,107,.55)',
      },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        floaty: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        spinSlow: { to: { transform: 'rotate(360deg)' } },
        pulseRing: { '0%': { transform: 'scale(.9)', opacity: '.7' }, '100%': { transform: 'scale(1.6)', opacity: '0' } },
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
        floaty: 'floaty 6s ease-in-out infinite',
        spinSlow: 'spinSlow 60s linear infinite',
        pulseRing: 'pulseRing 2.4s cubic-bezier(.2,.6,.3,1) infinite',
      },
    },
  },
  plugins: [],
};
