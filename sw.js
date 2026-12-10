/* Saldo em Dia: guarda os arquivos do app para abrir mesmo sem internet.
   Sempre tenta a versão nova primeiro (rede) e usa a cópia guardada se estiver offline.
   Os dados do usuário NÃO passam por aqui: ficam no armazenamento do navegador. */
const CACHE = "saldo-em-dia-v2";
const ARQUIVOS = [
  "./", "index.html", "manifest.webmanifest",
  "assets/simbolo-gc.png", "assets/icon-192.png", "assets/icon-512.png"
];
// fontes gratuitas do Google Fonts também ficam guardadas, para o app abrir com a fonte certa sem internet
const FONTES = ["https://fonts.googleapis.com", "https://fonts.gstatic.com"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  e.respondWith(
    fetch(req).then(res => {
      const origem = new URL(req.url).origin;
      if ((res.ok || res.type === "opaque") && (origem === location.origin || FONTES.includes(origem))) {
        const copia = res.clone();
        caches.open(CACHE).then(c => c.put(req, copia));
      }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match("index.html")))
  );
});
