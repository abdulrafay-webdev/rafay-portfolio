export default {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'neon-pink': '#FF00FF',
        'neon-purple': '#BF00FF',
        'neon-pink-dark': '#CC00CC',
        'neon-purple-dark': '#9900CC',
      },
      boxShadow: {
        'glow-pink': '0 0 20px rgba(255, 0, 255, 0.3)',
        'glow-purple': '0 0 20px rgba(191, 0, 255, 0.3)',
        'glow-pink-strong': '0 0 30px rgba(255, 0, 255, 0.5)',
        'glow-purple-strong': '0 0 30px rgba(191, 0, 255, 0.5)',
      },
    },
  },
  plugins: [],
};
