import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Static site build for Cloudflare Pages (`dist/`).
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
})
