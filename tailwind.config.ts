import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#171b1f",
        coal: "#23272b",
        navy: "#142337",
        steel: "#52606d",
        mist: "#f5f7f4",
        line: "#dfe4de",
        gold: "#bd7c2d",
        amber: "#f2b84f",
        growth: "#24735a",
        leaf: "#e8f3ed",
        risk: "#b33a32"
      },
      boxShadow: {
        soft: "0 18px 45px rgba(23, 27, 31, 0.12)",
        tight: "0 10px 24px rgba(23, 27, 31, 0.08)"
      },
      fontFamily: {
        sans: ["Arial", "Helvetica", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
