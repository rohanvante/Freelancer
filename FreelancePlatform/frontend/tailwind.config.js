/** @type {import('tailwindcss').Config} */
import plugin from '@tailwindcss/container-queries'; // Import the plugin

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // This line tells Tailwind to scan all JS, TS, JSX, TSX files in src/
  ],
  theme: {
    extend: {
      fontFamily: {
        // Define the fonts used in your HTML
        'spline-sans': ['Spline Sans', 'sans-serif'],
        'noto-sans': ['Noto Sans', 'sans-serif'],
        // Keep Inter if you plan to use it elsewhere
        inter: ['Inter', 'sans-serif'],
      },
      // Define custom colors from your HTML for consistency
      colors: {
        'dark-bg': '#111518',
        'dark-border': '#3b4854',
        'dark-card': '#1b2127',
        'text-secondary': '#9cabba',
        'primary-blue': '#0b80ee',
      }
    },
  },
  plugins: [plugin], // Add the container-queries plugin here
}