/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#040B1A',
          900: '#06173A', // Logo "FUND" Deep Navy
          850: '#0A1E4D',
          800: '#0E2764',
          700: '#173680',
          600: '#25499E',
          500: '#3A60BD',
        },
        blue: {
          50: '#F0F6FF',
          100: '#E0EDFF',
          200: '#BAE0FD',
          400: '#38BDF8',
          500: '#0284C7',
          600: '#0057FF', // Logo "FLOW" Electric Royal Blue
          700: '#0047E0',
          800: '#0037B3',
        },
        cyan: {
          300: '#67E8F9',
          400: '#22D3EE',
          500: '#00C2CB', // Logo Flowing Turquoise / Aqua
          600: '#0891B2',
        },
        emerald: {
          400: '#34D399',
          500: '#10C836', // Logo Upward Arrow Growth Green
          600: '#0CAE2E',
          700: '#059669',
        },
        brand: {
          navy: '#06173A',   // Logo "FUND"
          blue: '#0057FF',   // Logo "FLOW"
          cyan: '#00C2CB',   // Logo Flow Wave
          green: '#10C836',  // Logo Growth Arrow
          lime: '#48C70D',
        },
        gold: {
          300: '#67E8F9',
          400: '#00C2CB',
          500: '#0057FF',
          600: '#0047E0',
        }
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #0057FF 0%, #00C2CB 50%, #10C836 100%)',
        'brand-gradient-h': 'linear-gradient(90deg, #0057FF 0%, #00C2CB 50%, #10C836 100%)',
        'brand-gradient-dark': 'linear-gradient(135deg, #06173A 0%, #0037B3 55%, #008B7A 100%)',
        'brand-gradient-subtle': 'linear-gradient(135deg, rgba(0,87,255,0.06) 0%, rgba(0,194,203,0.06) 50%, rgba(16,200,54,0.06) 100%)',
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glow': '0 0 25px -5px rgba(0, 87, 255, 0.28)',
        'glow-cyan': '0 0 25px -5px rgba(0, 194, 203, 0.32)',
        'glow-green': '0 0 25px -5px rgba(16, 200, 54, 0.32)',
        'card-hover': '0 20px 40px -15px rgba(6, 23, 58, 0.08)',
      }
    },
  },
  plugins: [],
}
