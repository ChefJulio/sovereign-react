/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Customize these to match your brand.
        // These purple-tinted grays provide a rich dark theme.
        brand: {
          50:  '#f4f3f7',
          100: '#e6e3ed',
          200: '#ccc7d8',
          300: '#a29bb7',
          400: '#8b83a7',
          500: '#4f4868',
          600: '#352f4a',
          700: '#272337',
          800: '#1c1929',
          900: '#13111d',
          950: '#0c0a12',
        },
        accent: {
          50:  '#fffdf2',
          100: '#fff9d6',
          200: '#fff1a8',
          300: '#ffe66f',
          400: '#ffd940',
          500: '#FFC62F',
          600: '#dba10e',
          700: '#b37c0c',
          800: '#916112',
          900: '#784f14',
          950: '#452b07',
        },
      },
    },
  },
  plugins: [],
}
