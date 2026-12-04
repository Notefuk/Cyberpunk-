import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { localCyberwareIcons } from './plugins/localCyberwareIcons.ts'
import { comparar } from './plugins/comparar.ts'
import { themeColors } from './plugins/themeColors.ts'

// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [
    react(),
    localCyberwareIcons(),
    comparar(),
    tailwindcss(),
    themeColors(), // después de Tailwind: traduce los colores por tema
  ],
})
