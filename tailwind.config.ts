import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "var(--color-bg)",
        "bg-soft": "var(--color-bg-soft)",
        text: "var(--color-text)",
        muted: "var(--color-muted)",
        ink: "var(--color-ink)",
        graphite: "var(--color-graphite)",
        navy: "var(--color-navy)",
        blue: {
          DEFAULT: "var(--color-blue)",
          soft: "var(--color-blue-soft)",
        },
        teal: "var(--color-teal)",
        violet: "var(--color-violet)",
        amber: "var(--color-amber)",
        border: "var(--color-border)",
      },
      fontFamily: {
        headline: ["var(--font-headline)", "Georgia", "serif"],
        body: ["var(--font-body)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        tightest: "-0.04em",
        tighter: "-0.025em",
      },
      maxWidth: {
        page: "1180px",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        "pulse-soft": {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
        "drift": {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(0, -8px, 0)" },
        },
        "dash": {
          to: { strokeDashoffset: "-200" },
        },
        "scan": {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
      },
      animation: {
        "pulse-soft": "pulse-soft 4s ease-in-out infinite",
        "drift": "drift 6s ease-in-out infinite",
        "dash": "dash 8s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
