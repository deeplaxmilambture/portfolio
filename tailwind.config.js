/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#08090b",
          900: "#0c0e12",
          800: "#13161c",
          700: "#1c2029",
          600: "#262a35",
          500: "#3a4050",
        },
        bone: {
          50: "#f7f5f0",
          100: "#ede9df",
          200: "#d8d2c2",
          300: "#a8a191",
          400: "#7a7468",
        },
        signal: {
          DEFAULT: "#7dd3a0",
          dim: "#4a8c63",
          bright: "#a8f0c3",
        },
        warn: "#e8b86b",
        err: "#e87b7b",
      },
      fontFamily: {
        display: ['"Instrument Serif"', "Georgia", "serif"],
        mono: ['"JetBrains Mono"', '"Courier New"', "monospace"],
        sans: ['"Inter Tight"', "system-ui", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.04em",
      },
      animation: {
        "fade-up": "fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "scan": "scan 8s linear infinite",
        "pulse-soft": "pulseSoft 3s ease-in-out infinite",
        "marquee": "marquee 40s linear infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "1" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};
