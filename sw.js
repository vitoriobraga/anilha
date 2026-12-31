// Guarda o app no celular para abrir sem internet. A cada versão nova, mudar VERSAO aqui e em dados.js.
const VERSAO = '1.14.0';
const CACHE = 'anilha-' + VERSAO;
// As fotos dos exercícios ficam em um lugar à parte: não são baixadas de novo a cada versão.
const FOTOS = 'fotos-anilha';
const ARQUIVOS = ['./', 'index.html', 'app.css', 'dados.js', 'app.js', 'manifest.webmanifest',
  'icones/icone-180.png', 'icones/icone-192.png', 'icones/icone-512.png',
  ...[400, 500, 600, 700].map((p) => `fontes/barlow-latin-${p}-normal.woff2`),
  ...[600, 700, 800].map((p) => `fontes/barlow-condensed-latin-${p}-normal.woff2`)];
const guardar = () => caches.open(CACHE).then((c) => c.addAll(ARQUIVOS.map((a) => new Request(a, { cache: 'reload' }))));
self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    // Se a versão em uso perdeu os arquivos guardados, ela não abre mais: a nova assume na hora, sem esperar o botão Atualizar.
    let quebrada = false;
    if (self.registration.active) { quebrada = true; for (const k of await caches.keys()) if (k.startsWith('anilha-') && k !== CACHE && await (await caches.open(k)).match('index.html')) quebrada = false; }
    await guardar(); if (quebrada) await self.skipWaiting();
  })());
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
  e.respondWith(u.pathname.includes('/fotos/') ? foto(e.request) : arquivo(e));
});
// O iPhone pode apagar os arquivos guardados. Por isso tudo aqui, na falta deles, busca na internet e guarda de novo.
async function foto(pedido) {
  const c = await caches.open(FOTOS).catch(() => null), r = c && await c.match(pedido).catch(() => null); if (r) return r;
  const n = await fetch(pedido); if (n.ok && c) c.put(pedido, n.clone()).catch(() => {}); return n;
}
async function arquivo(e) {
  const pagina = e.request.mode === 'navigate';
  try { const c = await caches.open(CACHE), r = await c.match(e.request, { ignoreSearch: true }) || (pagina && await c.match('index.html')); if (r) return r; } catch (x) { /* sem acesso ao que foi guardado: segue para a internet */ }
  if (pagina) e.waitUntil(guardar().catch(() => {}));
  return fetch(e.request);
}
