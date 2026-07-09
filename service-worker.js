const CACHE_NAME = "kids-story-v2";

const FILES = [
  "/",
  "/index.html",
  "/reader.html",
  "/story.json",
  "/css/style.css",
  "/css/reader.css",
  "/js/app.js",
  "/js/reader.js",
  "/icon.png"
];

self.addEventListener("install", event => {
  self.skipWaiting();

  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(FILES))
  );
});

self.addEventListener("activate", event => {

  event.waitUntil(

    caches.keys().then(keys =>

      Promise.all(

        keys.map(key => {

          if (key !== CACHE_NAME) {

            return caches.delete(key);

          }

        })

      )

    )

  );

  self.clients.claim();

});

self.addEventListener("fetch", event => {

  event.respondWith(

    fetch(event.request)

      .then(response => {

        return response;

      })

      .catch(() => caches.match(event.request))

  );

});