/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1A3A2A',
          mid: '#243D2F',
        },
        accent: {
          DEFAULT: '#C9A84C',
          soft: 'rgba(201,168,76,0.13)',
        },
        surface: {
          light: '#F5F2EC',
          warm: '#EDE9E0',
          dark: '#111A14',
          deepest: '#0A1210',
        },
        txt: {
          dark: '#0F1A12',
          light: '#F5F2EC',
          muted: '#7A8A7D',
          gold: '#C9A84C',
        },
      },
      fontFamily: {
        display: ['"Clash Display"', 'sans-serif'],
        body: ['Satoshi', 'sans-serif'],
      },
      letterSpacing: {
        display: '-0.02em',
        title: '-0.01em',
        caps: '0.18em',
        badge: '0.2em',
        btn: '0.12em',
        nav: '0.1em',
      },
      fontSize: {
        'display': ['76px', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        'display-mobile': ['44px', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'h2': ['52px', { lineHeight: '1.1', letterSpacing: '-0.01em' }],
        'h2-mobile': ['32px', { lineHeight: '1.15', letterSpacing: '-0.01em' }],
        'h3-card': ['22px', { lineHeight: '1.3' }],
        'price': ['48px', { lineHeight: '1' }],
      },
      borderRadius: {
        editorial: '2px',
      },
      animation: {
        'bounce-down': 'bounceDown 1.8s ease-in-out infinite',
        'progress': 'progressBar 1.5s ease-in-out forwards',
        'spin-slow': 'spin 60s linear infinite',
      },
      keyframes: {
        bounceDown: {
          '0%, 100%': { transform: 'translateY(0)', opacity: '1' },
          '50%': { transform: 'translateY(8px)', opacity: '0.5' },
        },
        progressBar: {
          '0%': { width: '0%' },
          '100%': { width: '100%' },
        },
      },
    },
  },
  plugins: [],
}
