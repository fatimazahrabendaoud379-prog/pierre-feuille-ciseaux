import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/pierre-feuille-ciseaux/',
  plugins: [react()],
})
