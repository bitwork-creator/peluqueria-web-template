/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        white:    '#FEFCF8',
        parchment:'#F5F0E6',
        'sage-pale': '#EBF1E6',
        'sage-light': '#C8D9BE',
        sage:     '#8A9E7F',
        mist:     '#B8C4B0',
        'earth-light': '#A0856E',
        earth:    '#6B5544',
        ink:      '#2A2118',
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans:  ['Jost', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
