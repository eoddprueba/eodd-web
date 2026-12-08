// Servicio de la app instalada: abre al instante, avisa si no hay conexión y se actualiza con aviso (nunca a mitad de uso).
const VERSION = "eodd-app-3";
const CASCARA = ["./", "index.html", "manifest.webmanifest", "icono-192.png", "icono-512.png", "../fuentes.css"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(VERSION).then((c) => c.addAll(CASCARA))); });
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("message", (e) => { if (e.data === "ACTUALIZAR") self.skipWaiting(); });   // la persona pulsa «Actualizar»
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin || e.request.method !== "GET") return;   // lo de otros sitios (el panel) no se toca
  e.respondWith(fetch(e.request).then((r) => { const c = r.clone(); caches.open(VERSION).then((x) => x.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request).then((r) => r || caches.match("./"))));
});
