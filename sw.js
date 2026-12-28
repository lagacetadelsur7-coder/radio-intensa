/* Radio Intensa - service worker minimo para app instalable.
   No cachea la pagina ni el chat: todo se pide siempre a la red,
   asi la radio se actualiza sola y nada queda viejo. */
self.addEventListener('install', function (e) { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  /* Solo pasar de largo: la red manda. */
  e.respondWith(fetch(e.request));
});
