// Povećaj verziju kada objaviš izmenu datoteka aplikacije.
const prefix = 'moje-vezbe-' + self.registration.scope;
const cacheName = prefix + '-v1';
const shell = [
  './', './index.html', './styles.css', './config.js', './app.js',
  './manifest.json', './icons/icon-192.png', './icons/icon-512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(cacheName).then((cache) =>
    cache.addAll(shell.map((path) => new Request(path, { cache: 'reload' })))));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) =>
    Promise.all(keys.filter((key) => key.startsWith(prefix) && key !== cacheName)
      .map((key) => caches.delete(key)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  event.respondWith(caches.open(cacheName).then(async (cache) => {
    const path = request.mode === 'navigate' ? './index.html' : request;
    return await cache.match(path) ?? fetch(request);
  }));
});
