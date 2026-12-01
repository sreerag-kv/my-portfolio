/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#060910',
          900: '#080B14',
          850: '#0B0F1B',
          800: '#0F1422',
          700: '#151B2D',
          600: '#1D2540',
        },
        accent: {
          DEFAULT: '#4F8CFF',
          light: '#7AA8FF',
          violet: '#7C5CFF',
          cyan: '#22D3EE',
        },
        mist: {
          DEFAULT: '#E6EDF7',
          muted: '#8A97AE',
          dim: '#5F6B80',
        },
      },
      fontFamily: {
        display: ['Sora', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(79,140,255,0.45)',
        'glow-violet': '0 0 40px -10px rgba(124,92,255,0.45)',
        card: '0 24px 70px -34px rgba(0,0,0,0.9)',
      },
      backgroundImage: {
        'grid-dots': 'radial-gradient(rgba(255,255,255,0.09) 1px, transparent 1px)',
        'accent-gradient': 'linear-gradient(135deg, #4F8CFF 0%, #7C5CFF 100%)',
        'cyan-gradient': 'linear-gradient(135deg, #22D3EE 0%, #4F8CFF 100%)',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'spin-slow': {
          to: { transform: 'rotate(360deg)' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        'pulse-soft': {
          '0%,100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.55', transform: 'scale(0.85)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'spin-slow': 'spin-slow 20s linear infinite',
        shimmer: 'shimmer 3s linear infinite',
        'pulse-soft': 'pulse-soft 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
