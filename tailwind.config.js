/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary': {
          50: '#F9F7F4',  // Light beige
          100: '#F3EFE9', // Beige
          200: '#E8E2D9', // Dark beige
        },
        'accent': {
          DEFAULT: '#2D4F3E', // Deep forest green
          light: '#3A6751',   // Lighter forest green
          dark: '#1F3A2D',    // Darker forest green
        },
        'neutral': {
          light: '#F8F8F8',
          DEFAULT: '#F0F0F0',
          dark: '#666666',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'serif'],
      },
      spacing: {
        '128': '32rem',
      },
      maxWidth: {
        '8xl': '88rem',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
} 