/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'shanti-black': '#000000',
        'shanti-red': '#D71220',
        'shanti-red-dark': '#A70914',
        'shanti-dark-red': '#1a0505',
        'shanti-gray': '#9E9E9E',
        'shanti-card': '#111111',
      },
      fontFamily: {
        'climate': ['"Climate Crisis"', 'cursive'],
        'montserrat': ['Montserrat', 'sans-serif'],
        'heading': ['Impact', 'Haettenschweiler', 'Arial Narrow Bold', 'sans-serif'],
        'body': ['Inter', 'Roboto', 'sans-serif'],
      },
      animation: {
        'scroll-left': 'scrollLeft 35s linear infinite',
        'scroll-right': 'scrollRight 35s linear infinite',
      },
      keyframes: {
        scrollLeft: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        scrollRight: {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
}