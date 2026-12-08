/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: { leaf: "#26795c", ink: "#1d2924" },
      fontFamily: {
        sans: ["DM Sans", "Trebuchet MS", "sans-serif"],
        display: ["DM Serif Display", "Georgia", "serif"]
      }
    }
  },
  plugins: []
};