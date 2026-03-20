/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Surface backgrounds
        surface: {
          root:        "var(--bg-root)",
          sidebar:     "var(--bg-sidebar)",
          main:        "var(--bg-main)",
          topbar:      "var(--bg-topbar)",
          input:       "var(--bg-input)",
          "bubble-them": "var(--bg-bubble-them)",
          "bubble-me":   "var(--bg-bubble-me)",
          hover:       "var(--bg-hover)",
          active:      "var(--bg-active)",
          panel:       "var(--bg-panel)",
        },
        // Text / ink
        ink: {
          primary:      "var(--text-primary)",
          secondary:    "var(--text-secondary)",
          muted:        "var(--text-muted)",
          placeholder:  "var(--text-placeholder)",
          "bubble-them": "var(--text-bubble-them)",
          "bubble-me":   "var(--text-bubble-me)",
        },
        // Brand / accent
        brand: {
          DEFAULT: "var(--accent)",
          hover:   "var(--accent-hover)",
          on:      "var(--accent-text)",
        },
        // Borders
        line: {
          DEFAULT: "var(--border)",
          focus:   "var(--border-focus)",
        },
        // Status indicators
        status: {
          online:  "var(--online)",
          offline: "var(--offline)",
        },
      },

      borderColor: {
        DEFAULT: "var(--border)",
      },

      fontFamily: {
        display: ["Syne", "sans-serif"],
        body:    ["Instrument Sans", "sans-serif"],
        mono:    ["JetBrains Mono", "monospace"],
      },

      boxShadow: {
        panel: "var(--shadow)",
      },

      keyframes: {
        msgIn: {
          from: { opacity: "0", transform: "translateY(10px)" },
          to:   { opacity: "1", transform: "translateY(0)"    },
        },
        fadeSlide: {
          from: { opacity: "0", transform: "translateY(-8px) scale(0.97)" },
          to:   { opacity: "1", transform: "translateY(0) scale(1)"       },
        },
        typingBounce: {
          "0%, 80%, 100%": { transform: "translateY(0)",    opacity: "0.35" },
          "40%":           { transform: "translateY(-5px)", opacity: "1"    },
        },
      },

      animation: {
        "msg-in":   "msgIn 0.22s ease both",
        "fade-slide": "fadeSlide 0.18s ease both",
        "typing-1": "typingBounce 1.2s 0s infinite",
        "typing-2": "typingBounce 1.2s 0.18s infinite",
        "typing-3": "typingBounce 1.2s 0.36s infinite",
      },
    },
  },
  plugins: [],
};