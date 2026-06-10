const CACHE = 'delivery-shell-v1';
const ASSETS = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
  );
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  // ข้อมูลออเดอร์ต้องสด — ปล่อยให้ iframe ไป Apps Script ตรงๆ ไม่แตะ cache
  if (e.request.url.indexOf('script.google') !== -1 || e.request.url.indexOf('googleusercontent') !== -1) return;
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
