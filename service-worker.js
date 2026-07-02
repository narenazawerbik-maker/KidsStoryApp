const CACHE_NAME = "kids-story-v1";

const FILES_TO_CACHE = [
  "/",
  "/index.html",
  "/reader.html",
  "/css/style.css",
  "/css/reader.css",
  "/js/app.js",
  "/js/reader.js",
  "/story.json",
  "/manifest.json",
  "/icon.png"
];

self.addEventListener("install", (event) => {

  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(FILES_TO_CACHE);
    })
  );

});

self.addEventListener("fetch", (event) => {

  event.respondWith(

    caches.match(event.request).then((response) => {

      return response || fetch(event.request);

    })

  );

});