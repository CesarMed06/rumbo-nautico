const CACHE = 'nautema-__VERSION__'
const ASSETS = __ASSETS__
const SHELL = [
  '/',
  '/index.html',
  '/manifest.webmanifest',
  '/icon.svg',
  '/icon-192.png',
  '/icon-512.png',
  '/apple-touch-icon.png',
]

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll([...SHELL, ...ASSETS])))
})

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting()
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
  const url = new URL(request.url)
  if (url.origin !== self.location.origin) return

  if (request.mode === 'navigate') {
    event.respondWith(navegar(request))
    return
  }

  if (
    url.pathname.startsWith('/assets/') ||
    url.pathname === '/manifest.webmanifest' ||
    ['script', 'style', 'image', 'font'].includes(request.destination)
  ) {
    event.respondWith(recurso(request))
  }
})

async function navegar(request) {
  try {
    const response = await fetch(request)
    if (response.ok && (response.headers.get('content-type') || '').includes('text/html')) {
      const cache = await caches.open(CACHE)
      await cache.put('/', response.clone())
    }
    return response
  } catch {
    const cache = await caches.open(CACHE)
    return (
      (await cache.match(request, { ignoreVary: true })) ||
      (await cache.match('/', { ignoreVary: true })) ||
      (await cache.match('/index.html', { ignoreVary: true })) ||
      Response.error()
    )
  }
}

async function recurso(request) {
  const cache = await caches.open(CACHE)
  const guardada = await cache.match(request, { ignoreVary: true })
  if (guardada) return guardada
  try {
    const response = await fetch(request)
    if (response.ok) await cache.put(request, response.clone())
    return response
  } catch {
    return Response.error()
  }
}
