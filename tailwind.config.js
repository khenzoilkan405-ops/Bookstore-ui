/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f2f7f5",
          100: "#dcece5",
          200: "#b7d9cb",
          300: "#8bc0ac",
          400: "#5fa387",
          500: "#3f866c",
          600: "#2f6a56",
          700: "#275546",
          800: "#22453a",
          900: "#1c3931",
        },
      },
      fontFamily: {
        display: ["'Fraunces'", "serif"],
        body: ["'Inter'", "sans-serif"],
      },
    },
  },
  plugins: [],
};
