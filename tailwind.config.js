/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        aura: {
          cream: '#f7f0e7',
          ivory: '#fffaf3',
          ink: '#211d1b',
          rose: '#d8a8a2',
          blush: '#f0d8d2',
          gold: '#bfa46f',
          taupe: '#8f7b6e'
        }
      },
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        body: ['var(--font-body)', 'sans-serif']
      },
      boxShadow: {
        aura: '0 24px 80px rgba(63, 44, 35, 0.14)',
        soft: '0 18px 45px rgba(33, 29, 27, 0.08)'
      }
    }
  },
  plugins: []
};
