/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#009dff',
        'royal-sky': '#009dff',
        'background-light': '#f1f2f4',
        'background-dark': '#05070a',
      },
      fontFamily: {
        display: ['Manrope', 'sans-serif'],
        arabic: ['Noto Kufi Arabic', 'sans-serif'],
      },
      borderRadius: {
        DEFAULT: '0.5rem',
        lg: '1rem',
        xl: '1.5rem',
        '2xl': '2rem',
        '3xl': '2.5rem',
        full: '9999px',
      },
    },
  },
  plugins: [],
}
