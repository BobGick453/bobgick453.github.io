// Généré à la compilation par @studio/core/vite : ne pas modifier.
'use strict';
const CACHE = "studio-idle-taxi-empire-3275b1c47c11fc02";
const PREFIX = "studio-idle-taxi-empire-";
const FILES = ["./","./assets/de-DkrMvhrU.js","./assets/en-EinwajFY.js","./assets/es-DbxJ_eSl.js","./assets/esm-BpltrDQ1.js","./assets/fr-E7YCU2YW.js","./assets/index-Bg5JH7FK.js","./assets/index-C-w2b1iX.css","./assets/index.esm-DL413Abi.js","./assets/index.esm-DgRBkynr.js","./assets/phaser-BaNC2CJX.js","./assets/pt-BR-xxBDTk26.js","./assets/rolldown-runtime-Dl_DZoUm.js","./assets/web-BNYMOQ0s.js","./assets/web-BTnySTCb.js","./assets/web-C0UOOhZ0.js","./assets/web-CSAQw9h-.js","./assets/web-jznx0HwJ.js","./icon-192.png","./icon-512.png","./icon.svg","./index.html","./manifest.webmanifest"];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(FILES)).then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((key) => key.startsWith(PREFIX) && key !== CACHE).map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  if (new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(
    caches
      .open(CACHE)
      .then((cache) => cache.match(request, { ignoreSearch: true }))
      .then((hit) => hit || fetch(request)),
  );
});
