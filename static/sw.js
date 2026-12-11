const CACHE = 'pswrd-v1'
const PRECACHE = [
  '/',
  '/static/manifest.json',
  '/static/android-chrome-192x192.png',
  '/static/android-chrome-256x256.png',
  '/static/apple-touch-icon.png',
  '/static/favicon-32x32.png',
  '/static/favicon-16x16.png'
]

self.addEventListener('install', ev => {
  ev.waitUntil(caches.open(CACHE).then(c => c.addAll(PRECACHE)).then(() => self.skipWaiting()))
})

self.addEventListener('activate', ev => {
  ev.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  )
})

self.addEventListener('fetch', ev => {
  const req = ev.request
  const url = new URL(req.url)
  if (req.method !== 'GET' || url.origin !== self.location.origin) return
  if (url.pathname.startsWith('/_next/webpack-hmr') || url.pathname.startsWith('/_next/on-demand')) return

  ev.respondWith(
    caches.open(CACHE).then(cache =>
      cache.match(req, { ignoreSearch: req.mode === 'navigate' }).then(cached => {
        const fresh = fetch(req).then(res => {
          if (res && res.ok) cache.put(req, res.clone())
          return res
        })
        if (cached) {
          fresh.catch(() => {})
          return cached
        }
        return fresh.catch(() => (req.mode === 'navigate' ? cache.match('/') : Response.error()))
      })
    )
  )
})

self.addEventListener('message', ev => {
  if (!ev.data || ev.data.type !== 'cache') return
  ev.waitUntil(
    caches.open(CACHE).then(cache =>
      Promise.all(ev.data.urls.map(u =>
        cache.match(u).then(hit => hit || cache.add(u)).catch(() => {})
      ))
    )
  )
})
