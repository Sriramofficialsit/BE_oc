/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        berkshire: ['"Berkshire Swash"', "cursive"],
        bellota: ["Bellota"],
      },
      colors: {
        cream: "#FDF5C9",
        "light-mint": "#C2F2D0",
        "mango-orange": "#FB923C",
      },
    },
  },
  plugins: [],
};
