// Offline cache for the SkillSwap app. Bump CACHE when files change.
const CACHE = 'skillswap-v5';
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/apple-touch-icon.png",
  "./icons/favicon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./img/blender3d.jpg",
  "./img/design.jpg",
  "./img/french.jpg",
  "./img/guitar.jpg",
  "./img/makeup.jpg",
  "./img/photowalk.jpg",
  "./img/pitch.jpg",
  "./img/pottery.jpg",
  "./img/salsa.jpg",
  "./img/sewing.jpg",
  "./img/sourdough.jpg",
  "./img/yoga.jpg"
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request).then((res) => {
      if (res.ok || res.type === 'opaque') { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
      return res;
    }).catch(() => caches.match('./index.html')))
  );
});
