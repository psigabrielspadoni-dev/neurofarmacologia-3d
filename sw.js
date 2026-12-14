// Guarda o aplicativo para abrir sem internet.
// A pagina em si busca a rede primeiro, para que uma versao nova chegue a quem ja instalou.
// Os arquivos fixos (icones, biblioteca 3D, fontes) vem do cache, que e mais rapido.
const CACHE = 'neurofarmaco-3d-v2';
const BASE = ['./', './index.html', './manifest.webmanifest', './icone-192.png', './icone-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

const guardar = (req, res) => {
  if (res && (res.ok || res.type === 'opaque')) {
    const copia = res.clone();
    caches.open(CACHE).then(c => c.put(req, copia)).catch(() => {});
  }
  return res;
};

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;

  const ehPagina = req.mode === 'navigate' ||
    (req.headers.get('accept') || '').includes('text/html');

  if (ehPagina) {                       // rede primeiro, cache como reserva
    e.respondWith(fetch(req).then(res => guardar(req, res))
      .catch(() => caches.match(req).then(hit => hit || caches.match('./index.html'))));
    return;
  }
  e.respondWith(caches.match(req).then(hit =>   // cache primeiro
    hit || fetch(req).then(res => guardar(req, res))));
});
