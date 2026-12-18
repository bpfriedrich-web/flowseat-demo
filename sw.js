const version='flowseat-v2'
self.oninstall=e=>e.waitUntil(caches.open(version).then(c=>c.addAll(['./','./index.html','./icon.png','./app.webmanifest'])).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil((async()=>{
 const upgrade=(await caches.keys()).includes('flowseat-v1')
 await self.clients.claim()
 if(upgrade){
 await caches.delete('flowseat-v1')
 for(const win of await self.clients.matchAll({type:'window'})){
 if(win.url.startsWith(self.registration.scope))await win.navigate(win.url)
 }
 }
})())
self.onfetch=e=>{if(e.request.url.startsWith(self.registration.scope))e.respondWith(caches.open(version).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))}
