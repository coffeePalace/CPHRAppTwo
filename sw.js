
const CACHE = "cphrapapp-v2";

const APP_FILES = [
  "./",
  "./index.html",
  "./manifest.webmanifest"
];

// Install updated service worker
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(APP_FILES))
      .then(() => self.skipWaiting())
  );
});

// Activate and remove old caches
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key !== CACHE)
          .map(key => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

// Only cache requests belonging to this website.
// Never intercept Google Maps or other external services.
self.addEventListener("fetch", event => {
  const request = event.request;

  if (request.method !== "GET") return;

  const url = new URL(request.url);

  // Let Google Maps and all other external requests pass through.
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(request).catch(async () => {
      const cached = await caches.match(request);
      if (cached) return cached;

      return new Response("Offline - page unavailable", {
        status: 503,
        headers: { "Content-Type": "text/plain" }
      });
    })
  );
});
