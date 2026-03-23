/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
            colors: {
        'base-default': 'var(--color-base-default)',
        'base-secondary': 'var(--color-base-secondary)',
        'base-tertiary': 'var(--color-base-tertiary)',
        'base-main': 'var(--color-base-main)',
        'disabled-tertiary': 'var(--color-tertiary-disabled)',
        'disabled-secondary': 'var(--color-secondary-disabled)',
        "disabled-default":   "var(--color-default-disabled)"
      },
      fontFamily: {
        base: ['"IBM Plex Sans"', 'sans-serif'],
      },
      fontSize: {
        h1: '3rem',
        h2: '2.5rem',
        h3: '2rem',
        h4: '1.5rem',
        h5: '1rem',
        h6: '0.875rem',
        h7: '0.75rem',
      },
      fontWeight: {
        regular: '400',
        bold: '700',
      },
    },
  },
    
  
  plugins: [require('tailwind-scrollbar')],
}

