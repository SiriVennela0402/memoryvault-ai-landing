/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        vault: {
          ink: '#060711',
          panel: '#0d1020',
          line: 'rgba(170, 192, 255, 0.18)',
          cyan: '#79f2ff',
          violet: '#9b7cff',
          pink: '#ff77c8',
          mint: '#8dffcf',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 40px rgba(121, 242, 255, 0.18)',
        violet: '0 0 50px rgba(155, 124, 255, 0.28)',
      },
      backgroundImage: {
        radialNoise:
          'radial-gradient(circle at 20% 10%, rgba(121,242,255,.18), transparent 30%), radial-gradient(circle at 80% 0%, rgba(155,124,255,.2), transparent 32%), radial-gradient(circle at 50% 100%, rgba(255,119,200,.16), transparent 30%)',
      },
    },
  },
  plugins: [],
};
