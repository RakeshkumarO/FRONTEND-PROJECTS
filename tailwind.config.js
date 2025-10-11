/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: '#030014',
        primary: '#3b82f6',
        secondary: '#8b5cf6',
        light: '#f8fafc',
        dark: '#0f172a',
        'blur-pink': '#ec4899',
        'blur-red': '#ef4444',
        'blur-green': '#22c55e',
      },
      animation: {
        'shine': 'shine 2s linear infinite'
      },
      keyframes: {
        'shine': {
          'from': { backgroundPosition: '200% 0' },
          'to': { backgroundPosition: '-200% 0' }
        }
      }
    }
  },
  plugins: [],
};
