// Généré à la compilation par @studio/core/vite : ne pas modifier.
'use strict';
const CACHE = "studio-drift-highway-a7443aa1388f2464";
const PREFIX = "studio-drift-highway-";
const FILES = ["./","./assets/de-DN39Z3D4.js","./assets/en-DP5ecYzm.js","./assets/es-BeqUqqpB.js","./assets/esm-NCNMpD2T.js","./assets/fr-DgKk8VBV.js","./assets/index-BxSy8o4c.js","./assets/index-FR1N_qFW.css","./assets/index.esm-DL413Abi.js","./assets/index.esm-DgRBkynr.js","./assets/pt-BR-BURzXux7.js","./assets/three-_2jPjRUE.js","./assets/web-C1jPIdKy.js","./assets/web-C_vSYZR4.js","./assets/web-Cs8MpINj.js","./assets/web-CukW6vIt.js","./assets/web-j3uzK4cm.js","./icon-192.png","./icon-512.png","./icon.svg","./index.html","./manifest.webmanifest"];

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
