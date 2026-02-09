import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "var(--color-ink)",
        canvas: "var(--color-canvas)",
        cocoa: "var(--color-cocoa)",
        gold: "var(--color-gold)",
        mist: "var(--color-mist)",
      },
      boxShadow: {
        soft: "0 12px 32px rgba(29, 24, 19, 0.12)",
        card: "0 24px 40px rgba(29, 24, 19, 0.16)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      fontFamily: {
        sans: ["Sora", "Avenir Next", "Segoe UI", "sans-serif"],
        serif: ["Cormorant Garamond", "Georgia", "serif"],
      },
      keyframes: {
        rise: {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        rise: "rise 650ms ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
