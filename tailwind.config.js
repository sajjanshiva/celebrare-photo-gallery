/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        body: ['"DM Sans"', 'sans-serif'],
      },
      colors: {
        page:       '#FCE4EC',
        surface:    '#FFF0F4',
        'surface-2':'#FFE4EC',
        rose:       '#C2185B',
        'rose-light':'#F48FB1',
        'rose-dim': '#E091A8',
        'rose-bg':  '#FCE4EC',
        ink:        '#1A0008',
        body:       '#880E4F',
        muted:      '#AD5A78',
      },
      borderRadius: {
        card:  '12px',
        input: '8px',
        btn:   '8px',
        pill:  '50px',
        tag:   '6px',
      },
      keyframes: {
        slideUp: {
          '0%':   { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        spin: {
          to: { transform: 'rotate(360deg)' },
        },
        heartPop: {
          '0%':   { transform: 'scale(1)' },
          '40%':  { transform: 'scale(1.45)' },
          '100%': { transform: 'scale(1)' },
        },
      },
      animation: {
        'slide-up':  'slideUp 0.45s ease forwards',
        'heart-pop': 'heartPop 0.3s ease',
        'spin-slow': 'spin 0.9s linear infinite',
      },
      boxShadow: {
        card:        '0 2px 16px rgba(194, 24, 91, 0.08)',
        'card-hover':'0 12px 32px rgba(194, 24, 91, 0.18)',
        input:       '0 2px 16px rgba(194, 24, 91, 0.08)',
        badge:       '0 2px 8px rgba(194, 24, 91, 0.20)',
      },
    },
  },
  plugins: [],
}