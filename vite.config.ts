import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    target: 'es2020',
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) {
            return 'vendor-react'
          }
          if (id.includes('node_modules/gifenc')) {
            return 'vendor-gifenc'
          }
          if (id.includes('src/engine/animatedArt')) {
            return 'engine-animated'
          }
          if (id.includes('src/engine/visualizer')) {
            return 'engine-visualizer'
          }
          if (id.includes('src/engine/mockup')) {
            return 'engine-mockup'
          }
          if (id.includes('src/engine/render') || id.includes('src/engine/effects')) {
            return 'engine-render'
          }
        },
      },
    },
  },
})
