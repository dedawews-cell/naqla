const bucket='naqla-10'
self.addEventListener('install',event=>event.waitUntil(caches.open(bucket).then(cache=>cache.addAll(['./','./index.html','./style.css?v=9','./app.js?v=10','./chess.js','./club.js?v=10','./language.js?v=10','./manifest.webmanifest','./icon192.png','./icon512.png']))))
self.addEventListener('fetch',event=>{
 if(event.request.method==='GET')event.respondWith(fetch(event.request).catch(()=>caches.match(event.request)))
})





