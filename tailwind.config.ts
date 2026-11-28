import type { Config } from "tailwindcss";

/**
 * Tailwind theme. The colour values are defined once, in styles/index.css, as RGB triplets (`--rc-*`). This file only
 * names them, so `text-rc-gold`, `bg-rc-cream/80` and the rest work, including opacity modifiers.
 * Change a colour in styles/index.css, not here. See CLAUDE.md, "Design system".
 */
const rc = (name: string) => `rgb(var(--rc-${name}) / <alpha-value>)`;

const config = {
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./content/**/*.{ts,tsx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      // Two widths, set in one place each. "page" is the header, footer and hero. "content" is every section below
      // the hero, the answer pages and the legal-style pages.
      spacing: {
        gutter: "var(--rc-gutter)",
      },
      maxWidth: {
        page: "var(--rc-page-width)",
        content: "var(--rc-content-width)",
      },
      // Corner radii. These are the values the site has always used (they were derived from a 8px base before).
      borderRadius: {
        sm: "4px",
        md: "6px",
        lg: "8px",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        math: ['"Libertinus Math"', "serif"],
        mono: ["var(--font-plex-mono)", "ui-monospace", "monospace"],
        jost: ["var(--font-jost)", "var(--font-inter)", "sans-serif"],
      },
      colors: {
        rc: {
          cream: rc("cream"),
          paper: rc("paper"),
          sand: rc("sand"),
          rule: rc("rule"),
          ledger: rc("ledger"),
          gold: rc("gold"),
          amber: rc("amber"),
          "amber-text": rc("amber-text"),
          ink: rc("ink"),
          body: rc("body"),
          muted: rc("muted"),
          night: rc("night"),
          glow: rc("glow"),
          closed: rc("closed"),
          signal: rc("signal"),
          card: rc("card"),
          highlight: rc("highlight"),
          "night-line": rc("night-line"),
        },
      },
    },
  },
  plugins: [],
} satisfies Config;

export default config;
