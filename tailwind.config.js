/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0f172a",
        school: {
          blue: "#2563eb",
          teal: "#0f766e",
          amber: "#f59e0b",
          rose: "#e11d48",
          violet: "#7c3aed"
        }
      },
      boxShadow: {
        soft: "0 12px 32px rgba(15, 23, 42, 0.10)",
        panel: "0 22px 60px rgba(15, 23, 42, 0.14)"
      },
      fontFamily: {
        display: ["Georgia", "Cambria", "Times New Roman", "serif"],
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};
