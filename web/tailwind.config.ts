import type { Config } from 'tailwindcss'

const config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      white: '#FFFFFF',
      blue: {
        base: '#2C46B1',
        dark: '#2C4091',
      },
      gray: {
        100: '#F9F9FB',
        200: '#E4E6EC',
        300: '#CDCFD5',
        400: '#74798B',
        500: '#4D505C',
        600: '#1F2025',
      },
      danger: '#B12C4D',
    },
    fontFamily: {
      sans: ['"Open Sans"', 'sans-serif'],
    },
    fontSize: {
      xs: ['10px', { lineHeight: '14px', fontWeight: '400' }],
      sm: ['12px', { lineHeight: '16px', fontWeight: '400' }],
      md: ['14px', { lineHeight: '18px', fontWeight: '600' }],
      lg: ['18px', { lineHeight: '24px', fontWeight: '700' }],
      xl: ['24px', { lineHeight: '32px', fontWeight: '700' }],
    },
    extend: {
      keyframes: {
        'loading-bar': {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(400%)' },
        },
      },
      animation: {
        'loading-bar': 'loading-bar 1.2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
} satisfies Config

export default config
