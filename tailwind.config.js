/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#1B4332',  
          light: '#E8F5E9',
          accent: '#2D6A4F'
        }
      }
    },
  },
  plugins: [],
}