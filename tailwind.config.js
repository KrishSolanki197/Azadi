/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: '#F3EBDD',
        paper: '#E8DDC9',
        charcoal: '#121212',
        nearBlack: '#0B0B0A',
        archivalBrown: '#5A4636',
        mutedRed: '#8B2E2E',
        saffron: '#E98A2C',
        indiaGreen: '#2E5B43',
        mutedGold: '#B89A60',
      },
      fontFamily: {
        sans: ['Inter', 'Manrope', 'sans-serif'],
        serif: ['Cormorant Garamond', 'Playfair Display', 'serif'],
        script: ['Caveat', 'cursive'],
      },
      letterSpacing: {
        widest: '.12em',
      },
    },
  },
  plugins: [],
}
