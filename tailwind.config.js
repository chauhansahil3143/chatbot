/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
      colors: {
        brand: {
          50:  "#f0f4ff",
          100: "#dce8ff",
          200: "#b9d0ff",
          300: "#8db0ff",
          400: "#5e86ff",
          500: "#3b5bff",
          600: "#2a3fdb",
          700: "#2031b0",
          800: "#1a278e",
          900: "#151f70",
        },
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
      boxShadow: {
        glass: "0 8px 32px 0 rgba(31, 38, 135, 0.18)",
        bubble: "0 4px 24px 0 rgba(59, 91, 255, 0.25)",
      },
    },
  },
  plugins: [],
};
