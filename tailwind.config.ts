import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ivory:    '#F8F5F2',
        gold:     '#C9A96E',
        'gold-light': '#E8D5B0',
        sage:     '#9CAF88',
        'sage-light': '#D4DFC8',
        charcoal: '#2B2B2B',
        cream:    '#F2EDE6',
        'warm-white': '#FDFBF8',
        'dark-brown': '#2B1F15',
      },
      fontFamily: {
        playfair: ['Playfair Display', 'serif'],
        vibes:    ['Great Vibes', 'cursive'],
        inter:    ['Inter', 'sans-serif'],
      },
      animation: {
        'fade-up':    'fadeUp 0.8s ease forwards',
        'scroll-pulse': 'scrollPulse 2s infinite',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        scrollPulse: {
          '0%,100%': { opacity: '0', transform: 'scaleY(0.5)' },
          '50%':     { opacity: '1', transform: 'scaleY(1)' },
        },
      },
    },
  },
  plugins: [],
}
export default config
