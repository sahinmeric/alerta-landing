/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#080a0f",
          900: "#0d1017",
          800: "#141924",
          700: "#1d2434",
          600: "#2a3348",
        },
        alert: {
          DEFAULT: "#f43f5e",
          soft: "#fb7185",
        },
        ok: {
          DEFAULT: "#10b981",
          soft: "#34d399",
        },
        signal: {
          DEFAULT: "#38bdf8",
          soft: "#7dd3fc",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.85)", opacity: "0.7" },
          "100%": { transform: "scale(1.6)", opacity: "0" },
        },
        dash: {
          to: { strokeDashoffset: "-24" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.35s ease-out both",
        "pulse-ring": "pulse-ring 1.6s ease-out infinite",
        dash: "dash 1s linear infinite",
      },
    },
  },
  plugins: [],
};
