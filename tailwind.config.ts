import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        // New color palette from reference
        'light-blue': '#E8F4F8',
        'pale-blue': '#D6E9F0',
        'bright-blue': '#2E9CDB',
        'navy-blue': '#2C3E50',
        'dark-navy': '#1A252F',
        'accent-red': '#C4161C',
        'dark-red': '#A01318',
        'accent-yellow': '#F1C40F',
        'dark-yellow': '#D4AC0D',
        'slate-gray': '#5D6D7E',
        'light-gray': '#BDC3C7',
        'charcoal': '#2C3E50',
        'off-white': '#F8F9FA',
        'pure-white': '#FFFFFF',
        // Legacy colors for compatibility
        'cream-bg': '#F8F9FA',
        'light-cream': '#E8F4F8',
        'primary-red': '#C4161C',
        'text-dark': '#2C3E50',
        'text-light': '#5D6D7E',
        'neutral-light': '#F8F9FA',
        'neutral-medium': '#D6E9F0',
      },
      backgroundImage: {
        'blue-gradient': 'linear-gradient(135deg, #E8F4F8 0%, #D6E9F0 100%)',
        'navy-gradient': 'linear-gradient(135deg, #2C3E50 0%, #1A252F 100%)',
        'red-gradient': 'linear-gradient(135deg, #C4161C 0%, #A01318 100%)',
        'yellow-gradient': 'linear-gradient(135deg, #F1C40F 0%, #D4AC0D 100%)',
        'light-gradient': 'linear-gradient(135deg, #F8F9FA 0%, #E8F4F8 100%)',
        // Legacy gradients for compatibility
        'cream-gradient': 'linear-gradient(135deg, #F8F9FA 0%, #E8F4F8 100%)',
        'light-red-gradient': 'linear-gradient(135deg, #F8F9FA 0%, #E8F4F8 100%)',
      },
      fontFamily: {
        'montserrat': ['Montserrat', 'sans-serif'],
      },
      backdropBlur: {
        'xs': '2px',
      },
      animation: {
        'fade-in': 'fadeIn 1s ease-out forwards',
        'slide-up': 'slideUp 0.8s ease-out forwards',
        'gentle-float': 'gentleFloat 6s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        gentleFloat: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};
export default config;