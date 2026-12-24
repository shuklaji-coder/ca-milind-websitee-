/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#102A43',
          deep: '#0B1E30',
          soft: '#183A5A',
        },
        gold: {
          DEFAULT: '#C5A46D',
          muted: '#B39158',
          pale: '#DFC9A1',
        },
        pearl: {
          DEFAULT: '#FAFAF7',
          warm: '#F3F1EA',
        },
        charcoal: {
          DEFAULT: '#263746',
          muted: '#4A5B6A',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'Cambria', '"Times New Roman"', 'serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      letterSpacing: {
        editorial: '0.18em',
        widest2: '0.26em',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
