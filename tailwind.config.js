/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        graphite: {
          950: '#0d1117',
          900: '#12161f',
          800: '#1a1f2e',
          700: '#232a3b',
        },
        accent: {
          DEFAULT: '#f97316',
          soft: '#fb923c',
          deep: '#ea580c',
        },
        ice: {
          DEFAULT: '#38bdf8',
          soft: '#7dd3fc',
          deep: '#0ea5e9',
        },
      },
      fontFamily: {
        heading: ['Oswald', 'Arial Narrow', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'page-gradient': 'linear-gradient(180deg, #0d1117 0%, #12161f 50%, #1a1f2e 100%)',
      },
    },
  },
  plugins: [],
};
