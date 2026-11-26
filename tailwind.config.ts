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
