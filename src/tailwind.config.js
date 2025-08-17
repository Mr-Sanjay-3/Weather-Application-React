/** @type {import('tailwindcss').Config} */
// const {fontFamily} = require('tailwindcss/defaultTheme');
const colors = require('tailwindcss/colors')
export default module = {
    content: [
      "./index.html",
      "./src/**/*.{js,jsx,ts,tsx}",
    ],
    theme: {
      clipPath:{
        mypolygon: "polygon(0 0, 100% 0, 100% 100%, 0 calc(100% - 1rem))",
      },
     colors:{
       darkpurple: '#06001D',
      },
      extends:{
        fontFamily:{
          custom: ['Ruthie', ...fontFamily.sans]

        }
      }
    },
    plugins: [],
  }