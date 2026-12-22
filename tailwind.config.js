/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'bmhw-black': '#000000',
        // 2027 palette: the old brown and gold names now map to the new teal and mint
        'bmhw-brown': '#43727A',
        'bmhw-gold': '#B1D8B7',
        'bmhw-white': '#FFFFFF',
        'bmhw-cream': '#F8F7F4',
        'bmhw-mint': '#B1D8B7',
        'bmhw-teal': '#43727A',
        'bmhw-ink': '#1F2A2C',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-in',
        'slide-up': 'slideUp 0.8s ease-out',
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
}
