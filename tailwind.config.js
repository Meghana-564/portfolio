/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
        sora: ['Sora', 'sans-serif'],
      },
      colors: {
        background: 'var(--bg-color)',
        foreground: 'var(--text-color)',
        primary: 'var(--primary)',
        secondary: 'var(--secondary)',
        accent: '#fdfbfb',
        darkCard: 'var(--dark-card)',
        borderColor: 'var(--border-color)',
      },
      animation: {
        'blob': 'blob 10s infinite alternate',
        'pulse-glow': 'pulse-glow 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'grid-scroll': 'grid 20s linear infinite',
      },
      keyframes: {
        blob: {
          '0%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
          '100%': { transform: 'translate(0px, 0px) scale(1)' },
        }
      }
    },
  },
  plugins: [],
}
