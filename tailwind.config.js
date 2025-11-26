/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#18181B", // Zinc 900 - Dark Charcoal
        secondary: "#27272a", // Zinc 800 - Lighter Charcoal for contrast
        accent: "#F59E0B", // Amber 500 - Rich Amber/Gold
        text: "#F4F4F5", // Zinc 100 - Crisp Off-white
        muted: "#A1A1AA", // Zinc 400 - Muted text
        dark: "#09090B", // Zinc 950 - Darker shade
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
