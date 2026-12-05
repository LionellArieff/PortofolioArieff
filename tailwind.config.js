/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Warm brown / cream palette
        cream: {
          50:  '#FFFDFC',
          100: '#F7F1E8',
          200: '#EEE4D3',
          300: '#E8DCCB',
          400: '#DDD0BA',
        },
        brown: {
          100: '#E8DCCB',
          200: '#C9A98A',
          300: '#B8956F',
          400: '#9B7653',
          500: '#7A5C3E',
          600: '#4A3426',
          700: '#3A2820',
          800: '#241B16',
          900: '#16100C',
        },
        // Keep navy as fallback (not used in new theme)
        navy: {
          950: '#080B14',
          900: '#0D1117',
          800: '#161B22',
          700: '#21262D',
          600: '#30363D',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'slide-in-left': 'slideInLeft 0.6s ease-out forwards',
        'slide-in-right': 'slideInRight 0.6s ease-out forwards',
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        'float-reverse': 'floatReverse 7s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'gradient-shift': 'gradientShift 8s ease infinite',
        'spin-slow': 'spin 25s linear infinite',
        'spin-slower': 'spin 40s linear infinite',
        'blink': 'blink 1s step-end infinite',
        'width-expand': 'widthExpand 0.3s ease-out forwards',
        'border-glow': 'borderGlow 3s ease-in-out infinite',
        'scale-in': 'scaleIn 0.5s ease-out forwards',
        'shimmer': 'shimmer 2.5s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          'from': { opacity: '0', transform: 'translateY(30px)' },
          'to': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          'from': { opacity: '0' },
          'to': { opacity: '1' },
        },
        slideInLeft: {
          'from': { opacity: '0', transform: 'translateX(-30px)' },
          'to': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInRight: {
          'from': { opacity: '0', transform: 'translateX(30px)' },
          'to': { opacity: '1', transform: 'translateX(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-16px)' },
        },
        floatReverse: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(14px)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(155, 118, 83, 0.25), 0 0 40px rgba(155, 118, 83, 0.1)' },
          '50%': { boxShadow: '0 0 40px rgba(155, 118, 83, 0.4), 0 0 80px rgba(155, 118, 83, 0.15)' },
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        widthExpand: {
          'from': { width: '0' },
          'to': { width: '100%' },
        },
        borderGlow: {
          '0%, 100%': { borderColor: 'rgba(155, 118, 83, 0.3)' },
          '50%': { borderColor: 'rgba(155, 118, 83, 0.6)' },
        },
        scaleIn: {
          'from': { opacity: '0', transform: 'scale(0.95)' },
          'to': { opacity: '1', transform: 'scale(1)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'grid-warm': "linear-gradient(rgba(155, 118, 83, 0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(155, 118, 83, 0.06) 1px, transparent 1px)",
      },
      backgroundSize: {
        'grid': '60px 60px',
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        'glow-brown': '0 0 30px rgba(155, 118, 83, 0.25)',
        'glow-brown-lg': '0 0 60px rgba(155, 118, 83, 0.2)',
        'glow-cream': '0 0 40px rgba(247, 241, 232, 0.15)',
        'card': '0 4px 24px rgba(36, 27, 22, 0.15)',
        'card-hover': '0 12px 40px rgba(36, 27, 22, 0.2), 0 0 0 1px rgba(155, 118, 83, 0.15)',
        'inset-top': 'inset 0 1px 0 rgba(255, 253, 252, 0.08)',
      },
    },
  },
  plugins: [],
}
