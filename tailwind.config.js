/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        background: "#F5F0E6",
        surface: "#FFFFFF",
        surfaceSecondary: "#E8DFD0",
        primary: "#3D352B",
        accent: "#829078",
        secondaryText: "#756B5E",
        border: "#D8C9B5",
      },
    },
  },
  plugins: [],
};
