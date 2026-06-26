import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#18201f",
        moss: "#53685f",
        sage: "#9bb7a6",
        clay: "#c97f5b",
        mist: "#edf4f0",
        paper: "#fbfaf7"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"]
      },
      boxShadow: {
        soft: "0 18px 60px rgba(24, 32, 31, 0.10)"
      }
    }
  },
  plugins: []
};

export default config;
