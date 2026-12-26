/*
 * Self-destructing service worker.
 *
 * The site is online-only now. Browsers that still have the old offline
 * service worker registered will fetch this file on their next update check;
 * it clears all caches, unregisters itself, and reloads open tabs so visitors
 * immediately get the freshly deployed page without a manual refresh.
 */
self.addEventListener('install', () => {
  self.skipWaiting()
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      try {
        const keys = await caches.keys()
        await Promise.all(keys.map((key) => caches.delete(key)))
      } catch {
        // Ignore cache cleanup errors.
      }
      try {
        await self.registration.unregister()
      } catch {
        // Ignore unregister errors.
      }
      try {
        const clients = await self.clients.matchAll({ type: 'window' })
        await Promise.all(
          clients.map((client) =>
            typeof client.navigate === 'function' ? client.navigate(client.url).catch(() => {}) : undefined,
          ),
        )
      } catch {
        // Ignore client reload errors.
      }
    })(),
  )
})
