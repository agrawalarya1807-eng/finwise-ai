/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        finwise: {
          dark: "#0a0f1d",
          navy: "#0f172a",
          slate: "#1e293b",
          card: "#ffffff",
          carddark: "#131c31",
          border: "#e2e8f0",
          emerald: "#10b981",
          emeraldLight: "#ecfdf5",
          amber: "#f59e0b",
          amberLight: "#fffbeb",
          rose: "#ef4444",
          roseLight: "#fef2f2",
          indigo: "#4f46e5",
          indigoLight: "#eef2ff",
          sky: "#0284c7",
          skyLight: "#f0f9ff",
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      boxShadow: {
        'finwise': '0 4px 20px -2px rgba(15, 23, 42, 0.05), 0 2px 6px -1px rgba(15, 23, 42, 0.03)',
        'finwise-hover': '0 12px 30px -4px rgba(15, 23, 42, 0.08), 0 4px 12px -2px rgba(15, 23, 42, 0.04)',
        'finwise-glow': '0 0 25px rgba(16, 185, 129, 0.15)',
      }
    },
  },
  plugins: [],
}
