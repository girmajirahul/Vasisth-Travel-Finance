/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: "#07285B", dark: "#051C42", light: "#0D3677" },
        brand: { orange: "#FF9700", gold: "#FFCE00" },
        surface: "#F5F7FA",
        ink: "#152238",
        muted: "#64748B",
      },
      fontFamily: {
        display: ['"Playfair Display"', "Georgia", "serif"],
        sans: ['"Inter"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 10px 30px -12px rgba(7,40,91,0.18)",
        lift: "0 22px 45px -18px rgba(7,40,91,0.35)",
      },
    },
  },
  plugins: [],
};
