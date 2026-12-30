/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0c0e1a",
        panel: "#141728",
        line: "#2a2f49",
        edge: "#6a7196",
        paper: "#eef0f8",
        muted: "#aab0ca",
        accent: "#ff8347",
        ok: "#63d6a0",
        fail: "#ff8585",
      },
      fontFamily: {
        sans: ["Archivo Variable", "Arial", "sans-serif"],
      },
    },
  },
};
