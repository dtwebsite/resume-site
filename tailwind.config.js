/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,ts}'],
  theme: {
    extend: {
      colors: {
        grass: { DEFAULT: '#8CD068', grid: '#80C45C' },
        tree: { DEFAULT: '#2E7D32', dark: '#1B5E20' },
        path: { DEFAULT: '#F0D8A0', edge: '#D8B878' },
        water: '#68B8F0',
        roof: { red: '#E0503C', blue: '#3878D0', lab: '#8058C8' },
        ink: '#303030',
        hilite: '#F8D030',
        win: { bg: '#F8F8F8', border: '#484878', inner: '#A8B8E8' },
      },
      fontFamily: {
        pixel: ['"Press Start 2P"', '"DotGothic16"', 'monospace'],
        cjk: ['"DotGothic16"', 'monospace'],
      },
    },
  },
  plugins: [],
}
