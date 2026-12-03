import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const hostsPermitidos = (process.env.VITE_ALLOWED_HOSTS ?? '')
  .split(',')
  .map((host) => host.trim())
  .filter(Boolean)

export default defineConfig({
  plugins: [react()],
  server: hostsPermitidos.length > 0 ? { allowedHosts: hostsPermitidos } : undefined,
})
