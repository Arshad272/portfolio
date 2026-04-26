import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-sora)", "var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "ui-monospace", "monospace"],
      },
      colors: {
        ink: {
          50: "#f6f7fb",
          100: "#eceef5",
          200: "#d6dae8",
          300: "#b3bad0",
          400: "#8993b3",
          500: "#646e92",
          600: "#4b5478",
          700: "#3a4262",
          800: "#252a44",
          900: "#13162b",
          950: "#08091a",
        },
        accent: {
          50: "#eef4ff",
          100: "#dbe6ff",
          200: "#bccfff",
          300: "#8eadff",
          400: "#5e83ff",
          500: "#3b5dff",
          600: "#2a3ff5",
          700: "#2230d6",
          800: "#1f2aab",
          900: "#1f2986",
        },
        violet: {
          glow: "#7c5cff",
        },
      },
      backgroundImage: {
        "grid-light":
          "linear-gradient(to right, rgba(15,23,42,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,0.06) 1px, transparent 1px)",
        "radial-fade":
          "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(120,119,198,0.25), transparent)",
      },
      boxShadow: {
        glass:
          "0 1px 0 0 rgba(255,255,255,0.6) inset, 0 10px 30px -10px rgba(31,41,99,0.18)",
        soft: "0 10px 40px -15px rgba(31,41,99,0.25)",
        glow: "0 0 0 1px rgba(94,131,255,0.25), 0 20px 50px -20px rgba(94,131,255,0.45)",
      },
      animation: {
        "blob": "blob 18s infinite ease-in-out",
        "blob-slow": "blob 24s infinite ease-in-out",
        "float": "float 8s ease-in-out infinite",
        "shimmer": "shimmer 3s linear infinite",
        "fade-up": "fade-up 0.8s ease-out both",
        "marquee": "marquee 35s linear infinite",
      },
      keyframes: {
        blob: {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "33%": { transform: "translate(40px, -50px) scale(1.1)" },
          "66%": { transform: "translate(-30px, 30px) scale(0.95)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
