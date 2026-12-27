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
        pine: "#24382f",
        rust: "#8a3f31",
        moss: "#53685f",
        sage: "#9bb7a6",
        clay: "#c97f5b",
        mist: "#edf4f0",
        paper: "#fbfaf7"
      },
      fontFamily: {
        sans: ["-apple-system", "BlinkMacSystemFont", "PingFang TC", "Noto Sans TC", "Noto Sans CJK TC", "Microsoft JhengHei", "sans-serif"],
        serif: ["Noto Serif TC", "Noto Serif CJK TC", "Songti TC", "serif"]
      },
      boxShadow: {
        soft: "0 18px 60px rgba(24, 32, 31, 0.10)"
      }
    }
  },
  plugins: []
};

export default config;
