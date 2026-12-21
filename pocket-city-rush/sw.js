// Généré à la compilation par @studio/core/vite : ne pas modifier.
'use strict';
const CACHE = "studio-pocket-city-rush-502abbcdfd4c5b88";
const PREFIX = "studio-pocket-city-rush-";
const FILES = ["./","./assets/de-BI_0JJfI.js","./assets/en-BXz1-EoU.js","./assets/es-BHJ4Fmhs.js","./assets/esm-CPoU7Uu4.js","./assets/fr-BSV8OxzQ.js","./assets/index-BJTK6px7.js","./assets/index-C5drws4E.css","./assets/index.esm-DL413Abi.js","./assets/index.esm-DgRBkynr.js","./assets/pt-BR-AJgMltmn.js","./assets/three-ClsIsCcQ.js","./assets/web-4luV9buX.js","./assets/web-C92MaScR.js","./assets/web-D-Tgcvxi.js","./assets/web-DU9-_SAp.js","./assets/web-D_o3vzon.js","./icon-192.png","./icon-512.png","./icon.svg","./index.html","./manifest.webmanifest"];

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
