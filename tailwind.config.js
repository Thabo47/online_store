/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./features/**/*.{ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        royal: "#0B4FB3",
        emerald: "#0D8E6F",
        gold: "#D8B35E",
        ink: "#111827",
        slate: "#6B7280",
        charcoal: "#141922",
        mist: "#F6F8FB"
      },
      fontFamily: {
        display: ["System"],
        body: ["System"]
      },
      boxShadow: {
        glass: "0 16px 40px rgba(8, 15, 29, 0.18)"
      }
    }
  },
  plugins: []
};
