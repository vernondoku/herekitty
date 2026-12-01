/** @type {import('tailwindcss').Config} */
// Here Kitty brand tokens — sampled from the logo (orange cat, cyan HERE, orange KITTY, navy outline)
// and the current site's hot-pink / turquoise / cream palette.
module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        pink: { DEFAULT: "#E758B4", deep: "#B8338A", dark: "#A52B7A", soft: "#FFD3EC", tint: "#FFF0F8" },
        cyan: { DEFAULT: "#5AC8D7", dark: "#2E9FAF", soft: "#CFEFF3", tint: "#EEF9FB" },
        orange: { DEFAULT: "#FFA726", dark: "#E08A0B", soft: "#FFE3B8" },
        navy: { DEFAULT: "#0F3A52", deep: "#082638" },
        cream: "#FFF8E5",
        ink: { DEFAULT: "#1F2F3A", soft: "#4A5B66" },
      },
      fontFamily: {
        sans: ["Inter", "'Inter Fallback'", "system-ui", "sans-serif"],
        display: ["Poppins", "'Poppins Fallback'", "system-ui", "sans-serif"],
      },
      maxWidth: { wrap: "1200px" },
      boxShadow: {
        pop: "5px 5px 0 #0F3A52",
        popSm: "3px 3px 0 #0F3A52",
        card: "0 10px 30px rgba(15,58,82,.10)",
      },
      borderWidth: { 3: "3px" },
    },
  },
  plugins: [],
};
