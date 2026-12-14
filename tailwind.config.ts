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
        brand: {
          DEFAULT: "#0D5934",
          hover: "#0A4327",
          deep: "#062315",
          subtle: "#DBF0E6",
          accent: "#156242",
        },
        ink: {
          title: "#181B1A",
          body: "#3D4341",
          muted: "#6B7470",
        },
        surface: {
          DEFAULT: "#FFFFFF",
          subtle: "#F9F9F9",
          border: "#E0E0E0",
          divider: "#EDEDED",
        },
        airbnb: {
          DEFAULT: "#F05B61",
          hover: "#D9484E",
          subtle: "#FEF2F2",
        },
        star: "#FFBF00",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-archivo)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
    },
  },
  plugins: [],
};

export default config;
