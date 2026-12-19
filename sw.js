const bucket='naqla-9'
self.addEventListener('install',event=>event.waitUntil(caches.open(bucket).then(cache=>cache.addAll(['./','./index.html','./style.css?v=9','./app.js?v=9','./chess.js','./club.js','./language.js','./manifest.webmanifest','./icon192.png','./icon512.png']))))
self.addEventListener('fetch',event=>{
 if(event.request.method==='GET')event.respondWith(fetch(event.request).catch(()=>caches.match(event.request)))
})




