import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  base: '/klint/',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        bikes: resolve(__dirname, 'bikes.html'),
        workshop: resolve(__dirname, 'workshop.html'),
        contact: resolve(__dirname, 'contact.html')
      }
    }
  }
})
