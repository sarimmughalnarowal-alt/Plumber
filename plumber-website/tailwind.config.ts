import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0B2545",
          deep: "#081B33",
          mid: "#13315C",
        },
        amber: {
          DEFAULT: "#F4A300",
          dark: "#C97F00",
        },
        emergency: {
          DEFAULT: "#D64550",
          dark: "#AC2E38",
        },
        mist: "#F7F8FA",
        slate: {
          ink: "#5B6B79",
        },
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
      },
      backgroundImage: {
        "pipe-gradient":
          "linear-gradient(135deg, #0B2545 0%, #13315C 60%, #0B2545 100%)",
      },
    },
  },
  plugins: [],
};
export default config;
