
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        brand: {
          red: {
            deep: '#8B0000',
            bright: '#FF2424',
          },
          blue: {
            deep: '#003355',
            dark: '#0A0E14',
            light: '#DDE4E8',
          },
          green: '#00C853',
          yellow: '#FFFF00',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(to right, #8B0000, #FF2424)',
      }
    },
  },
  plugins: [],
}
