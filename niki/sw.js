// Diario di Niki: funziona anche senza rete.
// La pagina si scarica sempre fresca quando c'è internet (così gli aggiornamenti arrivano subito),
// il resto viene dalla cache. Cambia VERSIONE a ogni aggiornamento di icone o font.
const VERSIONE = 'diario-niki-7';
const FILE = ['./', './index.html', './manifest.webmanifest', './fonts/luckiest-guy.woff2', './fonts/fredoka.woff2', './fonts/inter.woff2',
  './icons/icon-180.png', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-512-maskable.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSIONE).then(c => c.addAll(FILE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(k => Promise.all(k.filter(n => n !== VERSIONE).map(n => caches.delete(n))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (r.mode === 'navigate') {
    e.respondWith(fetch(r).then(res => {
      const copia = res.clone();
      caches.open(VERSIONE).then(c => c.put('./index.html', copia));
      return res;
    }).catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => {
    const copia = res.clone();
    caches.open(VERSIONE).then(c => c.put(r, copia));
    return res;
  })));
});
