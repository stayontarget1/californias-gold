/* CALIDEX — service worker.
   - App shell + place data are precached so the UI and every place work offline.
   - Map tiles, fonts and icons from OpenFreeMap are cached as you view them
     (cache-first, capped), so areas you've already looked at work offline too.
   - Map style files are network-first, so the map picks up OpenFreeMap's
     weekly tile updates but still opens offline from the last copy.
   - The map engine, font and icons rarely change, so they live in their own
     cache that survives releases: an update only downloads the app and data. */
const CACHE = 'cx-v23';
const VENDOR_CACHE = 'cx-vendor-v1'; // bump when anything in VENDOR changes (e.g. a MapLibre upgrade)
const TILE_CACHE = 'cx-tiles-v1';
const TILE_MAX = 4000;
const SHELL = [
  './', './index.html', './app.css', './app.js', './areas.js',
  './places.json', './national.json',
  './manifest.webmanifest'
];
const VENDOR = [
  './vendor/maplibre-gl.js', './vendor/maplibre-gl.css', './vendor/fonts/inter-var.woff2',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-180.png', './favicon.ico'
];

// Fill the vendor cache with whatever it's missing, reusing a copy from an older
// release's cache when there is one, and only going to the network otherwise.
async function fillVendor() {
  const cache = await caches.open(VENDOR_CACHE);
  await Promise.all(VENDOR.map(async (path) => {
    const req = new Request(path);
    if (await cache.match(req)) return;
    const old = await caches.match(req, {ignoreSearch: true});
    if (old) return cache.put(req, old);
    const res = await fetch(req);
    if (!res.ok) throw new Error(path + ' ' + res.status);
    return cache.put(req, res);
  }));
}

self.addEventListener('install', (e) => {
  // A new release must not inherit still-fresh HTTP cache entries from the previous one.
  const requests = SHELL.map((path) => new Request(path, {cache: 'reload'}));
  e.waitUntil(Promise.all([caches.open(CACHE).then((c) => c.addAll(requests)), fillVendor()]).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k !== CACHE && k !== VENDOR_CACHE && k !== TILE_CACHE).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

let trimming = false;
async function trim(cache, max) {
  if (trimming) return;
  trimming = true;
  try {
    const keys = await cache.keys();
    for (let i = 0; i < keys.length - max; i++) await cache.delete(keys[i]);
  } finally { trimming = false; }
}

async function cacheFirst(req) {
  const cache = await caches.open(TILE_CACHE);
  const hit = await cache.match(req);
  if (hit) return hit;
  try {
    const res = await fetch(req);
    if (res && res.ok) cache.put(req, res.clone()).then(() => trim(cache, TILE_MAX)).catch(() => {});
    return res;
  } catch (err) {
    return Response.error();
  }
}

async function networkFirst(req) {
  const cache = await caches.open(TILE_CACHE);
  try {
    const res = await fetch(req);
    if (res && res.ok) cache.put(req, res.clone()).catch(() => {});
    return res;
  } catch (err) {
    return (await cache.match(req)) || Response.error();
  }
}

async function shellFirst(req) {
  const hit = await caches.match(req, {ignoreSearch: true});
  if (hit) return hit;
  try {
    const res = await fetch(req);
    if (res && res.ok) {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
    }
    return res;
  } catch (err) {
    return req.mode === 'navigate' ? caches.match('./index.html') : Response.error();
  }
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.hostname === 'tiles.openfreemap.org') {
    // Style JSON and TileJSON change over time; tiles, glyphs and sprites are immutable.
    const immutable = /\.(pbf|png|webp|jpg|json)$/.test(url.pathname) && !url.pathname.startsWith('/styles/');
    e.respondWith(immutable ? cacheFirst(req) : networkFirst(req));
  } else if (url.origin === location.origin) {
    e.respondWith(shellFirst(req));
  }
});
