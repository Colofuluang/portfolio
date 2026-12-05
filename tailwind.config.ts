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
        canvas: "var(--bg-canvas)",
        surface: "var(--bg-surface)",
        "surface-hover": "var(--bg-surface-hover)",
        "ink-primary": "var(--text-primary)",
        "ink-secondary": "var(--text-secondary)",
        "ink-muted": "var(--text-muted)",
        "line-subtle": "var(--border-subtle)",
        "line-hover": "var(--border-hover)",
        "line-strong": "var(--border-strong)",
        "invert-bg": "var(--accent-invert-bg)",
        "invert-text": "var(--accent-invert-text)",
        "status-success": "var(--status-success)",
      },
      fontFamily: {
        sans: ["var(--font-sans-zh)"],
        "sans-en": ["var(--font-sans-en)"],
        "sans-zh": ["var(--font-sans-zh)"],
        mono: ["var(--font-mono)"],
      },
      borderRadius: {
        editorial: "2px",
      },
      maxWidth: {
        editorial: "1280px",
        prose: "58ch",
        reading: "680px",
        figure: "1040px",
      },
    },
  },
  plugins: [],
};

export default config;
