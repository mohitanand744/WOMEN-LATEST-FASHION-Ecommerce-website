/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        body: ['"Cormorant Garamond"', 'serif'],
      },
      colors: {
        dark: {
          900: '#050505',
          800: '#0f0f0f',
          700: '#1a1a1a',
        },
        gold: {
          400: '#d4af37',
          500: '#b5952f',
        }
      }
    },
  },
  plugins: [],
}
