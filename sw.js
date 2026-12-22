const CACHE_NAME = 'sgb-bill-v1';
const ASSETS = [
  './bill.html',
  './bill-manifest.json',
  './favicon.svg',
  './icon-192.png',
  './icon-512.png',
  './qr.png.jpeg'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((res) => {
      return res || fetch(e.request).catch(() => {
        if (e.request.destination === 'document') return caches.match('./bill.html');
      });
    })
  );
});
