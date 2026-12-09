/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#030712', // Slate 950
          darker: '#020617', // Zinc 950
          glass: 'rgba(255, 255, 255, 0.08)',
          'glass-dark': 'rgba(3, 7, 18, 0.6)',
        },
        // Slate scale wired to CSS variables for instant light mode inversion
        slate: {
          50: 'var(--color-slate-50)',
          100: 'var(--color-slate-100)',
          200: 'var(--color-slate-200)',
          300: 'var(--color-slate-300)',
          400: 'var(--color-slate-400)',
          500: 'var(--color-slate-500)',
          600: 'var(--color-slate-600)',
          700: 'var(--color-slate-700)',
          800: 'var(--color-slate-800)',
          900: 'var(--color-slate-900)',
          950: 'var(--color-slate-950)',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Outfit', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow-cyan': 'glowCyan 2s ease-in-out infinite alternate',
        'glow-violet': 'glowViolet 2s ease-in-out infinite alternate',
      },
      keyframes: {
        glowCyan: {
          '0%': { boxShadow: '0 0 5px rgba(20, 184, 166, 0.2), 0 0 10px rgba(20, 184, 166, 0.1)' },
          '100%': { boxShadow: '0 0 15px rgba(20, 184, 166, 0.6), 0 0 30px rgba(20, 184, 166, 0.3)' },
        },
        glowViolet: {
          '0%': { boxShadow: '0 0 5px rgba(193, 168, 107, 0.2), 0 0 10px rgba(193, 168, 107, 0.1)' },
          '100%': { boxShadow: '0 0 15px rgba(193, 168, 107, 0.6), 0 0 30px rgba(193, 168, 107, 0.3)' },
        },
      },
    },
  },
  plugins: [],
}
