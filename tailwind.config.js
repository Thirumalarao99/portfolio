/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        portfolio: {
          paper: "#FFFFFF",
          white: "#FFFFFF",
          ink: "#10184F",
          muted: "#777B91",
          line: "#E8EAF1",
          accent: "#17258A",
          "accent-dark": "#0E195F",
        },
      },
      fontFamily: {
        sans: ['"Inter"', "system-ui", "sans-serif"],
        serif: ['"Newsreader"', "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};
