'use strict';

const CACHE_NAME = 'couto-misto-shell-v2';
const CORE_ASSETS = [
  './index.html',
  './styles.css',
  './game.js',
  './audio.js',
  './pwa.js',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png'
];
// A slow connection must not hold the game hostage: after this the cached copy is used.
const NETWORK_TIMEOUT_MS = 3500;

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      // cache:'reload' skips the HTTP cache, so a new worker never precaches stale files.
      .then(cache => cache.addAll(CORE_ASSETS.map(url => new Request(url, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(key => key.startsWith('couto-misto-shell-') && key !== CACHE_NAME)
          .map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

// Network first, so every published update reaches installed apps. The cache is the offline fallback.
function networkFirst(event, request, cacheKey) {
  const network = fetch(request.url, { cache: 'no-cache', credentials: 'same-origin' }).then(async response => {
    if (response.status === 200) {
      const cache = await caches.open(CACHE_NAME);
      await cache.put(cacheKey, response.clone());
    }
    return response;
  });
  // Keep the worker alive until a late response has been stored.
  event.waitUntil(network.catch(() => {}));
  const cached = () => caches.match(cacheKey);
  const timeout = new Promise(resolve => setTimeout(resolve, NETWORK_TIMEOUT_MS))
    .then(cached)
    .then(hit => hit || network);
  return Promise.race([network, timeout])
    .then(async response => (response.ok ? response : (await cached()) || response))
    .catch(async () => (await cached()) ||
      new Response('Couto Misto Heritage is not available offline yet. Open the game online once, then try again.', {
        status: 503,
        headers: { 'Content-Type': 'text/plain; charset=utf-8' }
      }));
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  // Videos are large and requested in byte ranges: leave them to the browser.
  if (request.headers.has('range') || url.pathname.endsWith('.mp4')) return;

  // Cache keys drop the query string, so ?v= variants never pile up.
  const cacheKey = request.mode === 'navigate' ? './index.html' : url.origin + url.pathname;
  event.respondWith(networkFirst(event, request, cacheKey));
});
