/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#051d21',
          50: '#f0f9fa',
          100: '#d9f2f4',
          200: '#b3e5e9',
          300: '#7dd3d8',
          400: '#67cbd3',
          500: '#41bec8',
          600: '#349ba3',
          700: '#27787e',
          800: '#1a5559',
          900: '#051d21',
        },
        accent: {
          DEFAULT: '#3ce3db',
          50: '#f0fefe',
          100: '#ccfcfa',
          200: '#99f9f5',
          300: '#66f6f0',
          400: '#3ce3db',
          500: '#2dc5be',
          600: '#239c96',
          700: '#1a726f',
          800: '#104948',
          900: '#072021',
        },
        success: {
          DEFAULT: '#b8fd86',
          50: '#f7fef0',
          100: '#ecfdd6',
          200: '#d9fbad',
          300: '#c6f984',
          400: '#b8fd86',
          500: '#9ee862',
          600: '#7eb849',
          700: '#5e8837',
          800: '#3e5824',
          900: '#1f2c12',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Poppins', 'system-ui', 'sans-serif'],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      }
    },
  },
  plugins: [],
};