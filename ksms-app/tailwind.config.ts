import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50: "#EEF2F9",
          100: "#D5DFF0",
          200: "#ABBFE1",
          300: "#819FC2",
          400: "#577FB3",
          500: "#2D5FA4",
          600: "#1A4B8F",
          700: "#0F3570",
          800: "#0A2555",
          900: "#061940",
          950: "#030D22",
        },
        gold: {
          50: "#FDF8EC",
          100: "#FAEFD0",
          200: "#F5DFA1",
          300: "#EFC971",
          400: "#E8B241",
          500: "#C8951F",
          600: "#A67918",
          700: "#845F12",
          800: "#62460D",
          900: "#412E08",
          950: "#201704",
        },
        cream: "#FAF8F4",
        parchment: "#F2EDE4",
      },
      fontFamily: {
        display: ["var(--font-cormorant)", "Georgia", "serif"],
        body: ["var(--font-nunito)", "system-ui", "sans-serif"],
        sans: ["var(--font-nunito)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        elegant: "0 4px 24px rgba(10, 37, 85, 0.08), 0 1px 4px rgba(10, 37, 85, 0.04)",
        card: "0 8px 32px rgba(10, 37, 85, 0.10), 0 2px 8px rgba(10, 37, 85, 0.06)",
        "card-hover": "0 16px 48px rgba(10, 37, 85, 0.16), 0 4px 16px rgba(10, 37, 85, 0.10)",
        gold: "0 4px 24px rgba(200, 149, 31, 0.25)",
      },
      backgroundImage: {
        "navy-gradient": "linear-gradient(135deg, #061940 0%, #0F3570 50%, #0A2555 100%)",
        "gold-gradient": "linear-gradient(135deg, #A67918 0%, #C8951F 50%, #E8B241 100%)",
      },
      borderRadius: {
        "4xl": "2rem",
      },
    },
  },
  plugins: [],
};

export default config;
