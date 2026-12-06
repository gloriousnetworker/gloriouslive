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
          DEFAULT: "#039994",
          hover: "#028580",
          dark: "#056c69",
          tint: "#e3f2ef",
          mist: "#eef6f3",
        },
        deep: { DEFAULT: "#062e2d", 2: "#0a3d3b" },
        night: "#041f1e",
        ink: "#0b2b2a",
        body: "#3d4a49",
        muted: "#66706f",
        line: "#e3e1d8",
        surface: "#f1efe7",
        paper: "#f8f7f2",
        sun: { DEFAULT: "#ffe39a", 2: "#ffd56b" },
        gold: { DEFAULT: "#f4b43f", tint: "#fbf1da" },
        dark: {
          DEFAULT: "#062e2d",
          100: "#0a3d3b",
          200: "#041f1e",
          300: "#0b2b2a",
        },
        accent: {
          DEFAULT: "#039994",
          light: "#14bdb4",
          glow: "#ffe39a",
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
        card: "0 1px 2px rgb(6 46 45 / 0.04), 0 10px 30px -16px rgb(6 46 45 / 0.16)",
        float: "0 2px 4px rgb(6 46 45 / 0.04), 0 30px 60px -24px rgb(6 46 45 / 0.3)",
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
