/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#F7941D",
          dark: "#E8830A",
          light: "#FDB94E",
        },
        ink: "#241C10",
        surface: "#F5F5F5",
      },
      fontFamily: {
        sans: ["Nunito", "system-ui", "sans-serif"],
      },
      borderRadius: {
        card: "10px",
      },
      maxWidth: {
        container: "1440px",
      },
    },
  },
  plugins: [],
}

