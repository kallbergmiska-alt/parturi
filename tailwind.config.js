/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: '#0B0B0B',
        'dark-secondary': '#141414',
        'dark-card': '#191919',
        cream: '#F5F1EA',
        'cream-muted': '#A7A39D',
        gold: '#C8A96B',
      },
      fontFamily: {
        serif: ['"DM Serif Display"', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
