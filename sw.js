/* =========================================================================
   VerAI — Espelho de Palete — Service Worker
   Deixa o aplicativo funcionando offline depois do primeiro carregamento.
   ========================================================================= */
'use strict';

const VERSAO = 'v2.0.0';
const CACHE_APP = 'verai-app-' + VERSAO;
const CACHE_CDN = 'verai-cdn-' + VERSAO;

/* Arquivos próprios do aplicativo */
const ARQUIVOS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './favicon.ico',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-32.png'
];

/* Recursos externos: fonte da interface, QR Code e leitor de código de barras */
const CDN = [
  'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap',
  'https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js',
  'https://cdn.jsdelivr.net/npm/html5-qrcode@2.3.8/html5-qrcode.min.js'
];

const ehCdn = (url) =>
  url.indexOf('https://cdnjs.cloudflare.com/') === 0 ||
  url.indexOf('https://cdn.jsdelivr.net/') === 0 ||
  url.indexOf('https://unpkg.com/') === 0 ||
  url.indexOf('https://fonts.googleapis.com/') === 0 ||
  url.indexOf('https://fonts.gstatic.com/') === 0;

/* ---------------------------------------------------------------- install */
self.addEventListener('install', (evento) => {
  evento.waitUntil((async () => {
    const cache = await caches.open(CACHE_APP);
    /* um arquivo que falhe não pode derrubar a instalação inteira */
    await Promise.all(ARQUIVOS.map((a) => cache.add(a).catch(() => {})));

    const cdn = await caches.open(CACHE_CDN);
    await Promise.all(CDN.map((u) => cdn.add(u).catch(() => {})));

    await self.skipWaiting();
  })());
});

/* --------------------------------------------------------------- activate */
self.addEventListener('activate', (evento) => {
  evento.waitUntil((async () => {
    const nomes = await caches.keys();
    await Promise.all(
      nomes
        /* 'espelho-' era o prefixo antigo: limpa os dois */
        .filter((n) => (n.indexOf('verai-') === 0 || n.indexOf('espelho-') === 0) &&
                       n !== CACHE_APP && n !== CACHE_CDN)
        .map((n) => caches.delete(n))
    );
    if (self.registration.navigationPreload) {
      try { await self.registration.navigationPreload.enable(); } catch (e) {}
    }
    await self.clients.claim();
  })());
});

/* ------------------------------------------------------------------ fetch */
self.addEventListener('fetch', (evento) => {
  const req = evento.request;

  if (req.method !== 'GET') return;

  const url = req.url;
  if (url.indexOf('chrome-extension://') === 0) return;

  /* 1. Navegação (abrir o app): rede primeiro, cache como rede de segurança */
  if (req.mode === 'navigate') {
    evento.respondWith((async () => {
      try {
        const preload = await evento.preloadResponse;
        if (preload) { guardar(CACHE_APP, req, preload.clone()); return preload; }
        const rede = await fetch(req);
        guardar(CACHE_APP, req, rede.clone());
        return rede;
      } catch (e) {
        const cache = await caches.open(CACHE_APP);
        return (await cache.match(req)) ||
               (await cache.match('./index.html')) ||
               (await cache.match('./')) ||
               new Response(
                 '<!doctype html><meta charset="utf-8">' +
                 '<body style="font-family:system-ui;padding:40px;text-align:center">' +
                 '<h1>VerAI</h1><p>Sem conexão e sem cópia local. ' +
                 'Conecte-se à rede uma vez para guardar o aplicativo no aparelho.</p>',
                 { headers: { 'Content-Type': 'text/html; charset=utf-8' } }
               );
      }
    })());
    return;
  }

  /* 2. Bibliotecas externas: cache primeiro (ficam disponíveis offline) */
  if (ehCdn(url)) {
    evento.respondWith((async () => {
      const cache = await caches.open(CACHE_CDN);
      const guardado = await cache.match(req);
      if (guardado) return guardado;
      try {
        const rede = await fetch(req);
        if (rede && (rede.ok || rede.type === 'opaque')) cache.put(req, rede.clone());
        return rede;
      } catch (e) {
        return new Response('', { status: 504, statusText: 'Offline' });
      }
    })());
    return;
  }

  /* 3. Arquivos próprios: cache primeiro, atualizando por trás */
  if (url.indexOf(self.location.origin) === 0) {
    evento.respondWith((async () => {
      const cache = await caches.open(CACHE_APP);
      const guardado = await cache.match(req);
      const buscar = fetch(req)
        .then((rede) => {
          if (rede && rede.ok) cache.put(req, rede.clone());
          return rede;
        })
        .catch(() => null);
      return guardado || (await buscar) ||
             new Response('', { status: 504, statusText: 'Offline' });
    })());
  }
});

function guardar(nomeCache, req, resp) {
  if (!resp || !resp.ok) return;
  caches.open(nomeCache).then((c) => c.put(req, resp)).catch(() => {});
}

/* --------------------------------------------------------------- mensagens */
self.addEventListener('message', (evento) => {
  if (evento.data === 'skipWaiting') self.skipWaiting();
});
