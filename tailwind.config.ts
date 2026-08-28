import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: "#FAF7F2",
        foreground: "#1C1917",
        beige: {
          50: "#FCFAF7",
          100: "#FAF7F2",
          200: "#F4EFE6",
          300: "#EAE2D3",
          400: "#DDD2BF",
          500: "#C9BAA2",
          600: "#A8977E",
          700: "#877660",
          800: "#695C4B",
          900: "#4F4539",
        },
        surface: {
          DEFAULT: "#FFFFFF",
          hover: "#F7F3EB",
          muted: "#F4EFE6",
          card: "rgba(255, 255, 255, 0.85)",
          warm: "#EDE6D8",
        },
        border: {
          subtle: "rgba(28, 25, 23, 0.08)",
          hover: "rgba(28, 25, 23, 0.18)",
          glow: "rgba(195, 228, 29, 0.3)",
        },
        accent: {
          lime: "#C3E41D",
          emerald: "#059669",
          amber: "#D97706",
          stone: "#78716C",
          charcoal: "#1C1917",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "Inter", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "Fira Code", "monospace"],
        serif: ["Georgia", "Cambria", "serif"],
      },
      animation: {
        "pulse-subtle": "pulseSubtle 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "fade-in": "fadeIn 0.6s ease-out forwards",
        "slide-up": "slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 2.5s infinite linear",
      },
      keyframes: {
        pulseSubtle: {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.85", transform: "scale(1.02)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      backgroundImage: {
        "grid-pattern": "radial-gradient(circle, rgba(255, 255, 255, 0.08) 1px, transparent 1px)",
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};

export default config;
