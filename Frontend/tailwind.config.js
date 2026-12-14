module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#211713",
        foreground: "#f1dfc3",
        "muted-foreground": "#c4ad91",
        primary: "#d9a66e",
      },
    },
  },
  corePlugins: { preflight: false },
  plugins: [],
};
