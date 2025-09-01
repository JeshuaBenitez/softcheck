/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // 🎨 Tema “Dark Indigo”
        bg:      '#0f1222', // fondo general
        surface: '#171a2b', // tarjetas/controles
        border:  '#262a43',
        text:    '#E6E8F2',
        muted:   '#9AA0B4',
        primary: '#7C83FF', // acento
        primary2:'#A971FF', // acento secundario
        ring:    '#9AA4FF',
        good:    '#3DDC97',
        warn:    '#FFD166',
        bad:     '#EF476F',
      },
      boxShadow: {
        'soft': '0 8px 24px rgba(0,0,0,.35)',
        'soft-sm': '0 4px 16px rgba(0,0,0,.25)',
      },
      borderRadius: {
        'xl2': '1.25rem',
      }
    },
  },
  plugins: [],
}
