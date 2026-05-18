/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        surface: "hsl(var(--surface))",
        "surface-2": "hsl(var(--surface-2))",
        text: "hsl(var(--text))",
        muted: "hsl(var(--muted))",
        primary: "hsl(var(--primary))",
        "primary-2": "hsl(var(--primary-2))",
        accent: "hsl(var(--accent))",
        "accent-2": "hsl(var(--accent-2))",
        ring: "hsl(var(--ring))",
      },
    },
  },
  plugins: [],
}

