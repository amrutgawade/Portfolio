/** @type {import('tailwindcss').Config} */
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  darkMode: 'class',
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    screens: { sm: '640px', md: '820px', lg: '1080px', xl: '1360px' },
    extend: {
      colors: {
        // these flip with the theme
        studio: v('studio'),
        paper: v('paper'),
        ink: v('ink'),
        slate: v('slate'),
        rule: 'rgb(var(--ink) / 0.16)',
        // the dark chapters (work, contact, footer) stay dark in both themes
        night: v('night'),
        'night-ink': '#E9EAE7',
        'night-slate': '#9A9EA4',
        'night-rule': 'rgba(233, 234, 231, 0.14)',
        marigold: '#E2981A',
        // the hero x-ray is the opposite of the surface
        xray: v('xray-bg'),
        'xray-ink': v('xray-fg'),
        'xray-accent': v('xray-accent'),
      },
      fontFamily: {
        display: ['Zodiak', 'Georgia', 'serif'],
        sans: ['Switzer', 'system-ui', 'sans-serif'],
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.16, 1, 0.3, 1)',
        'in-out': 'cubic-bezier(0.65, 0, 0.35, 1)',
      },
    },
  },
  plugins: [],
};
