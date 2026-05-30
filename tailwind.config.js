/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        aura: {
          'text-primary': '#ffffff',
          'text-secondary': '#161616',
          'text-tertiary': '#a4a4a4',
          'surface-base': '#000000',
          'surface-muted': '#6e6e6e',
          'authentic': '#10B981',
          'suspicious': '#F59E0B',
        }
      },
      fontFamily: {
        basel: ['"Basel Grotesk"', 'sans-serif'],
      },
      borderRadius: {
        'aura-xs': '24px',
        'aura-sm': '32px',
        'aura-md': '50px',
      },
      boxShadow: {
        'aura-border': 'rgb(22, 22, 22) 0px 0px 0px 1px',
      },
      transitionDuration: {
        'slow': '500ms',
        'normal': '300ms',
        'fast': '150ms',
      }
    },
  },
  plugins: [],
}
