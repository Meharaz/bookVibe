/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'playfair' : [ "Playfair Display", "serif"]
      },
      colors: {
        "pBg" : '#23BE0A'
      }
    },
  },
  plugins: [require("daisyui")],
}