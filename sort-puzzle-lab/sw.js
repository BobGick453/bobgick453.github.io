// Généré à la compilation par @studio/core/vite : ne pas modifier.
'use strict';
const CACHE = "studio-sort-puzzle-lab-4ed2abb255b23b00";
const PREFIX = "studio-sort-puzzle-lab-";
const FILES = ["./","./assets/de-DSgIkkb6.js","./assets/en-CO-xRAAf.js","./assets/es-C76qMTrk.js","./assets/esm-CdmPETQB.js","./assets/fr-DkBhz8An.js","./assets/index-B_Wz8aRy.js","./assets/index-HlIajHtK.css","./assets/index.esm-DL413Abi.js","./assets/index.esm-DgRBkynr.js","./assets/phaser-BaNC2CJX.js","./assets/pt-BR-BeCPg_G1.js","./assets/rolldown-runtime-Dl_DZoUm.js","./assets/web-1IVZKgIH.js","./assets/web-B4QG0otR.js","./assets/web-CxPWiIDA.js","./assets/web-DzfYBzxg.js","./assets/web-h7-9C1Oo.js","./icon-192.png","./icon-512.png","./icon.svg","./index.html","./manifest.webmanifest"];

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
