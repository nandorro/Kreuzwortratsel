// Primero la red (las actualizaciones llegan solas); sin conexión, la copia guardada.
const CACHE = "kreuzwort-v26";
const ARCHIVOS = ["./", "index.html", "css/estilo.css", "icono.svg", "manifest.webmanifest", "js/datos.js", "js/adviento_datos.js", "js/adviento_es.js", "js/adviento_gram.js", "js/ayuda.js", "js/musica.js", "js/victoria.js", "js/crucigrama.js", "js/navidad_datos.js", "js/adviento.js", "js/tannenbaum_datos.js", "js/karaoke.js", "js/temas_datos.js", "js/ilus1.js", "js/ilus2.js", "js/temas2.js", "js/ilus3.js", "js/dulces.js", "js/tema.js", "js/app.js"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARCHIVOS)).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request).then((r) => { const c = r.clone(); caches.open(CACHE).then((x) => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request)));
});
