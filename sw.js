// Fayllarni o‘zgartirsangiz, versiyani oshiring (v1 -> v2)
const CACHE = 'tarixlab-v1';
const FILES = ['./', 'index.html', 'style.css?v=6', 'app.js?v=6', 'questions.js', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())
));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('tarixlab-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())
));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
    if (e.request.url.includes('fonts.g')) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)) }
    return res;
  })));
});
