import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        manifest: {
          ink: "#0B1220",      // near-black navy, chrome/sidebar
          panel: "#101B2D",    // sidebar/panel surface
          hairline: "#22314A", // dark hairlines on ink
        },
        surface: {
          DEFAULT: "#F6F7F9",  // page background
          card: "#FFFFFF",
        },
        slate: {
          900: "#101828",
          600: "#475467",
          400: "#98A2B3",
        },
        route: {
          transit: "#F2994A",  // amber - in transit
          delivered: "#0F9E8E", // teal - delivered
          delayed: "#E5484D",   // red - delayed / exception
          pending: "#6E7FA3",   // muted blue-gray - pending
          primary: "#1D4E89",   // steel blue - primary brand/action
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      borderRadius: {
        card: "10px",
      },
      boxShadow: {
        card: "0 1px 2px rgba(16, 24, 40, 0.04), 0 1px 3px rgba(16, 24, 40, 0.06)",
      },
    },
  },
  plugins: [],
};

export default config;
