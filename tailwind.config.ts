import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./context/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: {
          DEFAULT: "var(--color-canvas)",
          muted: "var(--color-canvas-muted)",
        },
        ink: {
          DEFAULT: "var(--color-ink)",
          muted: "var(--color-ink-muted)",
        },
        accent: {
          DEFAULT: "#6C63FF",
          glow: "#8B84FF",
        },
        teal: {
          highlight: "#00D9C0",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(to right, rgba(108,99,255,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(108,99,255,0.07) 1px, transparent 1px)",
      },
      boxShadow: {
        glow: "0 0 40px rgba(108, 99, 255, 0.25)",
        "glow-sm": "0 0 20px rgba(108, 99, 255, 0.2)",
        card: "0 4px 24px rgba(0, 0, 0, 0.35)",
      },
      animation: {
        "grid-shift": "grid-shift 22s linear infinite",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        "grid-shift": {
          "0%": { backgroundPosition: "0 0, 0 0" },
          "100%": { backgroundPosition: "48px 48px, 48px 48px" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
