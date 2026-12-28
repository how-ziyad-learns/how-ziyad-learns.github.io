// Garde une copie du jeu sur l'appareil, pour jouer sans connexion. Sert seulement à la version web.
// VERSION doit suivre celle de package.json : c'est ce changement qui installe la nouvelle version (un test le vérifie).
const VERSION = '1.10.0'
const FILES = ['./index.html', './music.mp3', './app.webmanifest', './icon.png']

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((cache) => cache.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()))
})
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()))
})
self.addEventListener('fetch', (e) => {
  if (e.request.mode === 'navigate') e.respondWith(caches.match('./index.html').then((copy) => copy ?? fetch(e.request)))
  // Safari lit un <audio> par morceaux et refuse la copie entière : on laisse passer.
  else if (!e.request.headers.has('range')) e.respondWith(caches.match(e.request, { ignoreVary: true }).then((copy) => copy ?? fetch(e.request)))
})
