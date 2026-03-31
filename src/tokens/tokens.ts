export const colors = {
  primary:     '#337EA9',
  success:     '#3F9142',
  warning:     '#CB8B1A',
  danger:      '#E03E3E',
  orange:      '#D9730D',
  text:        '#37352F',
  textSecondary: '#787774',
  textTertiary:  '#ACABA8',
  border:      '#E3E2E0',
  bgSecondary: '#F7F6F3',
  bgHover:     '#EFEFEF',
  placeholder: '#B3B0AD',
  primaryScale: {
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
  },
  semantic: {
    success: { bg: '#EFFBEF', text: '#3F9142', border: '#A8D9A9' },
    warning: { bg: '#FFF8EE', text: '#CB8B1A', border: '#FCCF70' },
    danger:  { bg: '#FBE9E9', text: '#E03E3E', border: '#F0A8A8' },
    info:    { bg: '#EBF3F8', text: '#337EA9', border: '#AED1E3' },
    orange:  { bg: '#FAECDD', text: '#D9730D', border: '#F5C28B' },
  },
} as const

export const spacing = {
  1:  '4px',
  2:  '8px',
  3:  '12px',
  4:  '16px',
  5:  '20px',
  6:  '24px',
  8:  '32px',
  10: '40px',
  12: '48px',
  16: '64px',
} as const

export const typography = {
  sizes: {
    xs:   { size: '12px', lineHeight: '16px' },
    sm:   { size: '13px', lineHeight: '20px' },
    base: { size: '14px', lineHeight: '20px' },
    md:   { size: '15px', lineHeight: '24px' },
    lg:   { size: '16px', lineHeight: '24px' },
    xl:   { size: '18px', lineHeight: '28px' },
    '2xl': { size: '20px', lineHeight: '28px' },
    '3xl': { size: '24px', lineHeight: '32px' },
  },
  weights: { normal: 400, medium: 500, semibold: 600, bold: 700 },
  family: "'Inter', sans-serif",
} as const

export const radii = {
  sm:      '3px',
  DEFAULT: '6px',
  md:      '8px',
  lg:      '12px',
  full:    '9999px',
} as const

export const shadows = {
  sm:           '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)',
  md:           '0 4px 6px rgba(0,0,0,0.06), 0 2px 4px rgba(0,0,0,0.06)',
  lg:           '0 10px 15px rgba(0,0,0,0.08), 0 4px 6px rgba(0,0,0,0.05)',
  notionFloat:  '0 8px 24px rgba(15,15,15,0.08), 0 2px 8px rgba(15,15,15,0.04)',
  notionModal:  '0 20px 60px rgba(15,15,15,0.12), 0 4px 16px rgba(15,15,15,0.08)',
} as const
