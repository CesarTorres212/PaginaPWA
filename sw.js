//creamos una variable para el nombre del cache
const CAHCE_NAME = 'mi cache PWA'

const urlsToCache = [
    './',
    './index.html',
    './style.css',
    './img/16x16.png',
    './img/32x32.png',
    './img/64x64.png',
    './img/96x96.png',
    './img/128x128.png',
    './img/192x192.png',
    './img/256x256.png',
    './img/384x384.png',
    './img/512x512.png',
    './img/1024x1024.png',
];

self.addEventListener('install', event => {
    event.waitUNtil(
        caches.open(CAHCE_NAME)
        .then(cache => {
            return cache.addAll(urlsToCache);
        })
        .cath(err => console.log('Fallo registro de cache', err))
    );
});


self.addEventListener('activate', e => {
    const cacheWhiteList = [CACHE_NAME];
    e.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames.map(cacheName => {
                    if(cacheWhiteList.indexOf(cacheName) === -1){
                        return caches.delete(cacheName);
                    }
                })
            )
        }).then(()=>{
            self.clients.claim()
        })
    )
})

self.addEventListener('fetch',e => {
    e.respondWith(
        caches.match(e.request)
        .then(response => {
            if(response){
                return response
            }
            return fetch(e.request)
        })
    )
})
