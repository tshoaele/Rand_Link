const CACHE_NAME = 'rand-link-v1';
const ASSETS = [
  '/Rand_Link/',
  '/Rand_Link/index.html',
  '/Rand_Link/manifest.json',
  '/Rand_Link/icon-192.png',
  '/Rand_Link/icon-512.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((response) => response || fetch(e.request))
  );
});
