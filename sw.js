const CACHE_VERSION = 'v1.0.2'; 
const CACHE_NAME = `digital-dynamic-${CACHE_VERSION}`; 

const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './komal.jpeg',
  
  // HTML Slides
  './slide-01.html',
  './slide-02.html',
  './slide-03.html',
  './slide-04.html',
  './slide-05.html',
  './slide-06.html',
  './slide-07.html',
  './slide-08.html',
  './slide-09.html',
  './slide-10.html',
  './slide-11.html',
  
  // Audio Files
  './audio/slide-01.m4a',
  './audio/slide-02.m4a',
  './audio/slide-03.m4a',
  './audio/slide-04.m4a',
  './audio/slide-05.m4a',
  './audio/slide-06.m4a',
  './audio/slide-07.m4a',
  './audio/slide-08.m4a',
  './audio/slide-09.m4a',
  './audio/slide-10.m4a',
  './audio/slide-11.m4a'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    fetch(e.request).then(res => {
      const clone = res.clone();
      caches.open(CACHE_NAME).then(cache => cache.put(e.request, clone));
      return res;
    }).catch(() => caches.match(e.request))
  );
});