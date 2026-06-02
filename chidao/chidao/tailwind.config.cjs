/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{svelte,js,ts}'],
  theme: {
    extend: {
      colors: {
        'cloud-bg': '#0f172a',
        'cloud-surface': '#1e293b',
        'cloud-card': '#243554',
        'cloud-blue': '#3b82f6',
        'cloud-cyan': '#06b6d4',
        'cloud-purple': '#8b5cf6',
      },
      fontFamily: {
        mono: ['"Courier New"', 'monospace'],
      },
    },
  },
  plugins: [],
};
