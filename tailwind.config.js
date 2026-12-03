/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: "#050505",
          surface: "#0a0a0a",
          gold: "#d4a373",
          goldLight: "#e6c9a5",
        },
      },
      fontFamily: {
        display: ["Outfit", "sans-serif"],
        sans: ['"Clarity City"', "system-ui", "-apple-system", "sans-serif"],
      },
      transformOrigin: {
        center: "center",
      },
    },
  },
  plugins: [],
};
