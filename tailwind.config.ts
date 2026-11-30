import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{md,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        teal: {
          900: "#0B3B38",
          700: "#0F766E",
          500: "#14B8A6",
        },
        mint: {
          200: "#CCFBF1",
          50: "#F0FDFA",
        },
        coral: {
          500: "#F97362",
          100: "#FFE4DE",
        },
        sky: {
          100: "#DBEAFE",
        },
        ink: {
          900: "#1F2937",
          600: "#4B5563",
        },
      },
      maxWidth: {
        container: "1680px",
      },
      borderRadius: {
        card: "24px",
        media: "20px",
      },
      boxShadow: {
        sm2: "0 2px 8px rgba(15, 118, 110, 0.08)",
        md2: "0 12px 32px rgba(15, 118, 110, 0.14)",
        lg2: "0 24px 64px rgba(11, 59, 56, 0.22)",
      },
      fontFamily: {
        display: ["var(--font-poppins)", "system-ui", "sans-serif"],
        body: ["var(--font-nunito)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [typography],
};

export default config;
