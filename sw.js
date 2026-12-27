// Nostraculum service worker — offline app shell, including the self-hosted fonts (no third-party requests).
const CACHE = 'nostra-1.7.0-202612270930';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './fonts/anuphan-var.woff', './fonts/taviraj-medium.woff', './fonts/taviraj-semibold.woff', './fonts/taviraj-bold.woff', './fonts/ibmplexmono-regular.woff', './fonts/ibmplexmono-medium.woff', './fonts/notosanssymbols-var.woff', './fonts/cormorantgaramond-semibold-caps.woff'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (u.origin === location.origin) {
    e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request).then((res) => { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); return res; })));
  }
});
