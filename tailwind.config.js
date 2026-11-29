/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        nf: {
          bg: '#08080D',
          sidebar: '#0B0D16',
          surface: '#11111B',
          elevated: '#171522',
          border: '#272437',
          borderSubtle: 'rgba(255, 255, 255, 0.05)',
          primary: '#8B5CF6',
          secondary: '#A855F7',
          accent: '#8B5CF6',
          text: '#F8FAFC',
          muted: '#9292A5',
          subtle: '#64647A',
          success: '#22C55E',
          warning: '#F59E0B',
          danger: '#EF4444',
        }
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace']
      },
      boxShadow: {
        'glow-primary': '0 0 28px -4px rgba(139, 92, 246, 0.45)',
        'glow-violet': '0 0 24px -2px rgba(168, 85, 247, 0.35)',
        'glow-accent': '0 0 28px -5px rgba(34, 197, 94, 0.25)',
        'card-subtle': '0 4px 24px -4px rgba(0, 0, 0, 0.65), inset 0 1px 0 0 rgba(255, 255, 255, 0.04)',
        'card-elevated': '0 14px 36px -6px rgba(0, 0, 0, 0.8), inset 0 1px 0 0 rgba(255, 255, 255, 0.06)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'scale(0.98)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' }
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' }
        }
      },
      animation: {
        fadeIn: 'fadeIn 0.2s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        floatSlow: 'floatSlow 6s ease-in-out infinite',
      }
    },
  },
  plugins: [],
}
