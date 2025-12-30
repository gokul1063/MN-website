import  { Config } from "tailwindcss"

export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {

      keyframes: {
        productsScroll: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },

      animation: {
        'products-scroll': 'productsScroll 35s linear infinite',
        "fade-up": "fadeUp 600ms ease-out forwards",
      },

      colors : {
         primary: {
            DEFAULT: '[#A64D4D]',      // Primary brand color
            light: '[#C67D7D]',        // Lighter variant
            dark: '#8A3A3A',         // Darker variant
            hover: '#7A2E2E',        // Hover state
          },
          secondary: {
            DEFAULT: '#D4A86A',      // Secondary/Warm accent
            light: '#E8C79A',        // Lighter variant
            dark: '#B58A4A',         // Darker variant
          },
          accent: {
            DEFAULT: '#2A5C7A',      // Tech blue accent
            light: '#4A7C9A',        // Lighter variant
            dark: '#1F4A63',         // Darker variant
            hover: '#153A50',        // Hover state
          },
          muted: {
            DEFAULT: '#6B6260',      // Dark grey for structure
            light: '#8A827F',        // Lighter variant
            dark: '#524B49',         // Darker variant
          },
          background: {
            DEFAULT: '#F5F3F0',      // Main background
            light: '#FFFFFF',        // Pure white
            dark: '#E8E5E0',         // Darker variant
          },
          
          // Semantic Colors
          brand: {
            DEFAULT: '#A64D4D',      // Alias for primary
            accent: '#2A5C7A',       // Alias for accent
            warm: '#D4A86A',         // Alias for secondary
          },
          
          // Text Colors
          text: {
            DEFAULT: '#2C2C2C',      // Main text color
            light: '#5A5A5A',        // Secondary text
            muted: '#6B6260',        // Tertiary text
            inverse: '#FFFFFF',      // Text on dark backgrounds
          },
          
          // UI Colors
          border: {
            DEFAULT: '#E8E5E0',      // Default borders
            strong: '#6B6260',       // Strong borders
            accent: '#D4A86A',       // Accent borders
          },
          
          // Status Colors (Optional)
          status: {
            success: '#4CAF50',      // Green
            warning: '#FF9800',      // Orange
            error: '#F44336',        // Red
            info: '#2196F3',         // Blue
          }
      }
    },
  },
  plugins: [],
}

