
module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(230 35% 7%)',
        surface: 'hsl(230 20% 12%)',
        card: 'hsl(230 25% 18%)',
        text: 'hsl(210 40% 98%)',
        muted: 'hsl(215 20% 65%)',
        accent: 'hsl(270 100% 70%)',
        primary: 'hsl(200 100% 60%)',
        secondary: 'hsl(45 100% 60%)',
        energy: 'hsl(120 60% 50%)',
        damage: 'hsl(0 85% 60%)',
        border: 'hsl(215 20% 25%)',
      },
      spacing: {
        xs: '4px',
        sm: '8px',
        md: '12px',
        lg: '16px',
        xl: '24px',
        '2xl': '32px',
      },
      borderRadius: {
        card: '12px',
        button: '8px',
      },
      boxShadow: {
        card: '0 4px 20px hsla(230, 35%, 7%, 0.5)',
        glow: '0 0 20px hsla(270, 100%, 70%, 0.3)',
        'card-hover': '0 8px 30px hsla(270, 100%, 70%, 0.2)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'card-flip': 'cardFlip 0.6s ease-in-out',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
      },
      backgroundImage: {
        'space-gradient': 'linear-gradient(135deg, hsl(230, 35%, 7%) 0%, hsl(250, 50%, 15%) 50%, hsl(270, 40%, 20%) 100%)',
        'card-gradient': 'linear-gradient(145deg, hsl(230, 25%, 18%) 0%, hsl(240, 30%, 22%) 100%)',
      },
    },
  },
  plugins: [],
}
