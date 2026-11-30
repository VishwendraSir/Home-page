const CACHE_PREFIX = "wonder-world-";
const CACHE_NAME = CACHE_PREFIX + "v19-shell-1";
const CORE_ASSETS = ["./index.html", "./manifest.webmanifest"];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(CORE_ASSETS);
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  const cacheableAsset = ["script", "style", "font", "image"].includes(request.destination);
  if (url.origin !== self.location.origin && !cacheableAsset) return;

  if (request.mode === "navigate") {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      try {
        const response = await fetch(request);
        if (response && response.ok) cache.put("./index.html", response.clone()).catch(() => {});
        return response;
      } catch (_) {
        return (await cache.match("./index.html")) || Response.error();
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response && (response.ok || response.type === "opaque")) cache.put(request, response.clone()).catch(() => {});
      return response;
    } catch (_) {
      return (await cache.match(request)) || Response.error();
    }
  })());
});