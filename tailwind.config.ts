import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'light-bg': '#F8F9FB',
        'light-bg-secondary': '#F1F3F7',
        'light-card': '#FFFFFF',
        'light-border': '#E1E4E8',
        'light-text': '#0D1B2A',
        'light-text-secondary': '#586B7A',
        'primary': '#1F5B7C',
        'primary-light': '#E8F2F8',
        'accent': '#FF6B35',
        'accent-light': '#FFE8DC',
        'secondary': '#00BFA5',
        'secondary-light': '#E0F7F6',
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        body: ['var(--font-body)', 'sans-serif'],
      },
      backgroundImage: {
        'linen': "url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"100\" height=\"100\"><filter id=\"noise\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"0.9\" numOctaves=\"4\" result=\"noise\"/><feColorMatrix in=\"noise\" type=\"saturate\" values=\"0\"/></filter><rect width=\"100\" height=\"100\" fill=\"%23f8f9fb\"/><rect width=\"100\" height=\"100\" fill=\"%23000000\" opacity=\"0.02\" filter=\"url(%23noise)\"/></svg>')",
        'diagonal': 'repeating-linear-gradient(45deg, transparent, transparent 2px, rgba(31, 91, 124, 0.03) 2px, rgba(31, 91, 124, 0.03) 4px)',
        'dots': 'radial-gradient(circle, rgba(31, 91, 124, 0.05) 1px, transparent 1px)',
      },
      backgroundSize: {
        'linen': 'auto',
        'diagonal': '20px 20px',
        'dots': '25px 25px',
      },
    },
  },
  plugins: [],
}

export default config
