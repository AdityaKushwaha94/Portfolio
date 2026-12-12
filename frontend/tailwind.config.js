/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "media",
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "none" },
        },
        "scale-in": {
          from: { opacity: "0", transform: "scale(0.94)" },
          to: { opacity: "1", transform: "none" },
        },
        "word-in": {
          from: { opacity: "0", transform: "translateY(55%)", filter: "blur(6px)" },
          to: { opacity: "1", transform: "none", filter: "blur(0)" },
        },
        nut: { "0%, 100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(42px)" } },
        dash: { to: { strokeDashoffset: "-20" } },
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        drift: {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "50%": { transform: "translate(40px, -24px) scale(1.12)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.8s cubic-bezier(0.2, 0.7, 0.2, 1) both",
        "scale-in": "scale-in 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) both",
        "word-in": "word-in 0.55s cubic-bezier(0.2, 0.7, 0.2, 1) both",
        dash: "dash 1.6s linear infinite",
        drift: "drift 18s ease-in-out infinite",
        "drift-reverse": "drift 24s ease-in-out infinite reverse",
        "spin-slow": "spin 9s linear infinite",
      },
    },
  },
  plugins: [],
};
