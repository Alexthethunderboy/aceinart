import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./components/**/*.tsx", "./app/**/*.tsx"],
  theme: {
    extend: {
      colors: {
        black: "#0B0B0D",
        acid: "#FFE600",
        violet: "#8C82FF",
        page: "#E6E2CB",
        pen: "#2A1668",
      },
      fontFamily: {
        sans: ["var(--font-body)", "Arial", "sans-serif"],
      },
    },
  },
};

export default config;
