/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "Paperlogy",
          "Pretendard",
          "Noto Sans KR",
          "sans-serif",
        ],
      },
      colors: {
        publicBlue: "#0E2841",
        publicOrange: "#FFC000",
        appBg: "#F6F8FB",
        ink: "#1F2937",
        subText: "#64748B",
        line: "#E5E7EB",
      },
      boxShadow: {
        soft: "0 18px 60px rgba(18, 35, 63, 0.12)",
      },
    },
  },
  plugins: [],
};
