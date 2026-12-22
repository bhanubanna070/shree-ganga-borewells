const CACHE_NAME = 'sgb-bill-v3';
const ASSETS = [
  './bill.html',
  './bill-manifest.json',
  './favicon.svg',
  './icon-192.png',
  './icon-512.png',
  './qr.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS).catch(err => {
        console.warn('One or more assets failed to cache, proceeding anyway.', err);
      });
    })
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      );
    })
  );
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
