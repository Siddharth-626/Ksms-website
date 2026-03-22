import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ksms: {
          blue: '#1B4D8C',
          deep: '#0C2D57',
          gold: '#B98D39',
          surface: '#F8FAFF'
        }
      },
      boxShadow: {
        soft: '0 10px 35px rgba(10, 36, 99, 0.08)'
      }
    }
  },
  plugins: []
};

export default config;
