const CACHE = "suket-teki-v11";

const urlsToCache = [
"/gpsku/index.html",
"/gpsku/manifest.json",
"/gpsku/logo.png",
"/gpsku/icon-192.png",
"/gpsku/icon-512.png"
];

self.addEventListener("install", event=>{
event.waitUntil(
caches.open(CACHE).then(cache=>cache.addAll(urlsToCache))
);
});

self.addEventListener("fetch", event=>{
event.respondWith(
caches.match(event.request).then(response=>{
return response || fetch(event.request);
})
);
});
