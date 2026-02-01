/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Open Sans', 'sans-serif'],
        poppins: ['Poppins', 'sans-serif'],
        amiri: ['Amiri', 'serif'],
      },
      colors: {
        'fahm-bg': '#001F15', // Deep Midnight Green
        'fahm-primary': '#00D2A0', // Neon Mint (Logo Match)
        'fahm-secondary': '#C0A062', // Matte Gold (Sovereignty)
        'fahm-text-main': '#F0FDF4', // Ice White
        'fahm-accent': '#00D2A0', // Alias for primary accent
        'fahm-dark-card': 'rgba(0, 31, 21, 0.7)', // Deep Green Glass
        'fahm-dark-header': 'rgba(0, 31, 21, 0.95)',
        'fahm-gold-dim': 'rgba(192, 160, 98, 0.2)',
      },
      boxShadow: {
        'header-glow': '0 2px 20px rgba(0, 210, 160, 0.1)',
        'hero-glow': '0 0 40px rgba(0, 210, 160, 0.15)',
        'card-glow': '0 4px 20px rgba(0, 0, 0, 0.4)',
        'card-hover-glow': '0 0 20px rgba(0, 210, 160, 0.3)',
        'gold-glow': '0 0 15px rgba(192, 160, 98, 0.3)',
      },
      height: {
        'nav': '70px',
      },
      backgroundImage: {
        'grid-pattern': "linear-gradient(to right, #052e22 1px, transparent 1px), linear-gradient(to bottom, #052e22 1px, transparent 1px)",
      }
    }
  },
  plugins: [],
}
