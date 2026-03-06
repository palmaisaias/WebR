import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        lab: {
          950: '#050816',
          900: '#08101f',
          850: '#0d1630',
          800: '#111d3d',
          700: '#172855',
          500: '#30b7ff',
          400: '#64d2ff',
          300: '#7f8cff',
          200: '#b48cff',
        },
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(96, 165, 250, 0.18), 0 0 30px rgba(96, 165, 250, 0.2)',
        panel: '0 18px 60px rgba(3, 8, 22, 0.45)',
      },
      backdropBlur: {
        xs: '2px',
      },
      backgroundImage: {
        'panel-grid':
          'linear-gradient(rgba(125, 211, 252, 0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(125, 211, 252, 0.06) 1px, transparent 1px)',
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        pulseGlow: 'pulseGlow 2.8s ease-in-out infinite',
        sweep: 'sweep 9s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 0 rgba(96,165,250,0.0)' },
          '50%': { boxShadow: '0 0 26px rgba(96,165,250,0.24)' },
        },
        sweep: {
          '0%': { backgroundPosition: '0% 0%' },
          '100%': { backgroundPosition: '120px 120px' },
        },
      },
      fontFamily: {
        sans: ['Space Grotesk', 'ui-sans-serif', 'system-ui'],
        mono: ['IBM Plex Mono', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
} satisfies Config
