import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#D4AF37",
        secondary: "#1A1B1F",
        accent: "#F5E6C8",
      },
      fontFamily: {
        heading: ["var(--font-heading)"],
        sans: ["var(--font-body)"],
      },
      animation: {
        marquee: "marquee 25s linear infinite",
        glow: "pulse-glow 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;