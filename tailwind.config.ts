import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: "#0F172A",
          subtle: "#111827"
        },
        foreground: {
          DEFAULT: "#E2E8F0",
          muted: "#94A3B8"
        },
        primary: {
          DEFAULT: "#6366F1",
          100: "#EEF2FF",
          500: "#6366F1",
          foreground: "#E2E8F0"
        },
        secondary: {
          DEFAULT: "#22D3EE",
          foreground: "#0F172A"
        },
        warning: "#F97316",
        success: "#10B981",
        slate: {
          900: "#0F172A"
        }
      },
      fontFamily: {
        sans: ["var(--font-inter)"]
      },
      boxShadow: {
        neo: "0 16px 40px -24px rgba(99, 102, 241, 0.75)",
        glow: "0 0 0 1px rgba(148, 163, 184, 0.35), 0 20px 45px -20px rgba(15, 23, 42, 0.9)"
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(circle at top, rgba(99,102,241,0.12), transparent 55%)"
      },
      borderRadius: {
        xl: "1.25rem"
      }
    }
  },
  plugins: []
};

export default config;


