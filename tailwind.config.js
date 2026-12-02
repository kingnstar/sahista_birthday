/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: { extend: { colors: { blush: '#f8e9e8', rose: '#bd7184', wine: '#633747', cream: '#fffaf3', gold: '#c9a66b' }, fontFamily: { display: ['Playfair Display', 'serif'], script: ['Dancing Script', 'cursive'], sans: ['Inter', 'sans-serif'] }, boxShadow: { romantic: '0 18px 55px rgba(108, 57, 75, .13)' } } },
  plugins: []
};
