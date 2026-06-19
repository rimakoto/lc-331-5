/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      fontFamily: {
        pixel: ['"Press Start 2P"', 'monospace'],
      },
      colors: {
        sunny: {
          light: '#ffe066',
          DEFAULT: '#ffb347',
          dark: '#ff8c00',
        },
        cloudy: {
          light: '#d4e4ff',
          DEFAULT: '#a8c5ff',
          dark: '#7aa3e5',
        },
        rainy: {
          light: '#7ab8f5',
          DEFAULT: '#4a90d9',
          dark: '#2c5f8a',
        },
        thunder: {
          light: '#d4a5ff',
          DEFAULT: '#9b59b6',
          dark: '#6c3483',
        },
        pixel: {
          bg: '#1a1a2e',
          bgLight: '#16213e',
          border: '#0f3460',
          accent: '#e94560',
        },
      },
      animation: {
        'pixel-scroll': 'pixelScroll 20s linear infinite',
        'pixel-blink': 'pixelBlink 1s step-end infinite',
        'pixel-shake': 'pixelShake 0.3s ease-in-out',
        'rain-drop': 'rainDrop 1s linear infinite',
        'lightning': 'lightning 0.5s ease-in-out infinite',
        'sun-spin': 'sunSpin 8s linear infinite',
        'cloud-float': 'cloudFloat 3s ease-in-out infinite',
        'map-bounce': 'mapBounce 1s ease-in-out infinite',
      },
      keyframes: {
        pixelScroll: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        pixelBlink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        pixelShake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-2px)' },
          '75%': { transform: 'translateX(2px)' },
        },
        rainDrop: {
          '0%': { transform: 'translateY(0)', opacity: '1' },
          '100%': { transform: 'translateY(10px)', opacity: '0' },
        },
        lightning: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.3' },
        },
        sunSpin: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        cloudFloat: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-3px)' },
        },
        mapBounce: {
          '0%, 100%': { transform: 'translateY(0) scale(1)' },
          '50%': { transform: 'translateY(-5px) scale(1.1)' },
        },
      },
    },
  },
  plugins: [],
};
