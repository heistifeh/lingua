/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        // Brand
        "lingua-purple": "#6C4EF5",
        "lingua-deep-purple": "#5B3BF6",
        "lingua-blue": "#4D88FF",
        "lingua-green": "#21C168",
        // Semantic
        success: "#21C168",
        warning: "#FFCB00",
        streak: "#FF8A00",
        error: "#FF4D4F",
        info: "#4D88FF",
        // Neutrals
        primary: "#001132",
        secondary: "#6B7280",
        border: "#E5E7EB",
        surface: "#F6F7FB",
        background: "#FFFFFF",
      },
      fontFamily: {
        "poppins-regular": ["Poppins-Regular"],
        "poppins-medium": ["Poppins-Medium"],
        "poppins-semibold": ["Poppins-SemiBold"],
        "poppins-bold": ["Poppins-Bold"],
      },
      fontSize: {
        h1: ["32px", { lineHeight: "38px" }],
        h2: ["24px", { lineHeight: "31px" }],
        h3: ["20px", { lineHeight: "26px" }],
        h4: ["16px", { lineHeight: "22px" }],
        "body-lg": ["16px", { lineHeight: "26px" }],
        "body-md": ["14px", { lineHeight: "22px" }],
        "body-sm": ["13px", { lineHeight: "21px" }],
        caption: ["11px", { lineHeight: "15px" }],
      },
    },
  },
  plugins: [],
};
