/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#667eea',
        secondary: '#764ba2',
        success: '#51cf66',
        danger: '#ff6b6b',
        warning: '#ffa94d',
        info: '#4ecdc4',
      }
    },
  },
  plugins: [],
}
