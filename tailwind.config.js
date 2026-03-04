/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        green: {
          DEFAULT: '#00ff41',
          dim: '#00b32c',
          dark: '#003b0f',
          glow: 'rgba(0,255,65,0.15)',
        },
        amber: '#ffb000',
        bg: '#0a0f0a',
      },
      fontFamily: {
        mono: ['"Share Tech Mono"', 'monospace'],
        vt:   ['"VT323"', 'monospace'],
      },
    },
  },
  plugins: [],
}
