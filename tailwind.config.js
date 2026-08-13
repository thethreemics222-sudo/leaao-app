/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Baloo 2'", "Inter", "sans-serif"],
        sans: ["Inter", "sans-serif"],
      },
      colors: {
        leaao: {
          green: "#146C43",
          "green-dark": "#0f5934",
          yellow: "#F6B60B",
          ink: "#1B2B20",
        },
      },
    },
  },
  plugins: [],
};
