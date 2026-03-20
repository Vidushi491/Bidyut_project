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
        // Neumorphic background colors
        'neu-light': '#e8f0f2',
        'neu-dark': '#1a2e35',
        primary: {
          50: '#f0fdfa',
          100: '#ccfbf1',
          200: '#99f6e4',
          300: '#5eead4',
          400: '#2dd4bf',
          500: '#14b8a6',
          600: '#0d9488',
          700: '#0f766e',
          800: '#115e59',
          900: '#134e4a',
        },
      },
      boxShadow: {
        // Neumorphic shadows for light mode
        'neu-flat': '6px 6px 12px #c5d0d3, -6px -6px 12px #ffffff',
        'neu-pressed': 'inset 4px 4px 8px #c5d0d3, inset -4px -4px 8px #ffffff',
        'neu-convex': '8px 8px 16px #c5d0d3, -8px -8px 16px #ffffff',
        'neu-button': '4px 4px 8px #c5d0d3, -4px -4px 8px #ffffff',
        // Neumorphic shadows for dark mode
        'neu-dark-flat': '6px 6px 12px #101c21, -6px -6px 12px #243d47',
        'neu-dark-pressed': 'inset 4px 4px 8px #101c21, inset -4px -4px 8px #243d47',
        'neu-dark-convex': '8px 8px 16px #101c21, -8px -8px 16px #243d47',
        'neu-dark-button': '4px 4px 8px #101c21, -4px -4px 8px #243d47',
        // Glow effects
        'teal-glow': '0 0 20px rgba(20, 184, 166, 0.3)',
        'cyan-glow': '0 0 20px rgba(6, 182, 212, 0.3)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'bounce-slow': 'bounce 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}
