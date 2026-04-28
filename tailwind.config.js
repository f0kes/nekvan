/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,svelte}',
  ],
  theme: {
    extend: {
      fontFamily: {
        grotesk: ['"Space Grotesk"', 'var(--font-fallback, sans-serif)'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        steel: '#787878',
        concrete: '#f2f2f0',
        charcoal: '#0d0d0c',
        rust: '#b8583c',
      },
    },
  },
  plugins: [],
}
