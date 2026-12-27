const C='alihkata-v1',SHELL=['./','index.html','app.js','manifest.json','icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).then(()=>skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
if(e.request.method!=='GET'||(u.origin!==location.origin&&u.host!=='cdn.jsdelivr.net'))return;
e.respondWith(caches.match(e.request,{ignoreSearch:u.origin===location.origin}).then(hit=>hit||fetch(e.request).then(res=>{
if(res.ok){const copy=res.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,copy)))}return res})))});
