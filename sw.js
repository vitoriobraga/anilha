// Guarda o app no celular para abrir sem internet. A cada versão nova, mudar VERSAO aqui e em dados.js.
const VERSAO = '1.10.0';
const CACHE = 'anilha-' + VERSAO;
// As fotos dos exercícios ficam em um lugar à parte: não são baixadas de novo a cada versão.
const FOTOS = 'fotos-anilha';
const ARQUIVOS = ['./', 'index.html', 'app.css', 'dados.js', 'app.js', 'manifest.webmanifest',
  'icones/icone-180.png', 'icones/icone-192.png', 'icones/icone-512.png',
  ...[400, 500, 600, 700].map((p) => `fontes/barlow-latin-${p}-normal.woff2`),
  ...[600, 700, 800].map((p) => `fontes/barlow-condensed-latin-${p}-normal.woff2`)];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARQUIVOS.map((a) => new Request(a, { cache: 'reload' })))));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((ks) => Promise.all(ks.filter((k) => k.startsWith('anilha-') && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('message', (e) => { if (e.data === 'atualizar') self.skipWaiting(); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (u.pathname.includes('/fotos/')) {
    e.respondWith(caches.open(FOTOS).then((c) => c.match(e.request).then((r) => r || fetch(e.request).then((n) => { if (n.ok) c.put(e.request, n.clone()); return n; }))));
    return;
  }
  e.respondWith(caches.open(CACHE).then((c) => c.match(e.request, { ignoreSearch: true }))
    .then((r) => r || (e.request.mode === 'navigate' ? caches.match('index.html') : null) || fetch(e.request)));
});
