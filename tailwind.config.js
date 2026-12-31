/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Situsnya hitam-putih seperti logonya. Warna datang dari foto.
      colors: {
        ink: '#000000',
        ash: '#f0f0f0',      // latar abu muda
        line: '#d4d4d4',     // garis di latar putih
        muted: '#5f5f5f',    // teks sekunder di latar putih
        smoke: '#a3a3a3',    // teks sekunder di latar hitam
        danger: '#c4121a',   // hanya untuk pesan salah dan tombol hapus
      },
      fontFamily: {
        sans: ['"Archivo Variable"', 'Arial', 'sans-serif'],
      },
      maxWidth: {
        page: '100rem',
      },
      transitionTimingFunction: {
        wipe: 'cubic-bezier(0.76, 0, 0.16, 1)',
        out: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
}
