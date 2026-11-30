/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./sinhala/index.html",
    "./sinhala/src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: { sinhala: ['"Noto Sans Sinhala"', 'Poppins', 'sans-serif'] },
      colors: { brand: { 500: '#7c3aed', 600: '#6d28d9' }, gold: '#fbbf24' },
      keyframes: {
        blob: { '0%,100%': { transform: 'translate(0,0) scale(1)' }, '50%': { transform: 'translate(40px,-50px) scale(1.15)' } },
        float: { '0%,100%': { transform: 'translateY(0) rotate(0)' }, '50%': { transform: 'translateY(-30px) rotate(8deg)' } },
        shine: { to: { backgroundPosition: '200% center' } },
      },
      animation: { blob: 'blob 9s ease-in-out infinite', float: 'float 6s ease-in-out infinite', shine: 'shine 4s linear infinite' },
    },
  },
  plugins: [],
}
