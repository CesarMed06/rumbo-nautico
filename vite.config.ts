import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import type { Plugin } from 'vite'

function serviceWorker(): Plugin {
  return {
    name: 'nautema-service-worker',
    apply: 'build',
    generateBundle(_opciones, bundle) {
      const archivos = Object.keys(bundle)
        .filter((nombre) => nombre.startsWith('assets/'))
        .map((nombre) => `/${nombre}`)
        .sort()
      const plantilla = readFileSync('scripts/sw-template.js', 'utf8')
      const index = bundle['index.html']
      const huellaHtml = index && index.type === 'asset' ? String(index.source) : ''
      const version = createHash('sha256')
        .update([...archivos, huellaHtml, plantilla].join('\n'))
        .digest('hex')
        .slice(0, 10)
      const fuente = plantilla
        .replace('__ASSETS__', JSON.stringify(archivos, null, 2))
        .replace('__VERSION__', version)
      this.emitFile({ type: 'asset', fileName: 'sw.js', source: fuente })
    },
  }
}

const hostsPermitidos = (process.env.VITE_ALLOWED_HOSTS ?? '')
  .split(',')
  .map((host) => host.trim())
  .filter(Boolean)

const opcionesHost = hostsPermitidos.length > 0 ? { allowedHosts: hostsPermitidos } : undefined

export default defineConfig({
  plugins: [react(), serviceWorker()],
  server: opcionesHost,
  preview: opcionesHost,
  test: {
    exclude: ['**/node_modules/**', '**/dist/**', 'e2e/**'],
    alias: {
      // Vitest corre en Node, donde react-dom/server no expone renderToReadableStream.
      'react-dom/server': 'react-dom/server.browser',
    },
  },
})
