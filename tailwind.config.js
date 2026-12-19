/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#14213D",
        brand: { DEFAULT: "#0F6E6E", dark: "#0B4F4F", tint: "#E6F2F2", pale: "#CFEDED" },
        surface: "#F7F8FA",
        line: "#E2E8F0",
        muted: "#4A5568",
        note: { bg: "#FFF4D6", text: "#7A4B00" },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-space)", "var(--font-inter)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
