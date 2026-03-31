import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      fontSize: {
        xs:   ['12px', { lineHeight: '16px' }],
        sm:   ['13px', { lineHeight: '20px' }],
        base: ['14px', { lineHeight: '20px' }],
        md:   ['15px', { lineHeight: '24px' }],
        lg:   ['16px', { lineHeight: '24px' }],
        xl:   ['18px', { lineHeight: '28px' }],
        '2xl': ['20px', { lineHeight: '28px' }],
        '3xl': ['24px', { lineHeight: '32px' }],
      },
      colors: {
        notion: {
          bg:           '#FFFFFF',
          'bg-secondary': '#F7F6F3',
          'bg-hover':   '#EFEFEF',
          'bg-selected': '#E9E9E7',
          border:       '#E3E2E0',
          'border-dark': '#C7C5C2',
          placeholder:  '#B3B0AD',
          text:         '#37352F',
          'text-secondary': '#787774',
          'text-tertiary':  '#ACABA8',
        },
        primary: {
          DEFAULT: '#337EA9',
          50:  '#EBF3F8',
          100: '#D6E8F1',
          200: '#AED1E3',
          300: '#85B9D5',
          400: '#5EA2C7',
          500: '#337EA9',
          600: '#2A6589',
          700: '#204C68',
          800: '#153347',
          900: '#0B1A26',
          foreground: '#FFFFFF',
        },
        success: {
          DEFAULT: '#3F9142',
          bg:      '#EFFBEF',
          text:    '#3F9142',
          border:  '#A8D9A9',
        },
        warning: {
          DEFAULT: '#CB8B1A',
          bg:      '#FFF8EE',
          text:    '#CB8B1A',
          border:  '#FCCF70',
        },
        danger: {
          DEFAULT: '#E03E3E',
          bg:      '#FBE9E9',
          text:    '#E03E3E',
          border:  '#F0A8A8',
        },
        info: {
          DEFAULT: '#337EA9',
          bg:      '#EBF3F8',
          text:    '#337EA9',
          border:  '#AED1E3',
        },
        orange: {
          DEFAULT: '#D9730D',
          bg:      '#FAECDD',
          text:    '#D9730D',
          border:  '#F5C28B',
        },
        dark: {
          bg:           '#191919',
          'bg-secondary': '#2F2F2F',
          'bg-hover':   '#373737',
          'bg-selected': '#454545',
          border:       '#454545',
          'border-dark': '#5C5C5C',
          text:         '#E6E6E5',
          'text-secondary': '#9B9A97',
          'text-tertiary':  '#686662',
        },
      },
      borderRadius: {
        none: '0px',
        sm:   '3px',
        DEFAULT: '6px',
        md:   '8px',
        lg:   '12px',
        full: '9999px',
      },
      boxShadow: {
        sm:   '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)',
        md:   '0 4px 6px rgba(0,0,0,0.06), 0 2px 4px rgba(0,0,0,0.06)',
        lg:   '0 10px 15px rgba(0,0,0,0.08), 0 4px 6px rgba(0,0,0,0.05)',
        'notion-float': '0 8px 24px rgba(15,15,15,0.08), 0 2px 8px rgba(15,15,15,0.04)',
        'notion-modal': '0 20px 60px rgba(15,15,15,0.12), 0 4px 16px rgba(15,15,15,0.08)',
        'glow-blue': '0 0 60px rgba(59, 130, 246, 0.3), 0 0 120px rgba(59, 130, 246, 0.15)',
        'glass': '0 8px 32px rgba(0, 0, 0, 0.37)',
      },
      keyframes: {
        'fade-in': {
          '0%':   { opacity: '0', transform: 'translateY(-4px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'skeleton-pulse': {
          '0%, 100%': { opacity: '1' },
          '50%':      { opacity: '0.4' },
        },
        spinner: {
          '0%':   { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'toast-in': {
          '0%':   { opacity: '0', transform: 'translateX(100%)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'modal-in': {
          '0%':   { opacity: '0', transform: 'scale(0.96) translateY(8px)' },
          '100%': { opacity: '1', transform: 'scale(1) translateY(0)' },
        },
        'cursor-blink': {
          '0%, 100%': { opacity: '1' },
          '50%':      { opacity: '0' },
        },
        'dot-bounce': {
          '0%, 80%, 100%': { transform: 'scale(0.6)', opacity: '0.4' },
          '40%':           { transform: 'scale(1)',   opacity: '1' },
        },
        'slide-up': {
          '0%':   { opacity: '0', transform: 'translateY(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'glow-pulse': {
          '0%, 100%': { opacity: '0.6' },
          '50%':      { opacity: '1' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-6px)' },
        },
      },
      animation: {
        'fade-in':        'fade-in 120ms ease-out',
        'skeleton-pulse': 'skeleton-pulse 1.5s ease-in-out infinite',
        spinner:          'spinner 600ms linear infinite',
        'toast-in':       'toast-in 200ms ease-out',
        'modal-in':       'modal-in 150ms ease-out',
        'cursor-blink':   'cursor-blink 1s step-end infinite',
        'dot-bounce':     'dot-bounce 1.2s ease-in-out infinite',
        'slide-up':       'slide-up 150ms ease-out',
        'glow-pulse':     'glow-pulse 3s ease-in-out infinite',
        'float':          'float 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}

export default config
