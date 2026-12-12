/* EduTale — service worker minim, ca pagina să meargă și fără rețea (instalată pe telefon).
   Strategie: precache pentru schelet + ilustrații, cache-first cu reîmprospătare în fundal. */

const VERSION = 'edutale-v2';   // v2: coperta fără emblema de brand (R21)
const SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './pwa/icon-192.png',
  './pwa/icon-512.png'
];
const PLATES = [
  'cover', 'scena2', 'scena3', 'scena4', 'scena5',
  'scena6', 'scena7', 'scena8', 'scena9', 'scena10'
].map((n) => `./assets/${n}.jpg`);

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(VERSION)
      .then((cache) => cache.addAll([...SHELL, ...PLATES]))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())          // o ilustrație lipsă nu blochează instalarea
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;

  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then((cached) => {
      const network = fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(VERSION).then((cache) => cache.put(request, copy)).catch(() => {});
          }
          return response;
        })
        .catch(() => cached || caches.match('./index.html'));
      return cached || network;
    })
  );
});
