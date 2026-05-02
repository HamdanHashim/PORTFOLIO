import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#03060f",
          900: "#050a1f",
          800: "#081333",
          700: "#0c1d4d",
        },
        azure: {
          400: "#5aa9ff",
          500: "#2f7bff",
          600: "#1f5fe0",
        },
        glow: {
          DEFAULT: "#7cb8ff",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "ui-sans-serif", "system-ui"],
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui"],
      },
      animation: {
        "pulse-slow": "pulse 6s ease-in-out infinite",
        "float": "float 8s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
