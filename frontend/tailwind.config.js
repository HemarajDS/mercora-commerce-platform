/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0f172a',
        cloud: '#f7f5ef',
        clay: '#c76a3a',
        pine: '#21493d',
        sand: '#e8d9bd',
        gold: '#c8a34d',
      },
      boxShadow: {
        soft: '0 20px 50px rgba(15, 23, 42, 0.10)',
      },
      backgroundImage: {
        'hero-grid':
          'linear-gradient(rgba(15,23,42,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.06) 1px, transparent 1px)',
      },
      fontFamily: {
        display: ['Georgia', 'Cambria', 'Times New Roman', 'serif'],
        body: ['Segoe UI', 'Tahoma', 'Geneva', 'Verdana', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
