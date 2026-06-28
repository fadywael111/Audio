/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkBg: '#1a1a1a',
        darkPanel: '#242424',
        darkBorder: '#2f2f2f',
        accentIndigo: '#6366f1',
      }
    },
  },
  plugins: [],
}

