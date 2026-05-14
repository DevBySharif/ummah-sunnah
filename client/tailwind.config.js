/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#1A1A2E',
        secondary: '#C9A84C',
        accent: '#E8D5A3',
        surface: '#F7F3EC',
        darkSurface: '#0F0F1A',
        success: '#2D7A4F',
      },
      boxShadow: {
        glow: '0 0 30px rgba(201,168,76,0.18)',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['"DM Sans"', 'sans-serif'],
        arabic: ['"Noto Naskh Arabic"', 'serif'],
        arabicDisplay: ['"Amiri"', 'serif'],
      },
    },
  },
  plugins: [],
};
