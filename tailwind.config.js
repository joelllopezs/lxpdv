/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter Variable"', 'system-ui', 'sans-serif'],
        display: ['"Sora Variable"', '"Inter Variable"', 'sans-serif'],
      },
      colors: {
        ink: { 950: '#06050b', 900: '#0b0912', 800: '#12101c', 700: '#1a1726', 600: '#241f35', 500: '#332c4a' },
        brand: { DEFAULT: '#8b5cf6', soft: '#a78bfa', deep: '#6d3df0' },
      },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        scan: { '0%': { top: '4%' }, '100%': { top: '92%' } },
        shimmer: { '100%': { transform: 'translateX(100%)' } },
        pulseRing: { '0%': { transform: 'scale(.8)', opacity: '.7' }, '100%': { transform: 'scale(2.2)', opacity: '0' } },
        drift: { '0%,100%': { transform: 'translate(0,0) scale(1)' }, '50%': { transform: 'translate(40px,-30px) scale(1.15)' } },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        scan: 'scan 1.1s ease-in-out infinite alternate',
        shimmer: 'shimmer 2.2s infinite',
        pulseRing: 'pulseRing 1.8s ease-out infinite',
        drift: 'drift 14s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
