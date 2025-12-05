const CACHE_NAME = 'kadir-cache-v1';
const ASSETS = [
  '/kadir-site/',
  '/kadir-site/index.html',
  '/kadir-site/css/style.css',
  '/kadir-site/js/app.js',
  '/kadir-site/js/db.js',
  '/kadir-site/js/games.js'
];

self.addEventListener('install', (e)=> {
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS)));
});
self.addEventListener('fetch', (e)=> {
  e.respondWith(caches.match(e.request).then(r=> r || fetch(e.request)));
});
