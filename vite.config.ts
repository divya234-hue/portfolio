import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// `base` can be overridden for sub-path hosting (e.g. GitHub Pages: VITE_BASE=/portfolio/)
export default defineConfig({
  base: process.env.VITE_BASE ?? '/',
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2022',
    cssMinify: true,
    rollupOptions: {
      output: {
        manualChunks: (id) => (id.includes('framer-motion') || id.includes('motion-') ? 'motion' : undefined),
      },
    },
  },
})
