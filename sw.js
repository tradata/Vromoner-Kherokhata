// Keeps the app itself on the phone, so it opens without signal. Expenses are kept by Firestore's own cache.
const CACHE = 'kherokhata-1';
const SHELL = ['./', 'index.html', 'config.js', 'app.js', 'preact.js', 'icon.png'];
const FIXED = ['www.gstatic.com', 'fonts.gstatic.com', 'fonts.googleapis.com'];
const SDK = ['firebase-app.js', 'firebase-firestore.js'].map((f) => 'https://www.gstatic.com/firebasejs/13.5.1/' + f);
self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL).then(() => c.addAll(SDK).catch(() => {}))));
});
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  const own = url.origin === location.origin;
  if (!own && !FIXED.includes(url.hostname)) return;
  const fromNet = () => fetch(e.request).then((r) => {
    if (r.ok || r.type === 'opaque') { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
    return r;
  });
  // own files: newest first, saved copy when there is no signal; libraries and fonts: saved copy first
  e.respondWith(own
    ? fromNet().catch(() => caches.match(e.request, { ignoreSearch: true }))
    : caches.match(e.request).then((hit) => hit || fromNet()));
});
