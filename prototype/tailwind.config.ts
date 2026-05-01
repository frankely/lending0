import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          50: "#f7f7f8",
          100: "#ececef",
          200: "#d6d6dc",
          300: "#b1b1bb",
          500: "#71717a",
          700: "#3f3f46",
          900: "#0c0c10",
        },
        brand: {
          50: "#eef6f1",
          100: "#d6ecdf",
          500: "#1f8a5b",
          600: "#176e48",
          700: "#0f5333",
          900: "#06301d",
        },
        accent: {
          500: "#3a6df0",
        },
      },
      fontFamily: {
        sans: [
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Helvetica",
          "Arial",
          "sans-serif",
        ],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(12,12,16,0.04), 0 4px 12px rgba(12,12,16,0.05)",
      },
    },
  },
  plugins: [],
};

export default config;
