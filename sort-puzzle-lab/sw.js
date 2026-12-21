// Généré à la compilation par @studio/core/vite : ne pas modifier.
'use strict';
const CACHE = "studio-sort-puzzle-lab-e1296c5487dfe775";
const PREFIX = "studio-sort-puzzle-lab-";
const FILES = ["./","./assets/de-DSgIkkb6.js","./assets/en-CO-xRAAf.js","./assets/es-C76qMTrk.js","./assets/esm-BCEs_jaZ.js","./assets/fr-DkBhz8An.js","./assets/index-D2BJcM5R.js","./assets/index-HlIajHtK.css","./assets/index.esm-DL413Abi.js","./assets/index.esm-DgRBkynr.js","./assets/phaser-BaNC2CJX.js","./assets/pt-BR-BeCPg_G1.js","./assets/rolldown-runtime-Dl_DZoUm.js","./assets/web-Bz2EoouA.js","./assets/web-Ce9uh6AZ.js","./assets/web-DAIzNFWv.js","./assets/web-DX5WQcWC.js","./assets/web-ylyQ3aET.js","./icon-192.png","./icon-512.png","./icon.svg","./index.html","./manifest.webmanifest"];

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
