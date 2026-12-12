const CACHE_NAME = 'avvento-v1';
const FILES = [
  './',
  './index.html',
  './icona.png',
  './manifest.json',
  './babbo.gif',
  './jingle.mp3',
  './saluto.mp4'
  './renna.gif',
  // Aggiungi qui i nomi esatti di tutti i tuoi file
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(FILES)));
});

self.addEventListener('fetch', (e) => {
  e.respondWith(caches.match(e.request).then((res) => res || fetch(e.request)));
});
