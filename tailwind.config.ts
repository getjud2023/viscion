import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#3F48CB",
          50: "#edf0ff",
          100: "#dfe3ff",
          200: "#c4cbff",
          300: "#9ea8ff",
          400: "#6f7dff",
          500: "#3F48CB",
          600: "#343cb0",
          700: "#2b3292",
          800: "#252c74",
          900: "#202659",
        },
        ink: "#09111f",
        mist: "#f4f7fb",
        steel: "#91a0b8",
      },
      boxShadow: {
        soft: "0 12px 32px rgba(7, 13, 31, 0.08)",
        glow: "0 24px 80px rgba(63, 72, 203, 0.22)",
      },
      backgroundImage: {
        "grid-fade": "linear-gradient(rgba(145, 160, 184, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(145, 160, 184, 0.08) 1px, transparent 1px)",
        "hero-radial": "radial-gradient(circle at top, rgba(88, 101, 242, 0.24), transparent 30%), radial-gradient(circle at 80% 20%, rgba(76, 191, 255, 0.16), transparent 24%), linear-gradient(180deg, #060c1a 0%, #0c1430 52%, #0b1220 100%)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        display: ["var(--font-sora)", "sans-serif"],
      },
      maxWidth: {
        prose: "72ch",
      },
      animation: {
        float: "float 8s ease-in-out infinite",
        pulsegrid: "pulsegrid 12s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-16px)" },
        },
        pulsegrid: {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "0.8" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
