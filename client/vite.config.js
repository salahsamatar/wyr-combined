import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  server: {
    // forwards /wyr requests from the vite dev server to express
    // without this you get a CORS error
    proxy: {
      '/wyr': 'http://localhost:3000'
    }
  }
})