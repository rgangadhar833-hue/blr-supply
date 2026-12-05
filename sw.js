// Keeps the app shell (this page, icons) on the phone so the app opens even on a weak network.
// The app's data always comes live from Google; nothing about vendors or supply is stored here.
const CACHE = 'blr-supply-v4';
const SHELL = ['./', 'index.html', 'admin.html', 'manifest.webmanifest', 'manifest-admin.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', 'favicon-32.png', 'admin-icon-192.png', 'admin-icon-512.png', 'admin-apple-touch-icon.png', 'admin-favicon-32.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;      // Google pages pass straight through
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match(u.pathname.endsWith('admin.html') ? 'admin.html' : 'index.html'))));
});
