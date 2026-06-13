/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        aura: {
          dark: '#0f172a',
          light: '#f8fafc',
          primary: '#3b82f6',
          secondary: '#8b5cf6',
          accent: '#10b981',
        }
      }
    },
  },
  plugins: [],
}
