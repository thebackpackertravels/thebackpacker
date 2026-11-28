import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: { 900: "#071A33", 800: "#0B2545", 700: "#123660", 600: "#1B4B82" },
        ocean: { 100: "#E0F7FF", 400: "#33D3FF", 500: "#00C8FF", 600: "#00A9DB" },
        forest: { 100: "#E8F4EC", 500: "#3E8E5A", 600: "#2F7447" },
        gold: { 400: "#F2BE5C", 500: "#E8A93B", 600: "#C98A1E" },
        mist: "#F4F8FC",
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', "system-ui", "sans-serif"],
        sans: ["Figtree", "system-ui", "sans-serif"],
        script: ["Caveat", "cursive"],
      },
      boxShadow: {
        card: "0 10px 30px -12px rgba(11, 37, 69, 0.28)",
        lift: "0 24px 48px -16px rgba(11, 37, 69, 0.42)",
      },
    },
  },
  plugins: [],
};
export default config;
