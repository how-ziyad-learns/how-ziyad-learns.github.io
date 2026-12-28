// The iPhone and iPad version was withdrawn. This removes the offline copy it left on devices that opened it.
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  await Promise.all((await caches.keys()).map((k) => caches.delete(k)))
  await self.registration.unregister()
})()))
