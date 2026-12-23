import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{ts,tsx,js,jsx}",
  ],
  prefix: "",
  // .container is defined in src/index.css to match DESIGN.md section 5
  corePlugins: { container: false },
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
        display: ["Fraunces", "Georgia", "serif"],
      },
      boxShadow: {
        header: "0 8px 24px -16px rgba(14,26,53,0.5)",
        "nav-pill": "0 10px 30px -14px rgba(14,26,53,0.35)",
        "card-hover": "0 34px 60px -30px rgba(14,26,53,0.45)",
        dropdown: "0 40px 80px -30px rgba(14,26,53,0.55)",
      },
      colors: {
        // SAFE palette (DESIGN.md 3.7)
        ink: "#0E1A35",
        midnight: "#0B1630",
        brand: {
          DEFAULT: "#1D63EB",
          hover: "#285DB7",
          deep: "#123FA8",
          icon: "#1E60D5",
        },
        ice: { DEFAULT: "#EEF3FF", line: "#DCE5F7" },
        ivory: "#FBF7EF",
        sand: "#F3ECDF",
        gold: { DEFAULT: "#D99A2B", light: "#F2D49A", dark: "#9A6A12" },
        sage: "#2F7D62",
        // Semantic tokens (values in src/index.css)
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [tailwindcssAnimate],
};

export default config;
