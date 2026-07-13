/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#4F46E5',
        'primary-light': '#6366F1',
        secondary: '#7C3AED',
        bg: '#F8F9FF',
        surface: '#FFFFFF',
        'surface-2': '#F1F5F9',
        border: '#E2E8F0',
        'border-light': '#F1F5F9',
        'text-primary': '#0F172A',
        'text-secondary': '#475569',
        'text-muted': '#94A3B8',
        success: '#10B981',
        warning: '#F59E0B',
        danger: '#EF4444',
      },
      backgroundImage: {
        'app-gradient': 'linear-gradient(to bottom, #f5f6fb, #eef1ff)',
      },
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
        sans: ['DM Sans', 'sans-serif'],
      },
      borderRadius: {
        sm: '8px',
        DEFAULT: '14px',
        lg: '20px',
        xl: '28px',
      },
      boxShadow: {
        sm: '0 1px 3px rgba(15,23,42,0.06), 0 1px 2px rgba(15,23,42,0.04)',
        DEFAULT: '0 4px 16px rgba(79,70,229,0.08), 0 2px 8px rgba(15,23,42,0.06)',
        lg: '0 12px 40px rgba(79,70,229,0.12), 0 4px 16px rgba(15,23,42,0.08)',
        hover: '0 20px 60px rgba(79,70,229,0.18), 0 8px 24px rgba(15,23,42,0.1)',
        'btn-primary': '0 4px 14px rgba(79,70,229,0.35)',
        'btn-primary-hover': '0 8px 24px rgba(79,70,229,0.45)',
      },
      backgroundImage: {
        gradient: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)',
        'gradient-soft': 'linear-gradient(135deg, #EEF2FF 0%, #F5F3FF 100%)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0) scale(1)' },
          '50%': { transform: 'translateY(-20px) scale(1.02)' },
        },
        pulse2: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.5', transform: 'scale(1.4)' },
        },
        toastIn: {
          from: { transform: 'translateY(20px)', opacity: '0' },
          to: { transform: 'translateY(0)', opacity: '1' },
        },
      },
      animation: {
        float: 'float 8s ease-in-out infinite',
        'float-reverse': 'float 6s ease-in-out infinite reverse',
        'float-fast': 'float 4s ease-in-out infinite',
        pulse2: 'pulse2 2s infinite',
        'toast-in': 'toastIn 0.3s ease',
      },
    },
  },
  plugins: [],
}
