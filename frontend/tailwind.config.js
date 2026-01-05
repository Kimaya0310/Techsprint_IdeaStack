/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#e6f2ff',
          100: '#b3d9ff',
          200: '#80bfff',
          300: '#4da6ff',
          400: '#1a8cff',
          500: '#0073e6',
          600: '#0059b3',
          700: '#004080',
          800: '#00264d',
          900: '#000d1a',
        },
        success: {
          50: '#e6f7e6',
          100: '#b3e6b3',
          200: '#80d480',
          300: '#4dc24d',
          400: '#1ab01a',
          500: '#009900',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

