// Changer ce nom à chaque nouvelle version, sinon les téléphones gardent l'ancienne.
const CACHE = 'ciel-7';
const FICHIERS = ['./', 'victoire.js', 'accueil.js', 'facade.js', 'portraits.js', 'ouverture-son.js', 'finale.js', 'finale-son.js', 'manifest.webmanifest', 'polices/jersey-10.woff2', 'polices/nunito.woff2', 'icones/icone-180.png', 'icones/icone-192.png', 'icones/icone-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(n => n.startsWith('ciel-') && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
// Réseau d'abord pour avoir la dernière version, copie gardée si le réseau manque.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(CACHE).then(c => c.put(e.request, k)); } return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./'))));
});
