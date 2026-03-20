import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#7C3AED",
        secondary: "#EC4899",
        "bg-deep": "#0F0A1A",
        surface: "#1A1128",
        "surface-light": "#251D35",
        "text-secondary": "#B8A9D4",
        "text-muted": "#7A6B94",
        glow: "#F9A8D4",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gradient-brand": "linear-gradient(135deg, #7C3AED, #EC4899)",
      },
      boxShadow: {
        "glow-pink": "0 0 24px rgba(249, 168, 212, 0.3)",
        "glow-violet": "0 0 24px rgba(124, 58, 237, 0.3)",
        "glass": "0 8px 32px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.05)",
        "3xl": "0 35px 60px -15px rgba(0, 0, 0, 0.45)",
      },
    },
  },
  plugins: [],
};

export default config;
