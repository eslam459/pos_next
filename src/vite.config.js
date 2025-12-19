import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './ui'),
    },
  },
  build: {
    outDir: '../pos_next/public/pos-react',
    emptyOutDir: true,
  },
  server: {
    port: 5174,
  },
})

