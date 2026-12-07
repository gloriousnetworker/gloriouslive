import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#365cf5",
          hover: "#2b4cdd",
          dark: "#2740a8",
          tint: "#e5ebff",
          mist: "#f2f5ff",
        },
        deep: { DEFAULT: "#0b1733", 2: "#13254d" },
        night: "#070e20",
        ink: "#101b35",
        body: "#40506f",
        muted: "#6b7894",
        line: "#dce3f0",
        surface: "#edf2fb",
        paper: "#f7f9fd",
        sun: { DEFAULT: "#c9d7ff", 2: "#abc0ff" },
        gold: { DEFAULT: "#6a8cff", tint: "#eef2ff" },
        dark: {
          DEFAULT: "#0b1733",
          100: "#13254d",
          200: "#070e20",
          300: "#101b35",
        },
        accent: {
          DEFAULT: "#365cf5",
          light: "#6f8fff",
          glow: "#c9d7ff",
        },
        cyan: {
          400: "#22d3ee",
          500: "#06b6d4",
        },
      },
      fontFamily: {
        sans: ["var(--font-main)", "system-ui", "sans-serif"],
        display: ["var(--font-main)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono-face)", "monospace"],
      },
      boxShadow: {
        card: "0 1px 2px rgb(11 23 51 / 0.04), 0 10px 30px -16px rgb(11 23 51 / 0.18)",
        float: "0 2px 4px rgb(11 23 51 / 0.04), 0 30px 60px -24px rgb(11 23 51 / 0.32)",
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out forwards",
        "slide-up": "slideUp 0.6s ease-out forwards",
        "pulse-glow": "pulseGlow 3s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
        grain: "grain 8s steps(10) infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(40px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "0.8" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-20px)" },
        },
        grain: {
          "0%, 100%": { transform: "translate(0, 0)" },
          "10%": { transform: "translate(-5%, -10%)" },
          "20%": { transform: "translate(-15%, 5%)" },
          "30%": { transform: "translate(7%, -25%)" },
          "40%": { transform: "translate(-5%, 25%)" },
          "50%": { transform: "translate(-15%, 10%)" },
          "60%": { transform: "translate(15%, 0%)" },
          "70%": { transform: "translate(0%, 15%)" },
          "80%": { transform: "translate(3%, 35%)" },
          "90%": { transform: "translate(-10%, 10%)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
