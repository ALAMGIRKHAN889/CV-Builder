/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#1B2440',
        paper: '#FAF9F6',
        leaf: '#0E7C66',
        leafdark: '#0A5D4D',
        amber: '#F2B33D',
        fog: '#6B7280',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        sheet: '0 24px 60px -20px rgba(27,36,64,0.25)',
      },
    },
  },
  plugins: [],
}
