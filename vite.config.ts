import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import tailwindcss from '@tailwindcss/vite' // 🆕 Importar plugin

export default defineConfig({
  plugins: [react(), tailwindcss()], // 🆕 Agregar aquí
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})