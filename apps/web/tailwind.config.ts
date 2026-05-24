import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        movex: {
          ink: "#121826",
          mint: "#00B894",
          coral: "#FF6B5F",
          amber: "#F6C85F",
          sky: "#3AAED8"
        }
      },
      boxShadow: {
        panel: "0 18px 50px rgba(18, 24, 38, 0.10)"
      }
    }
  },
  plugins: []
};

export default config;

