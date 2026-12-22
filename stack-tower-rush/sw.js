// Généré à la compilation par @studio/core/vite : ne pas modifier.
// Retire l'ancien mode hors ligne : le jeu se joue en ligne, directement depuis le site.
'use strict';
const PREFIX = "studio-stack-tower-rush-";

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.filter((key) => key.startsWith(PREFIX)).map((key) => caches.delete(key)));
      await self.registration.unregister();
      const pages = await self.clients.matchAll({ type: 'window' });
      await Promise.all(pages.map((page) => page.navigate(page.url).catch(() => undefined)));
    })(),
  );
});
