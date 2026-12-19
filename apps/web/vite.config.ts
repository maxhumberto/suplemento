import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// O GitHub Pages publica este projeto em /suplemento/.
// Localmente, mantemos a aplicação na raiz para facilitar o desenvolvimento.
const base = process.env.GITHUB_ACTIONS === 'true' ? '/suplemento/' : '/'

export default defineConfig({
  base,
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
  },
})
