import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        "exxen-black": "#231F20",
        "exxen-gold": "#FFCC04",
        "exxen-white": "#ffffff",
      },
      keyframes: {
        'logo-breathe': {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.04)' },
        },
      },
      animation: {
        'logo-breathe': 'logo-breathe 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
export default config;
