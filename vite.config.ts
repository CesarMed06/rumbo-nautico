import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

const hostsPermitidos = (process.env.VITE_ALLOWED_HOSTS ?? '')
  .split(',')
  .map((host) => host.trim())
  .filter(Boolean)

export default defineConfig({
  plugins: [react()],
  server: hostsPermitidos.length > 0 ? { allowedHosts: hostsPermitidos } : undefined,
  test: {
    alias: {
      // Vitest corre en Node, donde react-dom/server no expone renderToReadableStream.
      'react-dom/server': 'react-dom/server.browser',
    },
  },
})
