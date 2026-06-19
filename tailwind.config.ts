import type { Config } from "tailwindcss";
import daisyui from "daisyui";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      colors: {
        stellar: {
          dawn: "#ff8a3d",
          sun: "#ffd166",
          sky: "#3da5ff",
          night: "#0b1020",
          slate: "#1a2236",
        },
      },
    },
  },
  plugins: [daisyui],
  daisyui: {
    themes: [
      {
        stellar: {
          primary: "#ffb02e",
          secondary: "#3da5ff",
          accent: "#ff8a3d",
          neutral: "#0b1020",
          "base-100": "#0b1020",
          "base-200": "#141a2e",
          "base-300": "#1f2740",
          info: "#3da5ff",
          success: "#4ade80",
          warning: "#facc15",
          error: "#f87171",
        },
      },
    ],
    darkTheme: "stellar",
  },
};

export default config;
