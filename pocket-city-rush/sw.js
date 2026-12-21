// Généré à la compilation par @studio/core/vite : ne pas modifier.
'use strict';
const CACHE = "studio-pocket-city-rush-af1daaabeb25ddae";
const PREFIX = "studio-pocket-city-rush-";
const FILES = ["./","./assets/de-BI_0JJfI.js","./assets/en-BXz1-EoU.js","./assets/es-BHJ4Fmhs.js","./assets/esm-C1xb__pI.js","./assets/fr-BSV8OxzQ.js","./assets/index-C1CyCtLQ.js","./assets/index-C5drws4E.css","./assets/index.esm-DL413Abi.js","./assets/index.esm-DgRBkynr.js","./assets/pt-BR-AJgMltmn.js","./assets/three-ClsIsCcQ.js","./assets/web-BEGo1boI.js","./assets/web-BodPEhY2.js","./assets/web-C9mO-rpn.js","./assets/web-CpJ0-lVM.js","./assets/web-sHwF9fB7.js","./icon-192.png","./icon-512.png","./icon.svg","./index.html","./manifest.webmanifest"];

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
