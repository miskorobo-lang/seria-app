const CACHE = "seria-static-v6";
const FILES = ["./", "./index.html", "./styles.css", "./app.js", "./manifest.webmanifest", "./icon.svg", "./assets/leg-press.jpg", "./assets/chest-press.jpg", "./assets/romanian-deadlift.jpg", "./assets/lat-pulldown.jpg", "./assets/dead-bug.jpg", "./assets/seated-row.jpg", "./assets/goblet-squat.jpg", "./assets/shoulder-press.jpg", "./assets/hip-thrust.jpg"];
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)));
  self.skipWaiting();
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith("seria-static-") && key !== CACHE).map(key => caches.delete(key)))));
  self.clients.claim();
});
self.addEventListener("fetch", event => {
  if (event.request.method !== "GET" || new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith(caches.open(CACHE).then(cache => cache.match(event.request).then(cached => cached || fetch(event.request).then(response => {
    if (response.ok) cache.put(event.request, response.clone()); return response;
  }).catch(() => event.request.mode === "navigate" ? cache.match("./index.html") : Response.error()))));
});
