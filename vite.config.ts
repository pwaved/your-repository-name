import { defineConfig } from 'vite'

export default defineConfig({
  server: {
    proxy: {
      '/api': {
        target: 'https://pokeapi.co', 
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''), // remove "/api" prefix
      },
    },
  },
})
