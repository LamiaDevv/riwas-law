/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        coal: {
          DEFAULT: '#12100C',
          soft: '#1B1812',
          muted: '#3A342A',
        },
        champagne: {
          DEFAULT: '#C9B37E',
          light: '#DCC99A',
          dark: '#A88F55',
        },
        ivory: {
          DEFAULT: '#F6F1E7',
          dark: '#EDE5D3',
        },
      },
      fontFamily: {
        heading: ['Amiri', 'serif'],
        body: ['Tajawal', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.35em',
      },
    },
  },
  plugins: [],
};
