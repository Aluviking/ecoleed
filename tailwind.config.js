/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        eco: {
          50:  '#edfff6',
          100: '#d5ffec',
          200: '#aeffda',
          300: '#70ffbe',
          400: '#2bfc9b',
          500: '#00c062',
          600: '#009e50',
          700: '#00803f',
          800: '#006535',
          900: '#00502b',
          950: '#002d17',
        },
        cream: {
          50:  '#fafaf7',
          100: '#f5f3ed',
          200: '#ede9df',
          300: '#ddd8cc',
          400: '#c5bfb0',
          500: '#a89f8d',
          600: '#8a8070',
          700: '#6e6557',
          800: '#504a3f',
          900: '#302c24',
          950: '#1a1714',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'mesh-cream':
          'radial-gradient(at 20% 10%, hsla(152,70%,88%,0.55) 0px, transparent 55%), ' +
          'radial-gradient(at 85% 8%,  hsla(189,60%,90%,0.45) 0px, transparent 50%), ' +
          'radial-gradient(at 0%  55%,  hsla(150,50%,92%,0.35) 0px, transparent 50%), ' +
          'radial-gradient(at 92% 72%,  hsla(45,80%,94%,0.55)  0px, transparent 50%), ' +
          'radial-gradient(at 50% 100%, hsla(152,60%,90%,0.3)  0px, transparent 50%)',
      },
      animation: {
        'float':      'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4,0,0.6,1) infinite',
        'glow':       'glow 2s ease-in-out infinite alternate',
        'slide-up':   'slideUp 0.6s ease forwards',
        'fade-in':    'fadeIn 0.8s ease forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-16px)' },
        },
        glow: {
          from: { boxShadow: '0 0 20px #00c06222' },
          to:   { boxShadow: '0 0 40px #00c06244, 0 0 80px #00c06218' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to:   { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
