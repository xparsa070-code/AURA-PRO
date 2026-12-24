// AURA-PRO — Service Worker
// ============================================================
// Deploy notes (GitHub Pages):
// - Every path below is RELATIVE ("./..."), never "/...". GitHub Pages
//   project sites serve from a subpath (yourname.github.io/reponame/), and
//   an absolute "/sw.js" would resolve to the wrong place there.
// - Bump CACHE_VERSION every time a new HTML build is published. This is a
//   plain static file with no build step or automatic content hashing, so
//   the version string tells returning visitors to refresh the app shell.
// - APP_SHELL lists every local file required for the installable PWA.
// ============================================================

const CACHE_VERSION = 'v8.5.0';
const CACHE_NAME = `aura-player-${CACHE_VERSION}`;

const APP_SHELL = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './icon-512-maskable.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;

  // Only handle GET. Other methods pass straight through.
  if (req.method !== 'GET') return;

  // Never intercept blob:/data: URLs. Uploaded audio and extracted cover art
  // are served from memory or IndexedDB and must not enter the cache.
  if (req.url.startsWith('blob:') || req.url.startsWith('data:')) return;

  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;

  // Page navigations are network-first so online visitors receive the
  // currently deployed build. The cached shell is the offline fallback.
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put('./index.html', copy));
          return res;
        })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  // Same-origin static assets are cache-first. CACHE_VERSION controls when
  // they are refreshed as a complete app shell.
  if (sameOrigin) {
    event.respondWith(
      caches.match(req).then((cached) => cached || fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
        return res;
      }))
    );
    return;
  }

  // Cross-origin assets such as Google Fonts use stale-while-revalidate:
  // serve the cached copy immediately and refresh it in the background.
  event.respondWith(
    caches.match(req).then((cached) => {
      const network = fetch(req).then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
        }
        return res;
      }).catch(() => cached);
      return cached || network;
    })
  );
});
