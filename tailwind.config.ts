import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // Theme-aware colors backed by the tokens in styles/index.css, so one
      // class works in both Classic and Midnight.
      // DM Sans / DM Mono, matching omlx.ai (loaded with next/font in app/layout.tsx).
      fontFamily: {
        sans: ["var(--font-dm-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-dm-mono)", "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      colors: {
        ink: "rgb(var(--ink-rgb) / <alpha-value>)",
        accent: "var(--blue-mid)",
        surface: "var(--bg-card)",
        canvas: { DEFAULT: "var(--bg)", alt: "var(--bg2)" },
        // Theme-aware so Classic renders them as ink/gray and Midnight keeps the blues.
        primary: "rgb(var(--primary-rgb) / <alpha-value>)",
        blue: {
          400: "rgb(var(--tw-blue-400-rgb) / <alpha-value>)",
          500: "rgb(var(--tw-blue-500-rgb) / <alpha-value>)",
          600: "rgb(var(--tw-blue-600-rgb) / <alpha-value>)",
        },
      },
    },
  },
  plugins: [
    require("postcss-import"),
    require("tailwindcss/nesting"),
    require("tailgrids/plugin"),
  ],
};
export default config;
