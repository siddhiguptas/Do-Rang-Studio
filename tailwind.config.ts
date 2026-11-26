import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./features/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Do Rang Studio Brand Color Tokens
        brand: {
          cream: "#F7F2E8",       // Primary warm cream background
          creamDark: "#EFE8DA",   // Soft secondary background / card
          creamLight: "#FCFAF6",  // Elevated surface / card
          sage: "#C6D0B8",        // Primary department accent: Crochet
          sageDark: "#7E8C6E",    // Sage text and borders
          pink: "#E8BFC1",        // Dusty pink accent
          pinkDark: "#9E6064",    // Dusty pink text
          yellow: "#EBCB80",      // Butter yellow warmth
          yellowDark: "#947633",  // Butter yellow text
          terracotta: "#A96F51",  // Warm pottery / primary CTA accent
          terracottaDark: "#854F35",
          brown: "#604E40",       // Primary dark text / high-contrast ink
          muted: "#827265",       // Secondary readable text
          border: "#E2D9CC",      // Subtle fine border
          borderLight: "#EDE6DA", // Delicate separator
        },
        // Crochet Wing: soft, playful, warm
        crochet: {
          primary: "#7E8C6E",
          accent: "#C6D0B8",
          tint: "#F2F5ED",
          border: "#D6DFCD",
        },
        // Art Studio Wing: gallery-inspired, rich contrast
        art: {
          primary: "#604E40",
          accent: "#A96F51",
          tint: "#FAF5F1",
          border: "#E8DDD4",
          charcoal: "#302823",
        },
        // Official WhatsApp Studio Brand Colors
        whatsapp: {
          DEFAULT: "#25D366",
          hover: "#20BA5C",
          dark: "#1EBE5D",
          deep: "#136C3D",
          surface: "#EAF9EE",
          border: "#B2E8C2",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Cormorant Garamond", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Plus Jakarta Sans", "system-ui", "-apple-system", "sans-serif"],
        accent: ["var(--font-accent)", "Caveat", "cursive"],
      },
      boxShadow: {
        soft: "0 2px 14px -2px rgba(96, 78, 64, 0.05)",
        card: "0 4px 20px -2px rgba(96, 78, 64, 0.08)",
        hover: "0 14px 30px -4px rgba(96, 78, 64, 0.12)",
        '3d': "0 20px 40px -15px rgba(96, 78, 64, 0.2), 0 0 0 1px rgba(255, 255, 255, 0.7) inset",
        'mascot': "0 12px 30px -8px rgba(169, 111, 81, 0.3), 0 4px 10px rgba(96, 78, 64, 0.1)",
      },
      keyframes: {
        'wiggle': {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        'bounce-squish': {
          '0%, 100%': { transform: 'scale(1, 1) translateY(0)' },
          '30%': { transform: 'scale(1.15, 0.85) translateY(4px)' },
          '60%': { transform: 'scale(0.9, 1.1) translateY(-10px)' },
          '80%': { transform: 'scale(1.05, 0.95) translateY(0)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-10px) rotate(2deg)' },
        },
        'float-reverse': {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(8px) rotate(-2deg)' },
        },
        'spin-slow': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'yarn-unravel': {
          '0%': { strokeDashoffset: '1000' },
          '100%': { strokeDashoffset: '0' },
        },
      },
      animation: {
        'wiggle': 'wiggle 2s ease-in-out infinite',
        'bounce-squish': 'bounce-squish 0.6s ease-out',
        'float-slow': 'float-slow 4s ease-in-out infinite',
        'float-reverse': 'float-reverse 5s ease-in-out infinite',
        'spin-slow': 'spin-slow 20s linear infinite',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
};

export default config;
