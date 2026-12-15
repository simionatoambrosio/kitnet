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
          DEFAULT: "#156242",
          hover: "#0F4C33",
          deep: "#0B3523",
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
          subtle: "#F8FAF9",
          border: "#E2E6E4",
          divider: "#ECEFED",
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
