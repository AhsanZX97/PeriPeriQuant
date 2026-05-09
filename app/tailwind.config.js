/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: '1rem', md: '2rem' },
      screens: { '2xl': '1280px' },
    },
    extend: {
      colors: {
        brand: {
          red: '#D11F1F',
          'red-dark': '#A81717',
          'red-deep': '#7E1010',
          yellow: '#FFD400',
          'yellow-dark': '#E8B800',
          cream: '#FFF7E6',
          ink: '#1A0B0B',
        },
      },
      fontFamily: {
        display: ['"Bowlby One"', '"Anton"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        chunky: '6px 6px 0 0 #1A0B0B',
        'chunky-sm': '3px 3px 0 0 #1A0B0B',
        'chunky-yellow': '6px 6px 0 0 #FFD400',
      },
      backgroundImage: {
        'flame-radial':
          'radial-gradient(1200px 600px at 50% -10%, rgba(255,212,0,0.35), transparent 60%), radial-gradient(800px 400px at 100% 100%, rgba(209,31,31,0.35), transparent 60%)',
      },
      keyframes: {
        wiggle: {
          '0%, 100%': { transform: 'rotate(-2deg)' },
          '50%': { transform: 'rotate(2deg)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        wiggle: 'wiggle 1.2s ease-in-out infinite',
        float: 'float 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
