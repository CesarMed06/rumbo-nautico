const CACHE = 'nautema-v4'
const SHELL = ['/', '/index.html', '/manifest.webmanifest', '/icon.svg']

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(SHELL))
      .then(() => self.skipWaiting())
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)))
      )
      .then(() => self.clients.claim())
  )
})

self.addEventListener('fetch', (event) => {
  const request = event.request
  if (request.method !== 'GET') return
  if (new URL(request.url).origin !== self.location.origin) return

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copia = response.clone()
          event.waitUntil(caches.open(CACHE).then((cache) => cache.put('/', copia)))
          return response
        })
        .catch(async () => {
          const cache = await caches.open(CACHE)
          return (await cache.match(request)) || (await cache.match('/')) || Response.error()
        })
    )
    return
  }

  const destino = request.destination
  if (destino === 'script' || destino === 'style' || destino === 'image' || destino === 'font') {
    event.respondWith(
      caches.match(request).then((guardada) => {
        const red = fetch(request)
          .then((response) => {
            if (response && response.ok) {
              const copia = response.clone()
              event.waitUntil(guardarCache(request, copia))
            }
            return response
          })
          .catch(() => guardada || Response.error())
        return guardada || red
      })
    )
  }
})

async function guardarCache(request, response) {
  const cache = await caches.open(CACHE)
  await cache.put(request, response)
}
