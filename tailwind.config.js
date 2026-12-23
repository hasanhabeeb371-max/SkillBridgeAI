/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      colors: {
        bg: {
          primary: 'var(--bg-primary)',
          secondary: 'var(--bg-secondary)',
          card: 'var(--bg-card)',
          elevated: 'var(--bg-elevated)',
          hover: 'var(--bg-hover)',
        },
        border: {
          subtle: 'var(--border-subtle)',
          strong: 'var(--border-strong)',
        },
        text: {
          primary: 'var(--text-primary)',
          secondary: 'var(--text-secondary)',
          muted: 'var(--text-muted)',
        },
        accent: {
          purple: '#8B5CF6',
          'purple-hover': '#7C3AED',
          cyan: '#06B6D4',
          'cyan-hover': '#0891B2',
        },
        status: {
          success: '#22C55E',
          warning: '#F59E0B',
          danger: '#EF4444',
        },
      },
      borderRadius: {
        card: '14px',
        panel: '16px',
      },
      boxShadow: {
        card: 'var(--shadow-card)',
        glow: '0 0 0 1px rgba(139, 92, 246, 0.25), 0 12px 32px -12px rgba(139, 92, 246, 0.35)',
        'glow-cyan': '0 0 0 1px rgba(6, 182, 212, 0.25), 0 12px 32px -12px rgba(6, 182, 212, 0.3)',
      },
      animation: {
        shimmer: 'shimmer 1.8s infinite linear',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
}
