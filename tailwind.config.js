/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        brand: {
          DEFAULT: '#1a7a6e',
          light: '#e8f5f3',
          dark: '#135f55',
        },
        status: {
          green: { DEFAULT: '#2e7d32', bg: '#e8f5e9' },
          amber: { DEFAULT: '#b45309', bg: '#fff8e1' },
          blue: { DEFAULT: '#1565c0', bg: '#e3f2fd' },
        },
        text: {
          primary: '#1a1a1a',
          secondary: '#4a5568',
          muted: '#718096',
        },
        bg: {
          page: '#f7f8fa',
          surface: '#ffffff',
          section: '#f0f2f5',
        },
        border: {
          DEFAULT: '#e2e8f0',
          dark: '#cbd5e0',
        },
      },
    },
  },
  plugins: [],
};
