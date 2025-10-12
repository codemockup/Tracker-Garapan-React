/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  theme: {
    extend: {
      colors: {
        // === Neutral ===
        neutral: {
          border: 'var(--neutral-border)',
          text: 'var(--neutral-text-secondary)',
          content: 'var(--neutral-content-primary)',
          surface: {
            secondary: 'var(--neutral-surface-secondary)',
            main: 'var(--neutral-surface-main)',
          },
        },

        // === Success ===
        success: {
          50: 'var(--success-50)',
          200: 'var(--success-200)',
          300: 'var(--success-300)',
          400: 'var(--success-400)',
          500: 'var(--success-500)',
        },

        // === Warning ===
        warning: {
          50: 'var(--warning-50)',
          200: 'var(--warning-200)',
          300: 'var(--warning-300)',
          400: 'var(--warning-400)',
          500: 'var(--warning-500)',
        },

        // === Error ===
        error: {
          50: 'var(--error-50)',
          200: 'var(--error-200)',
          300: 'var(--error-300)',
          400: 'var(--error-400)',
          500: 'var(--error-500)',
        },

        // === Shades ===
        shades: {
          white: 'var(--shade-white)',
          50: 'var(--shade-50)',
          100: 'var(--shade-100)',
          200: 'var(--shade-200)',
          300: 'var(--shade-300)',
        },

        // === Gradient ===
        gradient: {
          white: 'var(--gradient-white)',
          50: 'var(--gradient-50)',
          100: 'var(--gradient-100)',
        },
      },
    },
  },
  plugins: [],
};
