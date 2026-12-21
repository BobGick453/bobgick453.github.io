// Généré à la compilation par @studio/core/vite : ne pas modifier.
'use strict';
const CACHE = "studio-stack-tower-rush-e2a9af538c80b208";
const PREFIX = "studio-stack-tower-rush-";
const FILES = ["./","./assets/de-BFOOoXSf.js","./assets/en-D3Kr5awu.js","./assets/es-BsaWTPnC.js","./assets/esm-rPQbGIIe.js","./assets/fr-ymdBazqT.js","./assets/index-CAE7WRKN.css","./assets/index-qURN5nOY.js","./assets/index.esm-DL413Abi.js","./assets/index.esm-DgRBkynr.js","./assets/phaser-BaNC2CJX.js","./assets/pt-BR-DMhq9DX3.js","./assets/rolldown-runtime-Dl_DZoUm.js","./assets/web-B2YoGLsD.js","./assets/web-B8iss70R.js","./assets/web-BJher1Lj.js","./assets/web-CVNTLrX6.js","./assets/web-DyrcU-20.js","./icon-192.png","./icon-512.png","./icon.svg","./index.html","./manifest.webmanifest"];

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
