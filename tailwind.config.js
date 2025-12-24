/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        masonic: {
          blue: '#0B1F33',   /* Azul Real Profundo */
          red: '#8B1E1E',    /* Vermelho Cerimonial */
          white: '#FFFFFF',  /* Branco Ritual */
          gold: '#C9A44C',   /* Dourado Solene */
          green: '#1F3A2E',  /* Verde Enraizado */
        }
      },
      fontFamily: {
        heading: ['"Cormorant Garamond"', 'serif'],
        body: ['"Source Sans 3"', 'sans-serif'],
      }
    }
  },
  plugins: [],
}
