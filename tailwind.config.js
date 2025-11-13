/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#1055C9',
          dark: '#0E3BAE',
          darker: '#0A2B85',
          light: '#4DA3FF',
          softer: '#B9D6FF',
        },
        neon: {
          blue: '#00D9FF',
          cyan: '#00F0FF',
          purple: '#8B5CF6',
          pink: '#EC4899',
          indigo: '#6366F1',
        },
        dark: {
          bg: '#0A0A0F',
          card: '#0F0F1A',
          border: '#1A1A2E',
        },
      },
      backgroundImage: {
        'grid-pattern': 'linear-gradient(rgba(0, 217, 255, 0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 217, 255, 0.15) 1px, transparent 1px)',
        'gradient-neon': 'linear-gradient(135deg, #00D9FF 0%, #8B5CF6 50%, #EC4899 100%)',
        'gradient-blue': 'linear-gradient(135deg, #00D9FF 0%, #00F0FF 100%)',
        'gradient-purple': 'linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%)',
        'gradient-brand': 'linear-gradient(135deg, #0A2240 0%, #0E3BAE 35%, #1055C9 65%, #4DA3FF 100%)',
        'gradient-brand-soft': 'radial-gradient(1000px circle at 20% -10%, rgba(77,163,255,0.25), transparent 40%), radial-gradient(800px circle at 80% 100%, rgba(16,85,201,0.25), transparent 35%), linear-gradient(135deg, #0A2240, #0E2B62)',
      },
      backgroundSize: {
        'grid': '50px 50px',
      },
      boxShadow: {
        'neon-blue': '0 0 20px rgba(0, 217, 255, 0.5), 0 0 40px rgba(0, 217, 255, 0.3), 0 0 60px rgba(0, 217, 255, 0.1)',
        'neon-purple': '0 0 20px rgba(139, 92, 246, 0.5), 0 0 40px rgba(139, 92, 246, 0.3)',
        'neon-pink': '0 0 20px rgba(236, 72, 153, 0.5), 0 0 40px rgba(236, 72, 153, 0.3)',
        'glow': '0 0 30px rgba(0, 217, 255, 0.4), inset 0 0 30px rgba(0, 217, 255, 0.1)',
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite alternate',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        glow: {
          '0%': { opacity: '0.8', filter: 'brightness(1)' },
          '100%': { opacity: '1', filter: 'brightness(1.2)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}

