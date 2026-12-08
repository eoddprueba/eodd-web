// Servicio mínimo: guarda la «cáscara» de la app para que abra al instante y avise si no hay conexión.
const VERSION = "eodd-app-1";
const CASCARA = ["./", "index.html", "manifest.webmanifest", "icono-192.png", "icono-512.png", "../fuentes.css"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(VERSION).then((c) => c.addAll(CASCARA)).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin) return;                // lo de otros sitios (el panel) no se toca
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request).then((r) => r || caches.match("./"))));
});
