/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#FF6B35',
        secondary: '#1A1A2E',
        accent: '#00D9FF',
        background: '#0D0D0D',
        surface: '#1C1C28',
        text: '#F1F1EE',
        'text-muted': '#8B8B9E',
        border: 'rgba(255, 255, 255, 0.08)',
      },
      fontFamily: {
        heading: ['Clash Display', 'sans-serif'],
        body: ['Satoshi', 'sans-serif'],
      },
      fontSize: {
        'hero': 'clamp(3.5rem, 8vw, 6rem)',
      },
      letterSpacing: {
        tighter: '-0.04em',
        tight: '-0.02em',
      },
      lineHeight: {
        'extra-tight': '0.95',
      },
      boxShadow: {
        'glow': '0 0 40px rgba(255, 107, 53, 0.4)',
        'glow-intense': '0 0 60px rgba(255, 107, 53, 0.6)',
        'card': '0 8px 30px rgba(255, 107, 53, 0.15)',
        'card-hover': '0 12px 40px rgba(255, 107, 53, 0.2)',
        'hero': '0 20px 60px rgba(255, 107, 53, 0.3)',
      },
    },
  },
  plugins: [],
}
