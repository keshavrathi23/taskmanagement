import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        // target: 'http://localhost:5001',
        target:'http://13.51.72.88:5001/',
        changeOrigin: true
      }
    }
  }
})
