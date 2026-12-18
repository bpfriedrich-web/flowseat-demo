const version='flowseat-v5'
self.oninstall=e=>e.waitUntil(caches.open(version).then(c=>c.addAll(['./','./index.html','./icon.png','./app.webmanifest'].map(path=>new Request(new URL(path,self.registration.scope),{cache:'reload'})))).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil((async()=>{
 const old=(await caches.keys()).filter(k=>['flowseat-v1','flowseat-v2','flowseat-v3','flowseat-v4'].includes(k))
 await self.clients.claim()
 if(old.length){
 await Promise.all(old.map(k=>caches.delete(k)))
 for(const win of await self.clients.matchAll({type:'window'})){
 if(win.url.startsWith(self.registration.scope))win.navigate(win.url).catch(()=>{})
 }
 }
})())
self.onfetch=e=>{if(e.request.url.startsWith(self.registration.scope))e.respondWith(caches.open(version).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))}
