/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#C3B9FF',
        secondary: '#DC4C9C',
        dark: '#1E1A16',
        highlight: '#FFBD8E',
        success: '#8AE5AB',
        warning: '#',
        surface: '#27221E',
        muted: '#A8A09A',
      },
      boxShadow: {
        soft: '0 18px 55px rgba(0, 0, 0, 0.22)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
