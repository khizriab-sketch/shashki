const V='checkers-v7',CORE=['./','index.html','manifest.json','icon.svg','icon-192.png','icon-512.png','icon-maskable-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
// Открывается мгновенно из кеша, а свежая версия подтягивается в фоне (работает и офлайн).
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
e.respondWith(caches.match(r).then(h=>{
const f=fetch(r).then(n=>{if(n.ok||n.type==='opaque')caches.open(V).then(c=>c.put(r,n.clone()));return n})
.catch(()=>h||(r.mode==='navigate'?caches.match('index.html'):Response.error()));
return h||f}))});
