/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#C9A84C',
        secondary: '#E8D5A3',
        accent: '#C9A84C',
        surface: '#0A0A0F',
        darkSurface: '#0A0A0F',
        'luxury-dark': '#0A0A0F',
        'luxury-gold': '#C9A84C',
        'luxury-cream': '#E8D5A3',
        success: '#2D7A4F',
      },
      boxShadow: {
        glow: '0 0 30px rgba(201,168,76,0.25)',
        'gold-glow': '0 0 20px rgba(201,168,76,0.4)',
        'gold-glow-lg': '0 0 40px rgba(201,168,76,0.3)',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        body: ['"Jost"', 'sans-serif'],
        heading: ['"Cormorant Garamond"', 'serif'],
        arabic: ['"Noto Naskh Arabic"', 'serif'],
        arabicDisplay: ['"Amiri"', 'serif'],
      },
      animation: {
        'pulse-gold': 'pulse-gold 2s ease-in-out infinite',
        'shimmer': 'shimmer 3s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float-slow 8s ease-in-out infinite',
        'float-slower': 'float-slower 10s ease-in-out infinite',
        'bottle-float': 'bottleFloatAdvanced 12s ease-in-out infinite',
        'scroll-bounce': 'scrollBounce 2s ease-in-out infinite',
      },
      backgroundImage: {
        'gold-radial': 'radial-gradient(ellipse at center top, rgba(201,168,76,0.15) 0%, rgba(10,10,15,0) 60%)',
      },
      backgroundSize: {
        '300': '300%',
      },
    },
  },
  plugins: [],
};