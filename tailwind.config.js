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
        /* Base surfaces — deep navy layering, NOT pure black */
        'n-bg':      '#040e20',   /* Deepest — page base          */
        'n-bg2':     '#060f26',   /* Cards, sections              */
        'n-bg3':     '#071530',   /* Elevated panels              */
        'n-bg4':     '#0a1a38',   /* Borders, dividers panel bg   */

        /* Accent palette */
        'n-cyan':    '#00d4ff',   /* Primary accent               */
        'n-blue':    '#1d69ff',   /* Electric blue                */
        'n-teal':    '#00b4c8',   /* Teal                         */
        'n-violet':  '#6c3fff',   /* Soft purple                  */
        'n-indigo':  '#2d3cb4',   /* Deep indigo                  */
        'n-green':   '#00ff88',   /* Green (success/live)         */

        /* Text */
        'n-white':   '#e0eef8',   /* Body text                    */
        'n-muted':   '#7aa3bc',   /* Secondary text               */
        'n-dim':     '#3a5a72',   /* Disabled / placeholder       */
      },
      fontFamily: {
        orbitron: ['var(--font-orbitron)', 'monospace'],
        rajdhani: ['var(--font-rajdhani)', 'sans-serif'],
        mono:     ['var(--font-mono)',     'monospace'],
      },
      fontSize: {
        'label': ['0.65rem', { letterSpacing: '0.22em', lineHeight: '1' }],
      },
      backgroundImage: {
        /* Subtle gradient surfaces */
        'surface-card':  'linear-gradient(135deg, rgba(6,15,38,0.8), rgba(7,21,48,0.7))',
        'surface-hero':  'linear-gradient(160deg, rgba(0,212,255,0.05) 0%, transparent 50%)',
        'glow-cyan-sm':  'radial-gradient(circle, rgba(0,212,255,0.15), transparent 70%)',
        'glow-blue-sm':  'radial-gradient(circle, rgba(29,105,255,0.12), transparent 70%)',
      },
      animation: {
        'float':        'float 4s ease-in-out infinite',
        'spin-slow':    'spinSlow 30s linear infinite',
        'spin-medium':  'spinMedium 20s linear infinite',
        'fade-up':      'fadeUp 0.85s ease forwards',
        'fade-in':      'fadeIn 0.6s ease forwards',
        'pulse-glow':   'pulse-glow 2s ease-in-out infinite',
      },
      transitionDuration: {
        '400': '400ms',
      },
    },
  },
  plugins: [],
};
