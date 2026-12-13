// Service worker do Asimov Coding School: cache do shell e dos assets
// (inclui o WASM do runner) para abrir rápido e tolerar rede fraca.
// Nunca cacheia chamadas ao Supabase nem ao GitHub.

const VERSAO = 'asimov-sw-v3';
const PRECACHE = ['./', './index.html', './app.webmanifest', './favicon.svg'];

self.addEventListener('install', (evento) => {
  evento.waitUntil(
    caches.open(VERSAO).then((cache) => cache.addAll(PRECACHE)),
  );
});

self.addEventListener('message', (evento) => {
  if (evento.data?.tipo === 'ATIVAR_NOVA_VERSAO') self.skipWaiting();
});

self.addEventListener('activate', (evento) => {
  evento.waitUntil(
    caches
      .keys()
      .then((chaves) => Promise.all(chaves.filter((c) => c !== VERSAO).map((c) => caches.delete(c))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (evento) => {
  const req = evento.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.hostname.endsWith('.supabase.co') || url.hostname === 'api.github.com') return;
  // Navegação: rede primeiro (deploy novo aparece sem limpar cache); cache é o plano B offline.
  if (req.mode === 'navigate') {
    evento.respondWith(
      fetch(req)
        .then((resposta) => {
          if (resposta.ok) {
            const copia = resposta.clone();
            caches.open(VERSAO).then((cache) => cache.put(req, copia));
          }
          return resposta;
        })
        .catch(() => caches.match(req).then((c) => c || caches.match('./index.html'))),
    );
    return;
  }
  evento.respondWith(
    caches.match(req).then((cacheResposta) => {
      const busca = fetch(req)
        .then((resposta) => {
          if (resposta.ok && url.origin === self.location.origin) {
            const copia = resposta.clone();
            caches.open(VERSAO).then((cache) => cache.put(req, copia));
          }
          return resposta;
        })
        .catch(() => cacheResposta);
      return cacheResposta || busca;
    }),
  );
});
