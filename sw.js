const C='nexa1';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{self.clients.claim()});
self.addEventListener('fetch',e=>{
  e.respondWith(
    caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{
      const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp));return res;
    }).catch(()=>caches.match('index.html')))
  );
});
