const V="daily-habits-v1",FILES=["./","index.html","assets/icon-192.png","assets/icon-512.png","manifest.webmanifest"];
self.addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{if(new URL(e.request.url).origin===location.origin){const c=n.clone();caches.open(V).then(x=>x.put(e.request,c))}return n}).catch(()=>caches.match("index.html"))))});
self.addEventListener("notificationclick",e=>{
  e.notification.close();
  const id=e.notification.data&&e.notification.data.id,mark=e.action==="done"&&id&&id!=="test";
  e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(cs=>{
    if(cs.length){cs[0].focus();if(mark)cs[0].postMessage({done:id});return}
    return self.clients.openWindow("./"+(mark?"?done="+id:""));
  }));
});
