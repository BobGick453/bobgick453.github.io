// Généré à la compilation par @studio/core/vite : ne pas modifier.
'use strict';
const CACHE = "studio-drift-highway-6792692cc225afb5";
const PREFIX = "studio-drift-highway-";
const FILES = ["./","./assets/de-DN39Z3D4.js","./assets/en-DP5ecYzm.js","./assets/es-BeqUqqpB.js","./assets/esm-BmKSNP_h.js","./assets/fr-DgKk8VBV.js","./assets/index-FR1N_qFW.css","./assets/index-UQGl2sol.js","./assets/index.esm-DL413Abi.js","./assets/index.esm-DgRBkynr.js","./assets/pt-BR-BURzXux7.js","./assets/three-_2jPjRUE.js","./assets/web-Bh4SZCDN.js","./assets/web-CfRfJrhN.js","./assets/web-DBkxDlNo.js","./assets/web-DSJw9ZEf.js","./assets/web-L9lRR65D.js","./icon-192.png","./icon-512.png","./icon.svg","./index.html","./manifest.webmanifest"];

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
