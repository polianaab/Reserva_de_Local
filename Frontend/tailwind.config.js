module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        cajuhubBrown: "#5C3B1E",
        cajuhubOrange: "#F4A261",
        cajuhubOrangeDark: "#E76F51",
        cajuhubOrangeLight: "#F8B88B",
      },
      animation: {
        'fadeIn': 'fadeIn 0.3s ease-out',
      },
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)',
      },
    }
  },
  plugins: [],
};
