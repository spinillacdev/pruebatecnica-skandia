/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#00C83C',
        'gray-secondary': '#E2E2E2',
      }
    },
  },
  plugins: [],
}
