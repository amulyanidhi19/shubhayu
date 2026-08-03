import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Warm brand system — espresso/cognac base with a gold + copper glow
        ink: {
          DEFAULT: "#17100B", // deepest warm espresso
          800: "#1F160F",
          700: "#2C1F15", // warm coffee
          600: "#3A2A1B",
          500: "#4A3623",
        },
        gold: {
          DEFAULT: "#CFA24E",
          light: "#EBC97E",
          dark: "#AC8438",
        },
        copper: {
          DEFAULT: "#C0724A",
          light: "#D98E62",
        },
        cream: "#F6EFE3",
        slateish: "#B6A78F", // warm taupe for secondary text
      },
      fontFamily: {
        serif: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        tightish: "-0.02em",
      },
      maxWidth: {
        content: "1200px",
      },
      keyframes: {
        aurora: {
          "0%, 100%": { transform: "translate3d(0,0,0) scale(1)" },
          "50%": { transform: "translate3d(4%, -4%, 0) scale(1.15)" },
        },
        aurora2: {
          "0%, 100%": { transform: "translate3d(0,0,0) scale(1.1)" },
          "50%": { transform: "translate3d(-5%, 5%, 0) scale(1)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        aurora: "aurora 18s ease-in-out infinite",
        aurora2: "aurora2 22s ease-in-out infinite",
        marquee: "marquee 40s linear infinite",
        shimmer: "shimmer 6s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
