/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1A1614',
        secondary: '#8B7355',
        accent: {
          DEFAULT: '#C9A961',
          dark: '#B8985A',
        },
        background: '#FAF8F5',
        surface: '#F0EDE8',
        text: {
          DEFAULT: '#2D2A27',
          muted: '#6B6560',
        },
        border: '#E5E0D8',
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 4px 24px rgba(139, 115, 85, 0.08)',
        'card-hover': '0 8px 40px rgba(139, 115, 85, 0.12)',
        'accent-glow': '0 2px 12px rgba(201, 169, 97, 0.25)',
      },
      letterSpacing: {
        tighter: '-0.02em',
        wide: '0.01em',
        widest: '0.1em',
      },
      lineHeight: {
        tight: '1.2',
        relaxed: '1.7',
      },
    },
  },
  plugins: [],
}
