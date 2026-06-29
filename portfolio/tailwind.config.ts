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
        background: "#050816",
        surface: "#0a0f24",
        primary: {
          DEFAULT: "#00E5FF",
          glow: "#00E5FF",
        },
        secondary: {
          DEFAULT: "#7B61FF",
          glow: "#7B61FF",
        },
        accent: {
          DEFAULT: "#00FFA3",
          glow: "#00FFA3",
        },
      },
      fontFamily: {
        sans: ["var(--font-sora)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
        display: ["var(--font-syne)", "var(--font-sora)", "sans-serif"],
      },
      backgroundImage: {
        "grid-glow":
          "linear-gradient(to right, rgba(0,229,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,229,255,0.06) 1px, transparent 1px)",
        "radial-fade":
          "radial-gradient(circle at center, rgba(123,97,255,0.18), transparent 70%)",
      },
      boxShadow: {
        glass: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
        "glow-primary": "0 0 30px rgba(0,229,255,0.35)",
        "glow-secondary": "0 0 30px rgba(123,97,255,0.35)",
        "glow-accent": "0 0 30px rgba(0,255,163,0.35)",
        neumorph:
          "8px 8px 24px rgba(0,0,0,0.5), -8px -8px 24px rgba(255,255,255,0.03)",
        "neumorph-inset":
          "inset 6px 6px 16px rgba(0,0,0,0.55), inset -6px -6px 16px rgba(255,255,255,0.03)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-18px)" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0px) translateX(0px)" },
          "50%": { transform: "translateY(-30px) translateX(12px)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.4", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.05)" },
        },
        "gradient-shift": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        "spin-slow": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
        "border-beam": {
          "100%": { "offset-distance": "100%" },
        },
        wave: {
          "0%": { transform: "translateX(0) translateZ(0) scaleY(1)" },
          "50%": { transform: "translateX(-25%) translateZ(0) scaleY(0.55)" },
          "100%": { transform: "translateX(-50%) translateZ(0) scaleY(1)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float-slow 9s ease-in-out infinite",
        "pulse-glow": "pulse-glow 4s ease-in-out infinite",
        "gradient-shift": "gradient-shift 8s ease infinite",
        "spin-slow": "spin-slow 22s linear infinite",
        marquee: "marquee 40s linear infinite",
        shimmer: "shimmer 2.5s infinite",
        wave: "wave 7s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
