import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  base: mode === 'pages' ? './' : '/',
  plugins: [react()],
  server: {
    proxy: { '/api': process.env.SHOP_GO_URL || 'http://127.0.0.1:8769' },
  },
}))
