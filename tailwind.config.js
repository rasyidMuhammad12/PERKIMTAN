/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"], // Sesuaikan dengan struktur proyekmu
  darkMode: 'class', // 🔥 Penting untuk toggle dark/light berbasis class
  theme: {
    extend: {
      // kamu bisa extend warna, spacing, dsb di sini
    },
  },
  plugins: [],
};
