/* EduTale — service worker minim, ca pagina să meargă și fără rețea (instalată pe telefon).
   Strategie: precache pentru schelet + datele tuturor poveștilor + ilustrații, cache-first cu
   reîmprospătare în fundal. Scenele 3–10 (fișierele <id>-rest.js) nu sunt necesare cititorului
   obișnuit (fragmentul se oprește la scena 2); se pun în cache dacă sunt cerute. */

const VERSION = 'edutale-v13';  // v13: meniul mobil în sertar + numele implicit urmează eroul ales; înlocuiește cache-ul v12
const SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/noise.png',
  './assets/ghid-parinte-fragment.pdf',
  './assets/fonts/fonts.css',
  './assets/fonts/fraunces-italic-latin-338b68.woff2',
  './assets/fonts/fraunces-italic-latin-ext-f76ef4.woff2',
  './assets/fonts/fraunces-normal-latin-368013.woff2',
  './assets/fonts/fraunces-normal-latin-ext-ca9e51.woff2',
  './assets/fonts/schibsted-grotesk-normal-latin-ad87c8.woff2',
  './assets/fonts/schibsted-grotesk-normal-latin-ext-b73c42.woff2',
  './pwa/icon-192.png',
  './pwa/icon-512.png',
  './assets/pricing-config.json',
  './assets/teme.js',
  './assets/povesti/periaj.js',
  './assets/povesti/masa.js',
  './assets/povesti/somn.js',
  './assets/povesti/baie.js',
  './assets/povesti/jucarii.js',
  './assets/povesti/impartire.js',
  './assets/povesti/tranzitii.js',
  './assets/povesti/gradinita.js',
  './assets/povesti/teme.js',
  './assets/povesti/ecran.js',
  './assets/povesti/dimineata.js',
  './assets/povesti/furia.js'
];
const PLATE_NAMES = [
  'cover', 'scena2', 'scena3', 'scena4', 'scena5',
  'scena6', 'scena7', 'scena8', 'scena9', 'scena10'
];
const CASTINGS = ['mama-baiat', 'mama-fata', 'tata-baiat', 'tata-fata'];
const PROBLEMS = ['periaj', 'masa', 'somn', 'baie', 'jucarii', 'impartire', 'tranzitii', 'gradinita', 'teme', 'ecran', 'dimineata', 'furia'];
const PLATES = PROBLEMS.flatMap((p) => CASTINGS.flatMap((c) => PLATE_NAMES.map((n) => `./assets/plates/${p}/${c}/${n}.jpg`)));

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
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  // Fluxul SSE rămâne direct către rețea; nu îl interceptăm și nu îl punem în cache.
  if (url.pathname.endsWith('/api/pricing/events')) return;
  // Configurația reducerilor: network-first, ca o modificare din admin să fie preluată imediat.
  if (url.pathname.endsWith('/api/pricing') || url.pathname.endsWith('/assets/pricing-config.json')) {
    event.respondWith(
      fetch(request, { cache: 'no-store' })
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(VERSION).then((cache) => cache.put(request, copy)).catch(() => {});
          }
          return response;
        })
        .catch(() => caches.match(request, { ignoreSearch: true }))
    );
    return;
  }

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
