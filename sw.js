const CACHE_NAME = 'dompetqu-cache-v18-online';

self.addEventListener('install', event => {
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  // Online-first murni: selalu ambil langsung dari jaringan agar data & kode selalu terbaru
  event.respondWith(fetch(req));
});
