/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        space: {
          bg: '#050510',
          surface: '#0D0B2A',
          elevated: '#1A1535',
          border: 'rgba(100,149,237,0.15)',
        },
        accent: {
          blue: '#00B4F0',
          cyan: '#00D4E8',
          purple: '#7C3AED',
          magenta: '#EC4899',
        },
        text: {
          primary: '#E8E8F8',
          secondary: '#8B9CC8',
          muted: '#5A6B9A',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glow-blue': '0 0 20px rgba(0,180,240,0.35), 0 0 60px rgba(0,180,240,0.1)',
        'glow-purple': '0 0 20px rgba(124,58,237,0.35), 0 0 60px rgba(124,58,237,0.1)',
        'glow-magenta': '0 0 20px rgba(236,72,153,0.35)',
        'card': '0 4px 24px rgba(0,0,0,0.6), 0 1px 0 rgba(100,149,237,0.1) inset',
      },
      backgroundImage: {
        'nebula-gradient': 'radial-gradient(ellipse at 20% 20%, rgba(124,58,237,0.15) 0%, transparent 60%), radial-gradient(ellipse at 80% 80%, rgba(0,180,240,0.1) 0%, transparent 60%)',
        'hero-gradient': 'linear-gradient(135deg, rgba(124,58,237,0.2) 0%, rgba(0,180,240,0.1) 100%)',
        'card-gradient': 'linear-gradient(135deg, rgba(26,21,53,0.9) 0%, rgba(13,11,42,0.95) 100%)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4,0,0.6,1) infinite',
      },
    },
  },
  plugins: [],
}
