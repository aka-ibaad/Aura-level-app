/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        aura: {
          dark: '#0a0a0a',
          darker: '#000000',
          light: '#ffffff',
          primary: '#8b5cf6', // Neon Purple
          primaryLight: '#a78bfa',
          secondary: '#3b82f6', // Neon Blue
          accent: '#c084fc',
          card: 'rgba(255, 255, 255, 0.05)',
          border: 'rgba(255, 255, 255, 0.1)'
        }
      }
    },
  },
  plugins: [],
}
