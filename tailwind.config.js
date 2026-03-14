/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        custom: {
          cream: '#F6F3ED',
          pale: '#C2CBD3',
          navy: '#313851',
        },
        foundation: {
          50: '#EDE8F5',
          100: '#ADBBDA',
          200: '#8697C4',
          300: '#7091E6',
          400: '#3D52A0',
          500: '#3D52A0',
          600: '#2D3A7A',
          700: '#24305F',
          800: '#1B2445',
          900: '#141A30',
        },
        lumity: {
          morning: '#CAE4DB',
          honey: '#DCAE1D',
          cerulean: '#7A9D96', // remapped to Mist to avoid #00303F
          mist: '#7A9D96',
        },
        brand: {
          50: '#fffbf0',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
        },
        surface: {
          DEFAULT: '#111827',
          50: '#f9fafb',
          100: '#f3f4f6',
          200: '#e5e7eb',
          300: '#d1d5db',
          400: '#9ca3af',
          500: '#6b7280',
          600: '#4b5563',
          700: '#374151',
          800: '#1f2937',
          900: '#111827',
        },
      },
    },
  },
  plugins: [],
};
