/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  mode: "jit",
  theme: {
    extend: {
      colors: {
        primary: "#0a0000", // changed from purple-black → deep red-black
        secondary: "#ff0033", // 🔴 was #BB86FC (purple)
        tertiary: "#1a0000",  // darker red tone instead of purple

        "black-100": "#100000", // slightly red-tinted black
        "black-200": "#090000", // darker red-black

        "white-100": "#f3f3f3",

        "terminal-bg": "#120303", // unchanged (already red-ish)
        "terminal-text": "#00ff41", // unchanged (green terminal text)
      },

      boxShadow: {
        card: "0px 35px 120px -15px #2a0000", // shifted from purple shadow → red shadow
      },

      screens: {
        xs: "450px",
      },

      backgroundImage: {
        "hero-pattern": "url('')",
      },

      fontFamily: {
        minster: ["'UnifrakturCook'", "cursive"],
        mono: ["'JetBrains Mono'", "monospace"],
      },

      keyframes: {
        glitch: {
          "0%": { transform: "translate(0)" },
          "20%": { transform: "translate(-2px, 2px)" },
          "40%": { transform: "translate(-2px, -2px)" },
          "60%": { transform: "translate(2px, 2px)" },
          "80%": { transform: "translate(2px, -2px)" },
          "100%": { transform: "translate(0)" },
        },
        flicker: {
          "0%, 19%, 21%, 23%, 25%, 54%, 56%, 100%": { opacity: 1 },
          "20%, 22%, 24%, 55%": { opacity: 0.5 },
        },
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
      },

      animation: {
        glitch: "glitch 0.15s infinite",
        flicker: "flicker 1.5s infinite",
        scan: "scan 6s linear infinite",
      },
    },
  },

  plugins: [
    function ({ addUtilities }) {
      const terminalBG = {
        ".bg-terminal": {
          position: "relative",
          backgroundColor: "#0a0000", // was purple-dark → now red-dark
          overflow: "hidden",
        },

        ".bg-terminal::before": {
          content: '""',
          position: "absolute",
          inset: "0",
          backgroundImage:
            "linear-gradient(rgba(255,0,51,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,0,51,0.03) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          zIndex: 0,
        },

        ".bg-terminal::after": {
          content: '""',
          position: "absolute",
          inset: "0",
          background:
            "repeating-linear-gradient(transparent, transparent 2px, rgba(255,0,51,0.04) 3px)",
          mixBlendMode: "overlay",
          animation: "scan 6s linear infinite",
          zIndex: 0,
        },
      };

      addUtilities(terminalBG, ["responsive"]);
    },
  ],
};