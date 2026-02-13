/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        deep: "#1a0b2e",
        "accent-pink": "#ff75c3",
        "accent-blue": "#7652ff",
        "accent-gold": "#ffd700",
        "card-bg": "rgba(255, 255, 255, 0.05)",
      },
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
        game: ['Cinzel', 'serif'],
      },
      boxShadow: {
        glow: "0 0 20px rgba(118, 82, 255, 0.5)",
        "glow-pink": "0 0 20px rgba(255, 117, 195, 0.5)",
      },
    },
  },
  plugins: [],
}
