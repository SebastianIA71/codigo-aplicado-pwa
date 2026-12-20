const version='codigo-aplicado-v4', files=['./','index.html','curso.js','guia-v4.js','val.html','manual.html','estilo-v4.css','app.webmanifest','192.png','512.png','mask.png','despensa.html']
self.oninstall=e=>e.waitUntil(caches.open(version).then(c=>c.addAll(files.map(f=>new Request(f,{cache:"reload"})))))
self.addEventListener("install",e=>e.waitUntil(self.skipWaiting()))
self.onactivate=e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('codigo-aplicado-')&&k!==version)await caches.delete(k);await clients.claim()})())
self.onfetch=e=>{if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))e.respondWith(caches.open(version).then(async c=>await c.match(e.request,{ignoreSearch:true})||fetch(e.request)))}

