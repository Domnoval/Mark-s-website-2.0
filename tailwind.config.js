/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: "#08080d",
          50: "#1a1a24",
          100: "#14141c",
        },
        gold: {
          DEFAULT: "#c8a96a",
          light: "#e8cd8f",
          dark: "#9a7f48",
        },
        cosmic: {
          DEFAULT: "#6d28d9",
          light: "#8b5cf6",
          dark: "#4c1d95",
        },
        cream: "#f4f1ea",
      },
      fontFamily: {
        display: ['"Fraunces"', "Georgia", "serif"],
        sans: ['"Inter"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
