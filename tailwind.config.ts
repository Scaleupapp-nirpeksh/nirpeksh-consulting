/** @type {import('tailwindcss').Config} */
export default { darkMode: 'class', content: ['./app/**/*.{ts,tsx}','./components/**/*.{ts,tsx}'], theme:{extend:{ colors:{ brand:{50:'#eff6ff',100:'#dbeafe',600:'#1d4ed8',700:'#1e40af',800:'#172554'}, accent:{600:'#d4af37'}}, boxShadow:{'xl-soft':'0 12px 48px -12px rgba(2,6,23,.20)'} }}, plugins:[] };
