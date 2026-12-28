/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        lorven: {
          50: '#ecfdf3',
          100: '#d1fae5',
          200: '#a7f3d0',
          300: '#6ee7b7',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#0b7a37',
          800: '#065f2a',
          900: '#04391a',
          950: '#021a0c',
        },
      },
      boxShadow: {
        card: '0 8px 30px rgba(4, 57, 26, 0.06)',
        'card-hover': '0 16px 40px rgba(22, 163, 74, 0.14)',
        glow: '0 0 40px rgba(74, 222, 128, 0.28)',
      },
    },
  },
  plugins: [],
};
