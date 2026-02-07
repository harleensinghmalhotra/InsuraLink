/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#e8ecf2',
          100: '#c5cfe0',
          200: '#9eafcb',
          300: '#7790b6',
          400: '#5a79a7',
          500: '#3d6298',
          600: '#2f4d7a',
          700: '#1B2A4A',
          800: '#142038',
          900: '#0d1526',
        },
        gold: {
          50: '#fdf8eb',
          100: '#f9edcd',
          200: '#f2dca0',
          300: '#e8c86e',
          400: '#D4A745',
          500: '#c49530',
          600: '#a87a24',
          700: '#8a5f1c',
          800: '#6d4a17',
          900: '#503613',
        },
        cream: {
          50: '#FDFCFA',
          100: '#F9F7F3',
          200: '#f3efe7',
          300: '#ebe5d9',
          400: '#ddd4c3',
        },
        teal: {
          50: '#e8f6f4',
          100: '#c5e9e4',
          200: '#9ed9d1',
          300: '#6fc7bb',
          400: '#2A9D8F',
          500: '#238378',
          600: '#1c6a61',
          700: '#16524b',
          800: '#103b36',
          900: '#0a2522',
        },
        'warm-gray': {
          50: '#f9fafb',
          100: '#f3f4f6',
          200: '#e5e7eb',
          300: '#d1d5db',
          400: '#9ca3af',
          500: '#6B7280',
          600: '#4b5563',
          700: '#374151',
          800: '#1f2937',
          900: '#111827',
        },
      },
      fontFamily: {
        heading: ['Inter', 'system-ui', 'sans-serif'],
        body: ['Nunito', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
