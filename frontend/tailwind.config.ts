import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-body)', 'sans-serif'],
        display: ['var(--font-display)', 'serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      colors: {
        soil: {
          50:  '#faf6f0',
          100: '#f2e8d9',
          200: '#e4cfb0',
          300: '#d4b082',
          400: '#c4915a',
          500: '#b07540',
          600: '#8f5e32',
          700: '#6e4826',
          800: '#4f331b',
          900: '#2e1e10',
        },
        leaf: {
          50:  '#f0f9f0',
          100: '#d8f0d8',
          200: '#a8dba8',
          300: '#72c172',
          400: '#45a645',
          500: '#2d8a2d',
          600: '#1f6e1f',
          700: '#155415',
          800: '#0d3b0d',
          900: '#072207',
        },
        sky: {
          50:  '#f0f7ff',
          100: '#daeeff',
          200: '#b0daff',
          300: '#7bbfff',
          400: '#4da3ff',
          500: '#2585f5',
          600: '#1668d6',
          700: '#104eaa',
          800: '#0b3880',
          900: '#062258',
        },
        harvest: {
          50:  '#fffbf0',
          100: '#fff3d0',
          200: '#ffe299',
          300: '#ffcb55',
          400: '#ffb520',
          500: '#f0960a',
          600: '#c97706',
          700: '#9c5a05',
          800: '#703f04',
          900: '#422502',
        }
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease forwards',
        'slide-up': 'slideUp 0.35s ease forwards',
        'cursor-blink': 'blink 1s step-end infinite',
        'spin-slow': 'spin 3s linear infinite',
        'shimmer': 'shimmer 1.5s infinite',
      },
      keyframes: {
        fadeIn:  { from: { opacity: '0' },                    to: { opacity: '1' } },
        slideUp: { from: { opacity: '0', transform: 'translateY(12px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        blink:   { '0%,100%': { opacity: '1' }, '50%': { opacity: '0' } },
        shimmer: {
          '0%':   { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition:  '200% center' },
        },
      },
    },
  },
  plugins: [],
}

export default config
